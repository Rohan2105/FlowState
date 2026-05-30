import { Injectable, Logger } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

@Injectable()
export class DbMigratorService {
  private readonly logger = new Logger(DbMigratorService.name);
  private readonly prismaPath = path.join(process.cwd(), 'prisma', 'schema.prisma');

  async writeSchemaAndPush(schemaString: string): Promise<boolean> {
    try {
      this.logger.log('Writing dynamic Prisma schema to file...');
      fs.writeFileSync(this.prismaPath, schemaString, 'utf-8');

      this.logger.log('Running prisma db push...');
      // Execute prisma db push without prompting
      const { stdout, stderr } = await execAsync('npx prisma db push --accept-data-loss', {
        cwd: process.cwd(),
      });
      
      this.logger.log(`Prisma Push Success: ${stdout}`);
      if (stderr) this.logger.warn(`Prisma Push Warnings: ${stderr}`);

      // We might also need to generate the Prisma Client again so the dynamic models are typed
      await execAsync('npx prisma generate', { cwd: process.cwd() });
      
      return true;
    } catch (error) {
      this.logger.error('Failed to apply dynamic Prisma schema', error);
      throw error;
    }
  }
}
