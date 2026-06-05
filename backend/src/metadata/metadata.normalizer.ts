import { Injectable } from '@nestjs/common';
import { AppMetadata, ComponentMetadata, FieldMetadata } from './metadata.types';

@Injectable()
export class MetadataNormalizer {
  normalize(rawPayload: any): AppMetadata {
    const appName = rawPayload?.appName || 'Untitled App';
    
    // Normalize Backend
    const backend = rawPayload?.backend || {};
    const models = Array.isArray(backend.models) ? backend.models.map((m: any) => ({
      name: this.capitalize(m.name || 'UnnamedModel'),
      fields: Array.isArray(m.fields) ? m.fields.map((f: any) => this.normalizeField(f)) : []
    })) : [];

    // Normalize Frontend
    const frontend = rawPayload?.frontend || {};
    const pages = frontend.pages || {};
    const normalizedPages: Record<string, any> = {};

    for (const [key, page] of Object.entries(pages)) {
      const p: any = page || {};
      normalizedPages[key] = {
        id: p.id || `page-${Math.random().toString(36).substring(7)}`,
        title: p.title || key,
        route: p.route || `/${key.toLowerCase()}`,
        components: Array.isArray(p.components) ? p.components.map((c: any) => this.normalizeComponent(c)) : [],
      };
    }

    // Auto-generate CRUD pages for each model if not present
    models.forEach((model: any) => {
      const modelLower = model.name.toLowerCase();
      
      // List View (Dashboard)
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
                columns: model.fields.map((f: any) => f.name),
                actions: ['edit', 'delete']
              }
            }
          ]
        };
      }

      // Create Form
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

      // Edit Form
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
          .filter((p: any) => !p.route.includes(':id') && !p.route.includes('/new'))
          .map((p: any) => ({ label: p.title, route: p.route }));

    // Normalize Workflows
    let workflows = Array.isArray(rawPayload?.workflows) ? rawPayload.workflows : [];
    
    // Auto-generate default workflows for models
    models.forEach((model: any) => {
      const hasCreateWf = workflows.find((wf: any) => wf.trigger?.type === 'create' && wf.trigger?.model === model.name);
      if (!hasCreateWf) {
        workflows.push({
          id: `wf-${model.name.toLowerCase()}-create`,
          name: `${model.name} Created`,
          trigger: { type: 'create', model: model.name },
          actions: [{ id: `act-${Math.random()}`, type: 'webhook', config: { url: '/api/internal/log', message: 'Store Record' } }]
        });
      }

      const hasUpdateWf = workflows.find((wf: any) => wf.trigger?.type === 'update' && wf.trigger?.model === model.name);
      if (!hasUpdateWf) {
        workflows.push({
          id: `wf-${model.name.toLowerCase()}-update`,
          name: `${model.name} Updated`,
          trigger: { type: 'update', model: model.name },
          actions: [{ id: `act-${Math.random()}`, type: 'webhook', config: { url: '/api/internal/log', message: 'Log Activity' } }]
        });
      }

      const hasDeleteWf = workflows.find((wf: any) => wf.trigger?.type === 'delete' && wf.trigger?.model === model.name);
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

  private normalizeComponent(comp: any): ComponentMetadata {
    const knownTypes = ['form', 'table', 'text', 'button', 'card', 'chart'];
    let type = comp?.type;
    
    if (!type || typeof type !== 'string') {
      type = 'text';
    } else if (!knownTypes.includes(type.toLowerCase())) {
      type = 'text';
    }

    return {
      id: comp?.id || `comp-${Math.random().toString(36).substring(7)}`,
      type: type.toLowerCase(),
      props: typeof comp?.props === 'object' ? comp.props : {}
    };
  }

  private normalizeField(field: any): FieldMetadata {
    const knownTypes = ['string', 'int', 'float', 'boolean', 'date', 'relation'];
    let type = field?.type;
    
    if (!type || typeof type !== 'string') {
      type = 'string';
    } else if (!knownTypes.includes(type.toLowerCase())) {
      type = 'string';
    }

    return {
      name: field?.name || 'unnamed_field',
      type: type.toLowerCase() as any,
      isRequired: field?.isRequired !== false,
      isUnique: !!field?.isUnique,
      relationTarget: field?.relationTarget
    };
  }

  private capitalize(s: string) {
    if (!s) return s;
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
}
