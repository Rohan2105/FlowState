import { MetadataService } from '../metadata/metadata.service';
import type { Queue } from 'bull';
export declare class WorkflowService {
    private readonly metadataService;
    private workflowQueue;
    private readonly logger;
    constructor(metadataService: MetadataService, workflowQueue: Queue);
    triggerEvent(projectId: string, eventType: string, payload: any): Promise<void>;
}
