import { Injectable } from '@nestjs/common';
import { AppMetadata, ModelMetadata, FieldMetadata } from '../metadata/metadata.types';

@Injectable()
export class PrismaGeneratorService {
  generateSchema(metadata: AppMetadata): string {
    return this.generatePrismaSchemaString(metadata.backend?.models || [], metadata.appName);
  }

  generatePrismaSchemaString(models: any[], appName: string = 'App'): string {
    let schema = `// Auto-generated Prisma Schema for ${appName}\n\n`;
    
    schema += `generator client {\n  provider = "prisma-client-js"\n}\n\n`;
    schema += `datasource db {\n  provider = "postgresql"\n  url      = env("DATABASE_URL")\n}\n\n`;

    models.forEach((model: any) => {
      schema += `model ${model.name} {\n`;
      schema += `  id String @id @default(uuid())\n`;
      
      model.fields.forEach((field: any) => {
        const prismaType = this.mapTypeToPrisma(field.type);
        const requiredFlag = field.isRequired ? '' : '?';
        const uniqueFlag = field.isUnique ? ' @unique' : '';
        
        if (field.type === 'relation' && field.relationTarget) {
          schema += `  ${field.name}Id String${requiredFlag}\n`;
          schema += `  ${field.name} ${field.relationTarget}${requiredFlag} @relation(fields: [${field.name}Id], references: [id])\n`;
        } else {
          schema += `  ${field.name} ${prismaType}${requiredFlag}${uniqueFlag}\n`;
        }
      });
      
      schema += `  createdAt DateTime @default(now())\n`;
      schema += `  updatedAt DateTime @updatedAt\n`;
      schema += `}\n\n`;
    });

    return schema.trim();
  }

  private mapTypeToPrisma(type: string): string {
    switch (type.toLowerCase()) {
      case 'string': return 'String';
      case 'int': return 'Int';
      case 'float': return 'Float';
      case 'boolean': return 'Boolean';
      case 'date': return 'DateTime';
      default: return 'String';
    }
  }
}
