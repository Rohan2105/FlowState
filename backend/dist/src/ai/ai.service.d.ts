import type { Cache } from 'cache-manager';
import { MetadataService } from '../metadata/metadata.service';
export declare class AiService {
    private cacheManager;
    private readonly metadataService;
    private genAI;
    private readonly logger;
    constructor(cacheManager: Cache, metadataService: MetadataService);
    generateAppSchema(prompt: string): Promise<{
        schema: any;
        metrics: {
            retries: number;
        };
    }>;
    generateWithRepair<T>(prompt: string, validator: (data: any) => T, maxRetries?: number): Promise<{
        data: T;
        retries: number;
    }>;
    private getArchitecturePrompt;
    private getDatabasePrompt;
    private getApiAuthPrompt;
    private getUiPrompt;
    private getRefinementPrompt;
    private processMock;
}
