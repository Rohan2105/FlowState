import { WorkflowService } from '../workflows/workflow.service';
import { ModelRegistryService } from './model-registry.service';
export declare class DynamicService {
    private readonly workflowService;
    private readonly modelRegistry;
    private readonly logger;
    private pool;
    constructor(workflowService: WorkflowService, modelRegistry: ModelRegistryService);
    findMany(projectId: string, modelName: string, query: any): Promise<any[]>;
    findUnique(projectId: string, modelName: string, id: string): Promise<any>;
    create(projectId: string, modelName: string, data: any): Promise<any>;
    update(projectId: string, modelName: string, id: string, data: any): Promise<any>;
    remove(projectId: string, modelName: string, id: string): Promise<any>;
    private createdTables;
    private ensureModelExists;
    private getTableName;
}
