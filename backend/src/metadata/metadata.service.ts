import { Injectable } from '@nestjs/common';
import { MetadataValidator } from './metadata.validator';
import { MetadataNormalizer } from './metadata.normalizer';
import { MetadataRegistry } from './metadata.registry';
import { AppMetadata } from './metadata.types';

import { PrismaGeneratorService } from '../generation/prisma.generator';
import { SwaggerGeneratorService } from '../generation/swagger.generator';

@Injectable()
export class MetadataService {
  constructor(
    private readonly validator: MetadataValidator,
    private readonly normalizer: MetadataNormalizer,
    private readonly registry: MetadataRegistry,
    private readonly prismaGenerator: PrismaGeneratorService,
    private readonly swaggerGenerator: SwaggerGeneratorService
  ) {}

  async processAndStore(projectId: string, rawPayload: any): Promise<AppMetadata> {
    // 1. Normalize
    const normalized = this.normalizer.normalize(rawPayload);
    
    // 2. Generate schemas/docs and inject into metadata
    normalized.generated = {
      prisma: this.prismaGenerator.generateSchema(normalized),
      swagger: this.swaggerGenerator.generateDocs(normalized)
    };
    
    // 3. Validate
    this.validator.validate(normalized);
    
    // 4. Register
    await this.registry.saveMetadata(projectId, normalized);
    
    normalized.id = projectId;
    return normalized;
  }

  async getProjectMetadata(projectId: string): Promise<AppMetadata | null> {
    return this.registry.getMetadata(projectId);
  }
}
