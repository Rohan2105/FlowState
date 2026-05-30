"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaGeneratorService = void 0;
const common_1 = require("@nestjs/common");
let PrismaGeneratorService = class PrismaGeneratorService {
    generateSchema(metadata) {
        return this.generatePrismaSchemaString(metadata.backend?.models || [], metadata.appName);
    }
    generatePrismaSchemaString(models, appName = 'App') {
        let schema = `// Auto-generated Prisma Schema for ${appName}\n\n`;
        schema += `generator client {\n  provider = "prisma-client-js"\n}\n\n`;
        schema += `datasource db {\n  provider = "postgresql"\n  url      = env("DATABASE_URL")\n}\n\n`;
        models.forEach((model) => {
            schema += `model ${model.name} {\n`;
            schema += `  id String @id @default(uuid())\n`;
            model.fields.forEach((field) => {
                const prismaType = this.mapTypeToPrisma(field.type);
                const requiredFlag = field.isRequired ? '' : '?';
                const uniqueFlag = field.isUnique ? ' @unique' : '';
                if (field.type === 'relation' && field.relationTarget) {
                    schema += `  ${field.name}Id String${requiredFlag}\n`;
                    schema += `  ${field.name} ${field.relationTarget}${requiredFlag} @relation(fields: [${field.name}Id], references: [id])\n`;
                }
                else {
                    schema += `  ${field.name} ${prismaType}${requiredFlag}${uniqueFlag}\n`;
                }
            });
            schema += `  createdAt DateTime @default(now())\n`;
            schema += `  updatedAt DateTime @updatedAt\n`;
            schema += `}\n\n`;
        });
        return schema.trim();
    }
    mapTypeToPrisma(type) {
        switch (type.toLowerCase()) {
            case 'string': return 'String';
            case 'int': return 'Int';
            case 'float': return 'Float';
            case 'boolean': return 'Boolean';
            case 'date': return 'DateTime';
            default: return 'String';
        }
    }
};
exports.PrismaGeneratorService = PrismaGeneratorService;
exports.PrismaGeneratorService = PrismaGeneratorService = __decorate([
    (0, common_1.Injectable)()
], PrismaGeneratorService);
//# sourceMappingURL=prisma.generator.js.map