import { Module } from '@nestjs/common';
import { DynamicController } from './dynamic.controller';
import { DynamicService } from './dynamic.service';
import { WorkflowModule } from '../workflows/workflow.module';
import { MetadataModule } from '../metadata/metadata.module';
import { ModelRegistryService } from './model-registry.service';

@Module({
  imports: [WorkflowModule, MetadataModule],
  controllers: [DynamicController],
  providers: [DynamicService, ModelRegistryService],
})
export class DynamicRuntimeModule {}
