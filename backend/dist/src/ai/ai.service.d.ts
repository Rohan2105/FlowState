import type { Cache } from 'cache-manager';
import { MetadataService } from '../metadata/metadata.service';
export declare class AiService {
    private cacheManager;
    private readonly metadataService;
    private openai;
    private readonly logger;
    constructor(cacheManager: Cache, metadataService: MetadataService);
    generateAppSchema(prompt: string): Promise<any>;
    private getMockSchema;
}
