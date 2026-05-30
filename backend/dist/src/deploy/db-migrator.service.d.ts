export declare class DbMigratorService {
    private readonly logger;
    private readonly prismaPath;
    writeSchemaAndPush(schemaString: string): Promise<boolean>;
}
