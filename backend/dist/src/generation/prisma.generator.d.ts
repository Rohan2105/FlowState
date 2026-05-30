import { AppMetadata } from '../metadata/metadata.types';
export declare class PrismaGeneratorService {
    generateSchema(metadata: AppMetadata): string;
    generatePrismaSchemaString(models: any[], appName?: string): string;
    private mapTypeToPrisma;
}
