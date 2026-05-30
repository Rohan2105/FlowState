"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var ImportService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImportService = void 0;
const common_1 = require("@nestjs/common");
const csvParser = __importStar(require("csv-parser"));
const stream_1 = require("stream");
const prisma_generator_1 = require("../generation/prisma.generator");
const db_migrator_service_1 = require("../deploy/db-migrator.service");
let ImportService = ImportService_1 = class ImportService {
    prismaGenerator;
    dbMigrator;
    logger = new common_1.Logger(ImportService_1.name);
    constructor(prismaGenerator, dbMigrator) {
        this.prismaGenerator = prismaGenerator;
        this.dbMigrator = dbMigrator;
    }
    async processCsv(buffer) {
        const results = [];
        const stream = stream_1.Readable.from(buffer);
        return new Promise((resolve, reject) => {
            stream
                .pipe(csvParser())
                .on('data', (data) => results.push(data))
                .on('end', async () => {
                if (results.length === 0) {
                    return reject(new Error('CSV is empty'));
                }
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
                .on('error', (err) => reject(err));
        });
    }
};
exports.ImportService = ImportService;
exports.ImportService = ImportService = ImportService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_generator_1.PrismaGeneratorService,
        db_migrator_service_1.DbMigratorService])
], ImportService);
//# sourceMappingURL=import.service.js.map