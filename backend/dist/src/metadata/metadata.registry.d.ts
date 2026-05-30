import { AppMetadata } from './metadata.types';
export declare class MetadataRegistry {
    private readonly logger;
    private memoryCache;
    saveMetadata(projectId: string, metadata: AppMetadata): Promise<void>;
    getMetadata(projectId: string): Promise<AppMetadata | null>;
}
