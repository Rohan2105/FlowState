import { Module } from '@nestjs/common';
import { PrismaGeneratorService } from './prisma.generator';
import { UiGeneratorService } from './ui.generator';
import { ApiGeneratorService } from './api.generator';

@Module({
  providers: [PrismaGeneratorService, UiGeneratorService, ApiGeneratorService],
  exports: [PrismaGeneratorService, UiGeneratorService, ApiGeneratorService],
})
export class GenerationModule {}
