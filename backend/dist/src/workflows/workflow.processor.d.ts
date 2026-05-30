import type { Job } from 'bull';
export declare class WorkflowProcessor {
    private readonly logger;
    handleWorkflow(job: Job): Promise<void>;
}
