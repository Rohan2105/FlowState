import { z } from 'zod';

// ---------------------------------------------------------
// STAGE 1: INTENT & ARCHITECTURE LAYER (System Design)
// ---------------------------------------------------------
export const ArchitectureSchema = z.object({
  appName: z.string().min(1, "App name is required"),
  description: z.string(),
  isVague: z.boolean().describe("Set to true if the prompt is too vague or confusing to build a concrete app."),
  clarificationNeeded: z.string().nullable().optional().describe("If isVague is true, what questions do we need to ask the user?"),
  entities: z.array(z.object({
    name: z.string(),
    purpose: z.string()
  })),
  userRoles: z.array(z.string())
});

// ---------------------------------------------------------
// STAGE 2: SPECIFIC SCHEMAS (API, DB, UI, Workflows)
// ---------------------------------------------------------

export const FieldMetadataSchema = z.object({
  name: z.string(),
  type: z.enum(['string', 'int', 'float', 'boolean', 'date', 'relation']),
  isRequired: z.boolean(),
  isUnique: z.boolean(),
  relationTarget: z.string().optional()
});

export const ModelMetadataSchema = z.object({
  name: z.string(),
  fields: z.array(FieldMetadataSchema)
});

export const ComponentMetadataSchema = z.object({
  id: z.string(),
  type: z.string(), // 'form' | 'table' | 'text' | 'button' | 'card' | 'chart'
  props: z.record(z.string(), z.any())
});

export const PageMetadataSchema = z.object({
  id: z.string(),
  title: z.string(),
  route: z.string(),
  components: z.array(ComponentMetadataSchema)
});

export const NavigationItemSchema = z.object({
  label: z.string(),
  route: z.string()
});

export const WorkflowActionSchema = z.object({
  id: z.string(),
  type: z.enum(['email', 'notification', 'webhook']),
  config: z.record(z.string(), z.any())
});

export const WorkflowMetadataSchema = z.object({
  id: z.string(),
  name: z.string(),
  trigger: z.object({
    type: z.enum(['create', 'update', 'delete', 'manual']),
    model: z.string().optional()
  }),
  actions: z.array(WorkflowActionSchema)
});

export const AuthMetadataSchema = z.object({
  roles: z.array(z.string()),
  rules: z.array(z.object({
    role: z.string(),
    permissions: z.array(z.string())
  }))
});

export const ApiEndpointMetadataSchema = z.object({
  path: z.string(),
  method: z.enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']),
  rolesAllowed: z.array(z.string()),
  requestSchema: z.record(z.string(), z.any()).optional(),
  responseSchema: z.record(z.string(), z.any()).optional()
});

export const FullAppSchema = z.object({
  appName: z.string(),
  auth: AuthMetadataSchema,
  frontend: z.object({
    pages: z.record(z.string(), PageMetadataSchema),
    navigation: z.array(NavigationItemSchema)
  }),
  backend: z.object({
    models: z.array(ModelMetadataSchema),
    api: z.array(ApiEndpointMetadataSchema)
  }),
  workflows: z.array(WorkflowMetadataSchema)
});

export type ArchitectureType = z.infer<typeof ArchitectureSchema>;
export type FullAppSchemaType = z.infer<typeof FullAppSchema>;

// ---------------------------------------------------------
// CROSS-LAYER VALIDATION
// ---------------------------------------------------------
export function validateCrossLayerConsistency(app: FullAppSchemaType): string[] {
  const errors: string[] = [];
  const modelNames = new Set(app.backend.models.map(m => m.name));
  const authRoles = new Set(app.auth.roles);

  // Check if frontend components referencing models actually exist
  Object.values(app.frontend.pages).forEach(page => {
    page.components.forEach(comp => {
      if (comp.props.source && typeof comp.props.source === 'string') {
        if (!modelNames.has(comp.props.source)) {
          errors.push(`Frontend component ${comp.id} on page ${page.route} references non-existent model: ${comp.props.source}`);
        }
      }
    });
  });

  // Check workflows
  app.workflows.forEach(wf => {
    if (wf.trigger.model && !modelNames.has(wf.trigger.model)) {
      errors.push(`Workflow ${wf.name} references non-existent model: ${wf.trigger.model}`);
    }
  });

  // Check API endpoint roles
  app.backend.api.forEach(api => {
    api.rolesAllowed.forEach(role => {
      if (!authRoles.has(role)) {
        errors.push(`API endpoint ${api.method} ${api.path} allows non-existent role: ${role}`);
      }
    });
  });

  // Check Auth rules roles
  app.auth.rules.forEach(rule => {
    if (!authRoles.has(rule.role)) {
      errors.push(`Auth rule defined for non-existent role: ${rule.role}`);
    }
  });

  return errors;
}
