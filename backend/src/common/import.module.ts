import { Module } from '@nestjs/common';
import { ImportController } from './import.controller';
import { ImportService } from './import.service';
import { GenerationModule } from '../generation/generation.module';
import { DeployModule } from '../deploy/deploy.module';

@Module({
  imports: [GenerationModule, DeployModule],
  controllers: [ImportController],
  providers: [ImportService],
})
export class ImportModule {}
