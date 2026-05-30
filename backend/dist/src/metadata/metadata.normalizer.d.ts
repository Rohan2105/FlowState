import { AppMetadata } from './metadata.types';
export declare class MetadataNormalizer {
    normalize(rawPayload: any): AppMetadata;
    private normalizeComponent;
    private normalizeField;
    private capitalize;
}
