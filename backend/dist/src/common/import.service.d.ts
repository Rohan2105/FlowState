import { PrismaGeneratorService } from '../generation/prisma.generator';
import { DbMigratorService } from '../deploy/db-migrator.service';
export declare class ImportService {
    private readonly prismaGenerator;
    private readonly dbMigrator;
    private readonly logger;
    constructor(prismaGenerator: PrismaGeneratorService, dbMigrator: DbMigratorService);
    processCsv(buffer: Buffer): Promise<any>;
}
