import { Module } from '@nestjs/common';
import { MetadataService } from './metadata.service';
import { MetadataValidator } from './metadata.validator';
import { MetadataNormalizer } from './metadata.normalizer';
import { MetadataRegistry } from './metadata.registry';
import { MetadataController } from './metadata.controller';
import { PrismaGeneratorService } from '../generation/prisma.generator';
import { SwaggerGeneratorService } from '../generation/swagger.generator';

@Module({
  controllers: [MetadataController],
  providers: [
    MetadataService,
    MetadataValidator,
    MetadataNormalizer,
    MetadataRegistry,
    PrismaGeneratorService,
    SwaggerGeneratorService
  ],
  exports: [MetadataService, PrismaGeneratorService, SwaggerGeneratorService]
})
export class MetadataModule {}
