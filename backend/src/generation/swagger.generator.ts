import { Injectable } from '@nestjs/common';
import { AppMetadata, ModelMetadata, FieldMetadata } from '../metadata/metadata.types';

@Injectable()
export class SwaggerGeneratorService {
  generateDocs(metadata: AppMetadata): string {
    const models = metadata.backend?.models || [];
    let docs = `# API Documentation for ${metadata.appName}\n\n`;
    docs += `Base URL: \`/api/dynamic/:projectId\`\n\n`;

    models.forEach((model: ModelMetadata) => {
      const modelName = model.name.toLowerCase();
      const modelTitle = model.name;
      
      docs += `## ${modelTitle} Endpoints\n\n`;
      
      // GET (List)
      docs += `### \`GET /${modelName}\`\n`;
      docs += `Returns all ${modelTitle} records.\n\n`;
      docs += `**Response (200 OK):**\n`;
      docs += '```json\n[\n  {\n';
      docs += this.generateMockJson(model.fields, '    ');
      docs += '  }\n]\n```\n\n';

      // POST (Create)
      docs += `### \`POST /${modelName}\`\n`;
      docs += `Creates a new ${modelTitle} record.\n\n`;
      docs += `**Request Body:**\n`;
      docs += '```json\n{\n';
      docs += this.generateMockJson(model.fields.filter(f => f.name !== 'id'), '  ');
      docs += '}\n```\n\n';
      docs += `**Response (201 Created):**\n`;
      docs += '```json\n{\n';
      docs += this.generateMockJson(model.fields, '  ');
      docs += '}\n```\n\n';

      // PUT (Update)
      docs += `### \`PUT /${modelName}/:id\`\n`;
      docs += `Updates an existing ${modelTitle} record.\n\n`;
      docs += `**Request Body:**\n`;
      docs += '```json\n{\n';
      docs += Object.keys(model.fields).length > 0 ? this.generateMockJson(model.fields.filter(f => f.name !== 'id'), '  ') : '';
      docs += '}\n```\n\n';
      docs += `**Response (200 OK):**\n`;
      docs += '```json\n{\n';
      docs += this.generateMockJson(model.fields, '  ');
      docs += '}\n```\n\n';

      // DELETE
      docs += `### \`DELETE /${modelName}/:id\`\n`;
      docs += `Deletes a ${modelTitle} record.\n\n`;
      docs += `**Response (200 OK):**\n`;
      docs += '```json\n{\n  "success": true\n}\n```\n\n';
      
      docs += `---\n\n`;
    });

    return docs;
  }

  private generateMockJson(fields: FieldMetadata[], indent: string): string {
    let jsonStr = '';
    fields.forEach((field, index) => {
      let mockValue: any = `"${field.name}_value"`;
      if (field.type === 'int' || field.type === 'float') mockValue = 0;
      if (field.type === 'boolean') mockValue = false;
      if (field.name === 'id') mockValue = '"uuid-string"';
      
      jsonStr += `${indent}"${field.name}": ${mockValue}${index < fields.length - 1 ? ',' : ''}\n`;
    });
    return jsonStr;
  }
}
