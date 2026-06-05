export interface AppMetadata {
    id?: string;
    appName: string;
    auth: AuthMetadata;
    frontend: {
        pages: Record<string, PageMetadata>;
        navigation: NavigationItem[];
    };
    backend: {
        models: ModelMetadata[];
        api: ApiEndpointMetadata[];
    };
    workflows: WorkflowMetadata[];
    generated?: {
        prisma?: string;
        swagger?: string;
    };
}
export interface AuthMetadata {
    roles: string[];
    rules: {
        role: string;
        permissions: string[];
    }[];
}
export interface ApiEndpointMetadata {
    path: string;
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    rolesAllowed: string[];
    requestSchema?: Record<string, any>;
    responseSchema?: Record<string, any>;
}
export interface PageMetadata {
    id: string;
    title: string;
    route: string;
    components: ComponentMetadata[];
}
export interface ComponentMetadata {
    id: string;
    type: 'form' | 'table' | 'text' | 'button' | 'card' | 'chart' | string;
    props: Record<string, any>;
}
export interface NavigationItem {
    label: string;
    route: string;
}
export interface ModelMetadata {
    name: string;
    fields: FieldMetadata[];
}
export interface FieldMetadata {
    name: string;
    type: 'string' | 'int' | 'float' | 'boolean' | 'date' | 'relation';
    isRequired: boolean;
    isUnique: boolean;
    relationTarget?: string;
}
export interface WorkflowMetadata {
    id: string;
    name: string;
    trigger: {
        type: 'create' | 'update' | 'delete' | 'manual';
        model?: string;
    };
    actions: WorkflowAction[];
}
export interface WorkflowAction {
    id: string;
    type: 'email' | 'notification' | 'webhook';
    config: Record<string, any>;
}
