import { Process, Processor } from '@nestjs/bull';
import { Logger } from '@nestjs/common';
import type { Job } from 'bull';

@Processor('workflow')
export class WorkflowProcessor {
  private readonly logger = new Logger(WorkflowProcessor.name);

  @Process('execute-workflow')
  async handleWorkflow(job: Job) {
    const { workflow, payload } = job.data;
    this.logger.log(`Executing workflow ${workflow.name} [Job ID: ${job.id}]`);
    
    for (const action of workflow.actions) {
      this.logger.log(`Executing action: ${action.type}`);
      // Based on action.type, dispatch
      if (action.type === 'email') {
        this.logger.log(`Sending email to ${action.config?.to}`);
      } else if (action.type === 'webhook') {
        this.logger.log(`Firing webhook to ${action.config?.url} with message: ${action.config?.message}`);
      } else if (action.type === 'notification') {
        this.logger.log(`Sending notification: ${action.config?.message}`);
      }
    }
  }
}
