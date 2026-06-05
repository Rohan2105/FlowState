"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetadataNormalizer = void 0;
const common_1 = require("@nestjs/common");
let MetadataNormalizer = class MetadataNormalizer {
    normalize(rawPayload) {
        const appName = rawPayload?.appName || 'Untitled App';
        const backend = rawPayload?.backend || {};
        const models = Array.isArray(backend.models) ? backend.models.map((m) => ({
            name: this.capitalize(m.name || 'UnnamedModel'),
            fields: Array.isArray(m.fields) ? m.fields.map((f) => this.normalizeField(f)) : []
        })) : [];
        const frontend = rawPayload?.frontend || {};
        const pages = frontend.pages || {};
        const normalizedPages = {};
        for (const [key, page] of Object.entries(pages)) {
            const p = page || {};
            normalizedPages[key] = {
                id: p.id || `page-${Math.random().toString(36).substring(7)}`,
                title: p.title || key,
                route: p.route || `/${key.toLowerCase()}`,
                components: Array.isArray(p.components) ? p.components.map((c) => this.normalizeComponent(c)) : [],
            };
        }
        models.forEach((model) => {
            const modelLower = model.name.toLowerCase();
            const listRoute = `/${modelLower}s`;
            if (!Object.values(normalizedPages).find(p => p.route === listRoute)) {
                normalizedPages[`${modelLower}s`] = {
                    id: `page-${modelLower}-list`,
                    title: `${model.name} Dashboard`,
                    route: listRoute,
                    components: [
                        {
                            id: `comp-${modelLower}-table`,
                            type: 'table',
                            props: {
                                model: model.name,
                                columns: model.fields.map((f) => f.name),
                                actions: ['edit', 'delete']
                            }
                        }
                    ]
                };
            }
            const createRoute = `/${modelLower}s/new`;
            if (!Object.values(normalizedPages).find(p => p.route === createRoute)) {
                normalizedPages[`${modelLower}-new`] = {
                    id: `page-${modelLower}-new`,
                    title: `Create ${model.name}`,
                    route: createRoute,
                    components: [
                        {
                            id: `comp-${modelLower}-create-form`,
                            type: 'form',
                            props: {
                                model: model.name,
                                mode: 'create',
                                fields: model.fields
                            }
                        }
                    ]
                };
            }
            const editRoute = `/${modelLower}s/:id/edit`;
            if (!Object.values(normalizedPages).find(p => p.route === editRoute)) {
                normalizedPages[`${modelLower}-edit`] = {
                    id: `page-${modelLower}-edit`,
                    title: `Edit ${model.name}`,
                    route: editRoute,
                    components: [
                        {
                            id: `comp-${modelLower}-edit-form`,
                            type: 'form',
                            props: {
                                model: model.name,
                                mode: 'edit',
                                fields: model.fields
                            }
                        }
                    ]
                };
            }
        });
        const navigation = Array.isArray(frontend.navigation) && frontend.navigation.length > 0
            ? frontend.navigation
            : Object.values(normalizedPages)
                .filter((p) => !p.route.includes(':id') && !p.route.includes('/new'))
                .map((p) => ({ label: p.title, route: p.route }));
        let workflows = Array.isArray(rawPayload?.workflows) ? rawPayload.workflows : [];
        models.forEach((model) => {
            const hasCreateWf = workflows.find((wf) => wf.trigger?.type === 'create' && wf.trigger?.model === model.name);
            if (!hasCreateWf) {
                workflows.push({
                    id: `wf-${model.name.toLowerCase()}-create`,
                    name: `${model.name} Created`,
                    trigger: { type: 'create', model: model.name },
                    actions: [{ id: `act-${Math.random()}`, type: 'webhook', config: { url: '/api/internal/log', message: 'Store Record' } }]
                });
            }
            const hasUpdateWf = workflows.find((wf) => wf.trigger?.type === 'update' && wf.trigger?.model === model.name);
            if (!hasUpdateWf) {
                workflows.push({
                    id: `wf-${model.name.toLowerCase()}-update`,
                    name: `${model.name} Updated`,
                    trigger: { type: 'update', model: model.name },
                    actions: [{ id: `act-${Math.random()}`, type: 'webhook', config: { url: '/api/internal/log', message: 'Log Activity' } }]
                });
            }
            const hasDeleteWf = workflows.find((wf) => wf.trigger?.type === 'delete' && wf.trigger?.model === model.name);
            if (!hasDeleteWf) {
                workflows.push({
                    id: `wf-${model.name.toLowerCase()}-delete`,
                    name: `${model.name} Deleted`,
                    trigger: { type: 'delete', model: model.name },
                    actions: [{ id: `act-${Math.random()}`, type: 'webhook', config: { url: '/api/internal/log', message: 'Audit Log' } }]
                });
            }
        });
        return {
            appName,
            auth: rawPayload?.auth || { roles: [], rules: [] },
            frontend: {
                pages: normalizedPages,
                navigation
            },
            backend: {
                models,
                api: backend.api || []
            },
            workflows
        };
    }
    normalizeComponent(comp) {
        const knownTypes = ['form', 'table', 'text', 'button', 'card', 'chart'];
        let type = comp?.type;
        if (!type || typeof type !== 'string') {
            type = 'text';
        }
        else if (!knownTypes.includes(type.toLowerCase())) {
            type = 'text';
        }
        return {
            id: comp?.id || `comp-${Math.random().toString(36).substring(7)}`,
            type: type.toLowerCase(),
            props: typeof comp?.props === 'object' ? comp.props : {}
        };
    }
    normalizeField(field) {
        const knownTypes = ['string', 'int', 'float', 'boolean', 'date', 'relation'];
        let type = field?.type;
        if (!type || typeof type !== 'string') {
            type = 'string';
        }
        else if (!knownTypes.includes(type.toLowerCase())) {
            type = 'string';
        }
        return {
            name: field?.name || 'unnamed_field',
            type: type.toLowerCase(),
            isRequired: field?.isRequired !== false,
            isUnique: !!field?.isUnique,
            relationTarget: field?.relationTarget
        };
    }
    capitalize(s) {
        if (!s)
            return s;
        return s.charAt(0).toUpperCase() + s.slice(1);
    }
};
exports.MetadataNormalizer = MetadataNormalizer;
exports.MetadataNormalizer = MetadataNormalizer = __decorate([
    (0, common_1.Injectable)()
], MetadataNormalizer);
//# sourceMappingURL=metadata.normalizer.js.map