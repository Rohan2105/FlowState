import { z } from 'zod';
export declare const ArchitectureSchema: z.ZodObject<{
    appName: z.ZodString;
    description: z.ZodString;
    isVague: z.ZodBoolean;
    clarificationNeeded: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    entities: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        purpose: z.ZodString;
    }, z.core.$strip>>;
    userRoles: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export declare const FieldMetadataSchema: z.ZodObject<{
    name: z.ZodString;
    type: z.ZodEnum<{
        string: "string";
        boolean: "boolean";
        int: "int";
        float: "float";
        date: "date";
        relation: "relation";
    }>;
    isRequired: z.ZodBoolean;
    isUnique: z.ZodBoolean;
    relationTarget: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const ModelMetadataSchema: z.ZodObject<{
    name: z.ZodString;
    fields: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        type: z.ZodEnum<{
            string: "string";
            boolean: "boolean";
            int: "int";
            float: "float";
            date: "date";
            relation: "relation";
        }>;
        isRequired: z.ZodBoolean;
        isUnique: z.ZodBoolean;
        relationTarget: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const ComponentMetadataSchema: z.ZodObject<{
    id: z.ZodString;
    type: z.ZodString;
    props: z.ZodRecord<z.ZodString, z.ZodAny>;
}, z.core.$strip>;
export declare const PageMetadataSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    route: z.ZodString;
    components: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodString;
        props: z.ZodRecord<z.ZodString, z.ZodAny>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const NavigationItemSchema: z.ZodObject<{
    label: z.ZodString;
    route: z.ZodString;
}, z.core.$strip>;
export declare const WorkflowActionSchema: z.ZodObject<{
    id: z.ZodString;
    type: z.ZodEnum<{
        email: "email";
        notification: "notification";
        webhook: "webhook";
    }>;
    config: z.ZodRecord<z.ZodString, z.ZodAny>;
}, z.core.$strip>;
export declare const WorkflowMetadataSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    trigger: z.ZodObject<{
        type: z.ZodEnum<{
            create: "create";
            update: "update";
            delete: "delete";
            manual: "manual";
        }>;
        model: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    actions: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<{
            email: "email";
            notification: "notification";
            webhook: "webhook";
        }>;
        config: z.ZodRecord<z.ZodString, z.ZodAny>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const AuthMetadataSchema: z.ZodObject<{
    roles: z.ZodArray<z.ZodString>;
    rules: z.ZodArray<z.ZodObject<{
        role: z.ZodString;
        permissions: z.ZodArray<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const ApiEndpointMetadataSchema: z.ZodObject<{
    path: z.ZodString;
    method: z.ZodEnum<{
        GET: "GET";
        POST: "POST";
        PUT: "PUT";
        DELETE: "DELETE";
        PATCH: "PATCH";
    }>;
    rolesAllowed: z.ZodArray<z.ZodString>;
    requestSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    responseSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
}, z.core.$strip>;
export declare const FullAppSchema: z.ZodObject<{
    appName: z.ZodString;
    auth: z.ZodObject<{
        roles: z.ZodArray<z.ZodString>;
        rules: z.ZodArray<z.ZodObject<{
            role: z.ZodString;
            permissions: z.ZodArray<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    frontend: z.ZodObject<{
        pages: z.ZodRecord<z.ZodString, z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            route: z.ZodString;
            components: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                type: z.ZodString;
                props: z.ZodRecord<z.ZodString, z.ZodAny>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        navigation: z.ZodArray<z.ZodObject<{
            label: z.ZodString;
            route: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    backend: z.ZodObject<{
        models: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            fields: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                type: z.ZodEnum<{
                    string: "string";
                    boolean: "boolean";
                    int: "int";
                    float: "float";
                    date: "date";
                    relation: "relation";
                }>;
                isRequired: z.ZodBoolean;
                isUnique: z.ZodBoolean;
                relationTarget: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        api: z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            method: z.ZodEnum<{
                GET: "GET";
                POST: "POST";
                PUT: "PUT";
                DELETE: "DELETE";
                PATCH: "PATCH";
            }>;
            rolesAllowed: z.ZodArray<z.ZodString>;
            requestSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
            responseSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    workflows: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        trigger: z.ZodObject<{
            type: z.ZodEnum<{
                create: "create";
                update: "update";
                delete: "delete";
                manual: "manual";
            }>;
            model: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
        actions: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            type: z.ZodEnum<{
                email: "email";
                notification: "notification";
                webhook: "webhook";
            }>;
            config: z.ZodRecord<z.ZodString, z.ZodAny>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type ArchitectureType = z.infer<typeof ArchitectureSchema>;
export type FullAppSchemaType = z.infer<typeof FullAppSchema>;
export declare function validateCrossLayerConsistency(app: FullAppSchemaType): string[];
