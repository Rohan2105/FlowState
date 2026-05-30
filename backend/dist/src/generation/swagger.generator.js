"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SwaggerGeneratorService = void 0;
const common_1 = require("@nestjs/common");
let SwaggerGeneratorService = class SwaggerGeneratorService {
    generateDocs(metadata) {
        const models = metadata.backend?.models || [];
        let docs = `# API Documentation for ${metadata.appName}\n\n`;
        docs += `Base URL: \`/api/dynamic/:projectId\`\n\n`;
        models.forEach((model) => {
            const modelName = model.name.toLowerCase();
            const modelTitle = model.name;
            docs += `## ${modelTitle} Endpoints\n\n`;
            docs += `### \`GET /${modelName}\`\n`;
            docs += `Returns all ${modelTitle} records.\n\n`;
            docs += `**Response (200 OK):**\n`;
            docs += '```json\n[\n  {\n';
            docs += this.generateMockJson(model.fields, '    ');
            docs += '  }\n]\n```\n\n';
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
            docs += `### \`DELETE /${modelName}/:id\`\n`;
            docs += `Deletes a ${modelTitle} record.\n\n`;
            docs += `**Response (200 OK):**\n`;
            docs += '```json\n{\n  "success": true\n}\n```\n\n';
            docs += `---\n\n`;
        });
        return docs;
    }
    generateMockJson(fields, indent) {
        let jsonStr = '';
        fields.forEach((field, index) => {
            let mockValue = `"${field.name}_value"`;
            if (field.type === 'int' || field.type === 'float')
                mockValue = 0;
            if (field.type === 'boolean')
                mockValue = false;
            if (field.name === 'id')
                mockValue = '"uuid-string"';
            jsonStr += `${indent}"${field.name}": ${mockValue}${index < fields.length - 1 ? ',' : ''}\n`;
        });
        return jsonStr;
    }
};
exports.SwaggerGeneratorService = SwaggerGeneratorService;
exports.SwaggerGeneratorService = SwaggerGeneratorService = __decorate([
    (0, common_1.Injectable)()
], SwaggerGeneratorService);
//# sourceMappingURL=swagger.generator.js.map