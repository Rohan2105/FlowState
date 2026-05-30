import { Injectable, Logger } from '@nestjs/common';
import { MetadataService } from '../metadata/metadata.service';
import { InjectQueue } from '@nestjs/bull';
import type { Queue } from 'bull';

@Injectable()
export class WorkflowService {
  private readonly logger = new Logger(WorkflowService.name);

  constructor(
    private readonly metadataService: MetadataService,
    @InjectQueue('workflow') private workflowQueue: Queue
  ) {}

  async triggerEvent(projectId: string, eventType: string, payload: any) {
    const metadata = await this.metadataService.getProjectMetadata(projectId);
    if (!metadata || !metadata.workflows) return;

    // Find workflows matching this event trigger
    const matchingWorkflows = metadata.workflows.filter(
      (wf: any) => wf.trigger.type === eventType && wf.trigger.model === payload.modelName
    );

    for (const wf of matchingWorkflows) {
      this.logger.log(`Queueing workflow ${wf.name} for event ${eventType}`);
      
      await this.workflowQueue.add('execute-workflow', {
        workflow: wf,
        payload
      });
    }
  }
}
