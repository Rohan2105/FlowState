"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FullAppSchema = exports.ApiEndpointMetadataSchema = exports.AuthMetadataSchema = exports.WorkflowMetadataSchema = exports.WorkflowActionSchema = exports.NavigationItemSchema = exports.PageMetadataSchema = exports.ComponentMetadataSchema = exports.ModelMetadataSchema = exports.FieldMetadataSchema = exports.ArchitectureSchema = void 0;
exports.validateCrossLayerConsistency = validateCrossLayerConsistency;
const zod_1 = require("zod");
exports.ArchitectureSchema = zod_1.z.object({
    appName: zod_1.z.string().min(1, "App name is required"),
    description: zod_1.z.string(),
    isVague: zod_1.z.boolean().describe("Set to true if the prompt is too vague or confusing to build a concrete app."),
    clarificationNeeded: zod_1.z.string().nullable().optional().describe("If isVague is true, what questions do we need to ask the user?"),
    entities: zod_1.z.array(zod_1.z.object({
        name: zod_1.z.string(),
        purpose: zod_1.z.string()
    })),
    userRoles: zod_1.z.array(zod_1.z.string())
});
exports.FieldMetadataSchema = zod_1.z.object({
    name: zod_1.z.string(),
    type: zod_1.z.enum(['string', 'int', 'float', 'boolean', 'date', 'relation']),
    isRequired: zod_1.z.boolean(),
    isUnique: zod_1.z.boolean(),
    relationTarget: zod_1.z.string().optional()
});
exports.ModelMetadataSchema = zod_1.z.object({
    name: zod_1.z.string(),
    fields: zod_1.z.array(exports.FieldMetadataSchema)
});
exports.ComponentMetadataSchema = zod_1.z.object({
    id: zod_1.z.string(),
    type: zod_1.z.string(),
    props: zod_1.z.record(zod_1.z.string(), zod_1.z.any())
});
exports.PageMetadataSchema = zod_1.z.object({
    id: zod_1.z.string(),
    title: zod_1.z.string(),
    route: zod_1.z.string(),
    components: zod_1.z.array(exports.ComponentMetadataSchema)
});
exports.NavigationItemSchema = zod_1.z.object({
    label: zod_1.z.string(),
    route: zod_1.z.string()
});
exports.WorkflowActionSchema = zod_1.z.object({
    id: zod_1.z.string(),
    type: zod_1.z.enum(['email', 'notification', 'webhook']),
    config: zod_1.z.record(zod_1.z.string(), zod_1.z.any())
});
exports.WorkflowMetadataSchema = zod_1.z.object({
    id: zod_1.z.string(),
    name: zod_1.z.string(),
    trigger: zod_1.z.object({
        type: zod_1.z.enum(['create', 'update', 'delete', 'manual']),
        model: zod_1.z.string().optional()
    }),
    actions: zod_1.z.array(exports.WorkflowActionSchema)
});
exports.AuthMetadataSchema = zod_1.z.object({
    roles: zod_1.z.array(zod_1.z.string()),
    rules: zod_1.z.array(zod_1.z.object({
        role: zod_1.z.string(),
        permissions: zod_1.z.array(zod_1.z.string())
    }))
});
exports.ApiEndpointMetadataSchema = zod_1.z.object({
    path: zod_1.z.string(),
    method: zod_1.z.enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']),
    rolesAllowed: zod_1.z.array(zod_1.z.string()),
    requestSchema: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).optional(),
    responseSchema: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).optional()
});
exports.FullAppSchema = zod_1.z.object({
    appName: zod_1.z.string(),
    auth: exports.AuthMetadataSchema,
    frontend: zod_1.z.object({
        pages: zod_1.z.record(zod_1.z.string(), exports.PageMetadataSchema),
        navigation: zod_1.z.array(exports.NavigationItemSchema)
    }),
    backend: zod_1.z.object({
        models: zod_1.z.array(exports.ModelMetadataSchema),
        api: zod_1.z.array(exports.ApiEndpointMetadataSchema)
    }),
    workflows: zod_1.z.array(exports.WorkflowMetadataSchema)
});
function validateCrossLayerConsistency(app) {
    const errors = [];
    const modelNames = new Set(app.backend.models.map(m => m.name));
    const authRoles = new Set(app.auth.roles);
    Object.values(app.frontend.pages).forEach(page => {
        page.components.forEach(comp => {
            if (comp.props.source && typeof comp.props.source === 'string') {
                if (!modelNames.has(comp.props.source)) {
                    errors.push(`Frontend component ${comp.id} on page ${page.route} references non-existent model: ${comp.props.source}`);
                }
            }
        });
    });
    app.workflows.forEach(wf => {
        if (wf.trigger.model && !modelNames.has(wf.trigger.model)) {
            errors.push(`Workflow ${wf.name} references non-existent model: ${wf.trigger.model}`);
        }
    });
    app.backend.api.forEach(api => {
        api.rolesAllowed.forEach(role => {
            if (!authRoles.has(role)) {
                errors.push(`API endpoint ${api.method} ${api.path} allows non-existent role: ${role}`);
            }
        });
    });
    app.auth.rules.forEach(rule => {
        if (!authRoles.has(rule.role)) {
            errors.push(`Auth rule defined for non-existent role: ${rule.role}`);
        }
    });
    return errors;
}
//# sourceMappingURL=app-schema.validator.js.map