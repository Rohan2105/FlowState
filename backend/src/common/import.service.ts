import { Injectable, Logger } from '@nestjs/common';
import * as csvParser from 'csv-parser';
import { Readable } from 'stream';
import { PrismaGeneratorService } from '../generation/prisma.generator';
import { DbMigratorService } from '../deploy/db-migrator.service';

@Injectable()
export class ImportService {
  private readonly logger = new Logger(ImportService.name);

  constructor(
    private readonly prismaGenerator: PrismaGeneratorService,
    private readonly dbMigrator: DbMigratorService
  ) {}

  async processCsv(buffer: Buffer): Promise<any> {
    const results: any[] = [];
    const stream = Readable.from(buffer);

    return new Promise((resolve, reject) => {
      stream
        // @ts-ignore - csv-parser types are tricky with CommonJS
        .pipe(csvParser())
        .on('data', (data: any) => results.push(data))
        .on('end', async () => {
          if (results.length === 0) {
            return reject(new Error('CSV is empty'));
          }

          // Infer schema from first row
          const firstRow = results[0];
          const fields = Object.keys(firstRow).map((key) => {
            const value = firstRow[key];
            let type = 'string';
            if (!isNaN(Number(value)) && value !== '') {
              type = Number.isInteger(Number(value)) ? 'int' : 'float';
            }
            return {
              name: key.replace(/[^a-zA-Z0-9_]/g, '').toLowerCase() || 'unnamed_field',
              type,
              isRequired: false,
              isUnique: false
            };
          });

          const modelName = 'ImportedModel' + Date.now().toString().slice(-4);
          
          const schema = {
            appName: 'FlowState Import',
            backend: {
              models: [{ name: modelName, fields }]
            },
            frontend: {
              components: [
                { type: 'table', props: { source: modelName, columns: fields.map(f => f.name) }, id: 'import-table' },
                { type: 'form', props: { title: 'Add Data', targetModel: modelName, fields }, id: 'import-form' }
              ]
            },
            workflows: []
          };

          this.logger.log(`Inferred schema for ${modelName} with ${fields.length} fields`);
          
          const schemaString = this.prismaGenerator.generatePrismaSchemaString(schema.backend.models);
          await this.dbMigrator.writeSchemaAndPush(schemaString);

          resolve({ success: true, schema, rowCount: results.length, modelName });
        })
        .on('error', (err: any) => reject(err));
    });
  }
}
