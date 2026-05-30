import { MetadataService } from './metadata.service';
export declare class MetadataController {
    private readonly metadataService;
    constructor(metadataService: MetadataService);
    getMetadata(projectId: string): Promise<import("./metadata.types").AppMetadata>;
}
