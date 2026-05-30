import { MetadataValidator } from './metadata.validator';
import { MetadataNormalizer } from './metadata.normalizer';
import { MetadataRegistry } from './metadata.registry';
import { AppMetadata } from './metadata.types';
import { PrismaGeneratorService } from '../generation/prisma.generator';
import { SwaggerGeneratorService } from '../generation/swagger.generator';
export declare class MetadataService {
    private readonly validator;
    private readonly normalizer;
    private readonly registry;
    private readonly prismaGenerator;
    private readonly swaggerGenerator;
    constructor(validator: MetadataValidator, normalizer: MetadataNormalizer, registry: MetadataRegistry, prismaGenerator: PrismaGeneratorService, swaggerGenerator: SwaggerGeneratorService);
    processAndStore(projectId: string, rawPayload: any): Promise<AppMetadata>;
    getProjectMetadata(projectId: string): Promise<AppMetadata | null>;
}
