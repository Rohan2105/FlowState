import { MetadataService } from '../metadata/metadata.service';
export declare class ModelRegistryService {
    private readonly metadataService;
    constructor(metadataService: MetadataService);
    validateModelExists(projectId: string, modelName: string): Promise<boolean>;
    getMetadata(projectId: string): Promise<import("../metadata/metadata.types").AppMetadata | null>;
}
