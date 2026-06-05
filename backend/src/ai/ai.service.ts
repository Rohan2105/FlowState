import { Injectable, Logger, HttpException, HttpStatus, Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { MetadataService } from '../metadata/metadata.service';
import { 
  ArchitectureSchema, 
  FullAppSchema, 
  validateCrossLayerConsistency,
  ModelMetadataSchema,
  ApiEndpointMetadataSchema,
  AuthMetadataSchema
} from '../schema/app-schema.validator';
import { z } from 'zod';

@Injectable()
export class AiService {
  private genAI: GoogleGenerativeAI | null = null;
  private readonly logger = new Logger(AiService.name);

  constructor(
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
    private readonly metadataService: MetadataService
  ) {
    if (process.env.GEMINI_API_KEY) {
      this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    } else {
      this.logger.warn('GEMINI_API_KEY is not set. AI generation will use a fallback mock.');
    }
  }

  async generateAppSchema(prompt: string): Promise<{ schema: any, metrics: { retries: number } }> {
    const cacheKey = `ai-prompt:${Buffer.from(prompt).toString('base64')}`;
    const cached = await this.cacheManager.get(cacheKey);
    if (cached) {
      this.logger.log('Returning AI response from cache');
      return { schema: cached, metrics: { retries: 0 } };
    }

    if (!this.genAI) {
      this.logger.log(`Using mock generation for: ${prompt}`);
      const mockSchema = await this.processMock(cacheKey);
      return { schema: mockSchema, metrics: { retries: 0 } };
    }

    let totalRetries = 0;

    try {
      // Stage 1: Intent & Architecture
      this.logger.log('Stage 1: Extracting intent and architecture...');
      const archResult = await this.generateWithRepair(
        this.getArchitecturePrompt(prompt),
        (data) => ArchitectureSchema.parse(data)
      );
      totalRetries += archResult.retries;
      const architecture = archResult.data;

      if (architecture.isVague) {
        throw new HttpException(
          `Prompt is too vague. Clarification needed: ${architecture.clarificationNeeded}`,
          HttpStatus.BAD_REQUEST
        );
      }

      // Stage 2: Database Schema
      this.logger.log('Stage 2: Generating Database models...');
      const dbResult = await this.generateWithRepair(
        this.getDatabasePrompt(prompt, architecture),
        (data) => z.object({ models: z.array(ModelMetadataSchema) }).parse(data)
      );
      totalRetries += dbResult.retries;
      const dbSchema = dbResult.data;

      // Stage 3: API & Auth
      this.logger.log('Stage 3: Generating API & Auth...');
      const apiAuthResult = await this.generateWithRepair(
        this.getApiAuthPrompt(prompt, architecture, dbSchema),
        (data) => z.object({ auth: AuthMetadataSchema, api: z.array(ApiEndpointMetadataSchema) }).parse(data)
      );
      totalRetries += apiAuthResult.retries;
      const apiAuthSchema = apiAuthResult.data;

      // Stage 4: UI & Workflows
      this.logger.log('Stage 4: Generating UI & Workflows...');
      const uiResult = await this.generateWithRepair(
        this.getUiPrompt(prompt, architecture, dbSchema, apiAuthSchema),
        (data) => z.object({
          frontend: FullAppSchema.shape.frontend,
          workflows: FullAppSchema.shape.workflows
        }).parse(data)
      );
      totalRetries += uiResult.retries;
      const uiSchema = uiResult.data;

      // Stage 5: Assembly & Refinement
      this.logger.log('Stage 5: Assembling and running cross-layer validation...');
      let fullSchemaRaw = {
        appName: architecture.appName,
        auth: apiAuthSchema.auth,
        frontend: uiSchema.frontend,
        backend: {
          models: dbSchema.models,
          api: apiAuthSchema.api
        },
        workflows: uiSchema.workflows
      };

      const parsedFull = FullAppSchema.parse(fullSchemaRaw);
      const crossErrors = validateCrossLayerConsistency(parsedFull);

      if (crossErrors.length > 0) {
        this.logger.warn(`Cross-layer inconsistencies detected: ${crossErrors.join(', ')}. Triggering refinement...`);
        const refinementResult = await this.generateWithRepair(
          this.getRefinementPrompt(fullSchemaRaw, crossErrors),
          (data) => {
             const refined = FullAppSchema.parse(data);
             const refErrors = validateCrossLayerConsistency(refined);
             if (refErrors.length > 0) throw new Error("Refinement failed: " + refErrors.join(', '));
             return refined;
          }
        );
        totalRetries += refinementResult.retries;
        fullSchemaRaw = refinementResult.data;
      }

      // Store and process metadata
      this.logger.log('Storing metadata...');
      const projectId = `proj_${Date.now().toString(36)}`;
      const metadata = await this.metadataService.processAndStore(projectId, fullSchemaRaw);
      
      await this.cacheManager.set(cacheKey, metadata, 3600000);
      return { schema: metadata, metrics: { retries: totalRetries } };

    } catch (error: any) {
      this.logger.error('Failed to generate schema via Gemini pipeline, falling back to mock generation...', error);
      const mockSchema = await this.processMock(cacheKey);
      return { schema: mockSchema, metrics: { retries: totalRetries } };
    }
  }

  async generateWithRepair<T>(prompt: string, validator: (data: any) => T, maxRetries = 3): Promise<{ data: T, retries: number }> {
    let currentPrompt = prompt;
    let lastError: any = null;
    let retries = 0;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const model = this.genAI!.getGenerativeModel({ 
          model: 'gemini-2.5-flash',
          generationConfig: { responseMimeType: "application/json", temperature: 0.2 }
        });
        
        const response = await model.generateContent({
          contents: [{ role: 'user', parts: [{ text: currentPrompt }] }]
        });
        
        const content = response.response.text();
        const rawPayload = JSON.parse(content || '{}');
        
        const validData = validator(rawPayload); 
        return { data: validData, retries };
      } catch (error: any) {
        lastError = error;
        retries++;
        this.logger.warn(`Attempt ${attempt} failed: ${error.message}`);
        currentPrompt = `${prompt}\n\nPREVIOUS ATTEMPT FAILED WITH ERROR: ${error.message}\nPlease fix the JSON to strictly adhere to the schema and resolve the error. Ensure you output ONLY valid JSON.`;
      }
    }

    throw new Error(`Generation failed after ${maxRetries} attempts. Last error: ${lastError?.message}`);
  }

  private getArchitecturePrompt(userPrompt: string): string {
    return `You are an expert AI software architect.
Analyze the following user prompt and extract the high-level system architecture.
Your output MUST be a strict JSON object matching this schema:
{
  "appName": "string",
  "description": "string",
  "isVague": boolean (true if the prompt lacks enough detail to infer basic entities),
  "clarificationNeeded": "string (optional, what to ask the user)",
  "entities": [{ "name": "string", "purpose": "string" }],
  "userRoles": ["string"]
}

User Request: ${userPrompt}`;
  }

  private getDatabasePrompt(userPrompt: string, architecture: any): string {
    return `You are an expert database architect.
Based on the architecture, generate the DATABASE models.
Architecture Context: ${JSON.stringify(architecture)}
User Request: ${userPrompt}

Your output MUST be a strict JSON object matching this schema:
{
  "models": [{ "name": "string", "fields": [{ "name": "string", "type": "string|int|float|boolean|date|relation", "isRequired": boolean, "isUnique": boolean, "relationTarget": "string (optional, required if type=relation, must be another model name)" }] }]
}`;
  }

  private getApiAuthPrompt(userPrompt: string, architecture: any, dbSchema: any): string {
    return `You are an expert API & Security architect.
Based on the architecture and DB models, generate the Auth rules and API endpoints.
Architecture Context: ${JSON.stringify(architecture)}
DB Models: ${JSON.stringify(dbSchema)}

Your output MUST be a strict JSON object matching this schema:
{
  "auth": {
    "roles": ["string (must match userRoles)"],
    "rules": [{ "role": "string", "permissions": ["string"] }]
  },
  "api": [{
    "path": "string (e.g. /api/users)",
    "method": "GET|POST|PUT|DELETE|PATCH",
    "rolesAllowed": ["string (must match defined roles)"],
    "requestSchema": {},
    "responseSchema": {}
  }]
}`;
  }

  private getUiPrompt(userPrompt: string, architecture: any, dbSchema: any, apiSchema: any): string {
    return `You are an expert Frontend architect.
Generate the frontend UI and workflows based on the defined backend.
Architecture: ${JSON.stringify(architecture)}
DB Models: ${JSON.stringify(dbSchema)}
API: ${JSON.stringify(apiSchema)}

Your output MUST be a strict JSON object matching this schema:
{
  "frontend": {
    "pages": { "[route]": { "id": "string", "title": "string", "route": "string", "components": [{ "id": "string", "type": "form|table|text|button|card|chart", "props": {} }] } },
    "navigation": [{ "label": "string", "route": "string" }]
  },
  "workflows": [{ "id": "string", "name": "string", "trigger": { "type": "create|update|delete|manual", "model": "string (must exist in DB Models)" }, "actions": [{ "id": "string", "type": "email|notification|webhook", "config": {} }] }]
}

IMPORTANT: Components that fetch or display data must reference actual models defined in the DB.`;
  }

  private getRefinementPrompt(currentSchema: any, errors: string[]): string {
    return `You are an expert QA Engineer. 
The generated App Schema has cross-layer inconsistencies that prevent it from compiling.
Current Inconsistencies:
${errors.join('\n')}

Full Current Schema:
${JSON.stringify(currentSchema)}

Please fix ONLY the parts that cause the inconsistencies and return the ENTIRE fixed Full App Schema JSON object.`;
  }

  private async processMock(cacheKey: string) {
    const rawPayload = {
      appName: "SaaS CRM Pro",
      auth: { roles: ["Admin", "Sales"], rules: [{ role: "Admin", permissions: ["view_all", "edit_all"] }] },
      backend: { 
        models: [
          { name: "Client", fields: [{ name: "name", type: "string", isRequired: true, isUnique: false }, { name: "revenue", type: "float", isRequired: true, isUnique: false }] },
          { name: "Lead", fields: [{ name: "email", type: "string", isRequired: true, isUnique: true }] }
        ], 
        api: [{ path: "/api/clients", method: "GET", rolesAllowed: ["Admin", "Sales"], requestSchema: {}, responseSchema: {} }] 
      },
      frontend: { 
        pages: { 
          "/dashboard": { id: "p1", title: "CRM Dashboard", route: "/dashboard", components: [{ id: "c1", type: "table", props: { dataModel: "Client", columns: ["name", "revenue"] } }] },
          "/leads": { id: "p2", title: "Lead Generation", route: "/leads", components: [{ id: "c2", type: "form", props: { targetModel: "Lead", fields: ["email"] } }] }
        }, 
        navigation: [{ label: "Dashboard", route: "/dashboard" }, { label: "Leads", route: "/leads" }] 
      },
      workflows: []
    };
    const projectId = `proj_${Date.now().toString(36)}`;
    const metadata = await this.metadataService.processAndStore(projectId, rawPayload);
    await this.cacheManager.set(cacheKey, metadata, 3600000);
    return metadata;
  }
}
