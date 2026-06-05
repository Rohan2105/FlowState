import { Module } from '@nestjs/common';
import { WorkflowService } from './workflow.service';
import { WorkflowProcessor } from './workflow.processor';
import { MetadataModule } from '../metadata/metadata.module';

const mockQueue = {
  add: async (name: string, data: any) => {
    console.log(`[MockQueue] Added job ${name}`);
    new WorkflowProcessor().handleWorkflow({ id: 'mock', data } as any);
  }
};

@Module({
  imports: [MetadataModule],
  providers: [
    WorkflowService, 
    WorkflowProcessor,
    {
      provide: 'BullQueue_workflow',
      useValue: mockQueue
    }
  ],
  exports: [WorkflowService],
})
export class WorkflowModule {}
