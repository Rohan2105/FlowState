import { MetadataService } from '../metadata/metadata.service';
export declare class WorkflowService {
    private readonly metadataService;
    private workflowQueue;
    private readonly logger;
    constructor(metadataService: MetadataService, workflowQueue: any);
    triggerEvent(projectId: string, eventType: string, payload: any): Promise<void>;
}
