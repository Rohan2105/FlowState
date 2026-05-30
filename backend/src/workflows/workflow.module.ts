import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { WorkflowService } from './workflow.service';
import { WorkflowProcessor } from './workflow.processor';
import { MetadataModule } from '../metadata/metadata.module';

@Module({
  imports: [
    MetadataModule,
    BullModule.registerQueue({
      name: 'workflow',
    })
  ],
  providers: [WorkflowService, WorkflowProcessor],
  exports: [WorkflowService],
})
export class WorkflowModule {}
