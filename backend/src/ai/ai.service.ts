import { Injectable, Logger, HttpException, HttpStatus, Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { MetadataService } from '../metadata/metadata.service';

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

  async generateAppSchema(prompt: string): Promise<any> {
    const cacheKey = `ai-prompt:${Buffer.from(prompt).toString('base64')}`;
    const cached = await this.cacheManager.get(cacheKey);
    if (cached) {
      this.logger.log('Returning AI response from cache');
      return cached;
    }

    const systemPrompt = `You are an expert AI software architect. 
You convert a user's app idea into a strict JSON configuration representing the desired application.
The JSON must define:
1. "appName": The name of the application.
2. "backend": { "models": [ { "name": string, "fields": [{ "name": string, "type": string, "isRequired": boolean, "isUnique": boolean }] } ] }
3. "frontend": { "components": [ { "type": string, "props": object, "id": string } ] }
4. "workflows": [ { "trigger": string, "actions": string[] } ]

Return ONLY valid JSON using this exact structure.`;

    let rawPayload: any;
    if (!this.genAI) {
      this.logger.log(`Using mock generation for: ${prompt}`);
      rawPayload = this.getMockSchema();
    } else {
      try {
        const model = this.genAI.getGenerativeModel({ 
          model: 'gemini-2.5-flash'
        });
        
        const combinedPrompt = `${systemPrompt}\n\nUser Request: ${prompt}`;
        
        const response = await model.generateContent({
          contents: [{ role: 'user', parts: [{ text: combinedPrompt }] }]
        });
        
        let content = response.response.text();
        // Remove potential markdown code blocks if the model outputs them
        content = content.replace(/```json/g, '').replace(/```/g, '').trim();
        
        rawPayload = JSON.parse(content || '{}');
      } catch (error) {
        this.logger.error('Failed to generate schema via Gemini', error);
        throw new HttpException('AI Generation Failed', HttpStatus.INTERNAL_SERVER_ERROR);
      }
    }

    const projectId = `proj_${Date.now().toString(36)}`;
    const metadata = await this.metadataService.processAndStore(projectId, rawPayload);
    
    // Cache for 1 hour (3600000ms)
    await this.cacheManager.set(cacheKey, metadata, 3600000);
    return metadata;
  }

  private getMockSchema() {
    return {
      appName: "GeneratedApp",
      backend: {
        models: [
          {
            name: "InventoryItem",
            fields: [
              { name: "name", type: "string", isRequired: true, isUnique: false },
              { name: "quantity", type: "int", isRequired: true, isUnique: false },
              { name: "sku", type: "string", isRequired: true, isUnique: true }
            ]
          }
        ]
      },
      frontend: {
        components: [
          { type: "table", props: { source: "InventoryItem", columns: ["name", "quantity", "sku"] }, id: "inventory-table" }
        ]
      },
      workflows: []
    };
  }
}
