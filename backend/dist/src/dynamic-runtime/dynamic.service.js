"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var DynamicService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamicService = void 0;
const common_1 = require("@nestjs/common");
const pg_1 = require("pg");
const workflow_service_1 = require("../workflows/workflow.service");
const model_registry_service_1 = require("./model-registry.service");
let DynamicService = DynamicService_1 = class DynamicService {
    workflowService;
    modelRegistry;
    logger = new common_1.Logger(DynamicService_1.name);
    pool;
    constructor(workflowService, modelRegistry) {
        this.workflowService = workflowService;
        this.modelRegistry = modelRegistry;
        const connectionString = process.env.DATABASE_URL;
        this.pool = new pg_1.Pool({ connectionString });
    }
    async findMany(projectId, modelName, query) {
        await this.ensureModelExists(projectId, modelName);
        const tableName = this.getTableName(projectId, modelName);
        const result = await this.pool.query(`SELECT * FROM "${tableName}"`);
        return result.rows;
    }
    async findUnique(projectId, modelName, id) {
        await this.ensureModelExists(projectId, modelName);
        const tableName = this.getTableName(projectId, modelName);
        const result = await this.pool.query(`SELECT * FROM "${tableName}" WHERE id = $1`, [id]);
        if (result.rows.length === 0)
            throw new common_1.NotFoundException(`${modelName} with ID ${id} not found`);
        return result.rows[0];
    }
    async create(projectId, modelName, data) {
        await this.ensureModelExists(projectId, modelName);
        const tableName = this.getTableName(projectId, modelName);
        const keys = Object.keys(data).map(k => `"${k}"`).join(', ');
        const values = Object.values(data);
        const placeholders = values.map((_, i) => `$${i + 1}`).join(', ');
        const result = await this.pool.query(`INSERT INTO "${tableName}" (${keys}) VALUES (${placeholders}) RETURNING *`, values);
        const created = result.rows[0];
        await this.workflowService.triggerEvent(projectId, 'on_record_created', { modelName, record: created });
        return created;
    }
    async update(projectId, modelName, id, data) {
        await this.ensureModelExists(projectId, modelName);
        const tableName = this.getTableName(projectId, modelName);
        const keys = Object.keys(data);
        const values = Object.values(data);
        const sets = keys.map((k, i) => `"${k}" = $${i + 2}`).join(', ');
        const result = await this.pool.query(`UPDATE "${tableName}" SET ${sets} WHERE id = $1 RETURNING *`, [id, ...values]);
        const updated = result.rows[0];
        await this.workflowService.triggerEvent(projectId, 'on_record_updated', { modelName, record: updated });
        return updated;
    }
    async remove(projectId, modelName, id) {
        await this.ensureModelExists(projectId, modelName);
        const tableName = this.getTableName(projectId, modelName);
        const result = await this.pool.query(`DELETE FROM "${tableName}" WHERE id = $1 RETURNING *`, [id]);
        const removed = result.rows[0];
        await this.workflowService.triggerEvent(projectId, 'on_record_deleted', { modelName, record: removed });
        return removed;
    }
    createdTables = new Set();
    async ensureModelExists(projectId, modelName) {
        const tableName = this.getTableName(projectId, modelName);
        if (this.createdTables.has(tableName))
            return;
        await this.modelRegistry.validateModelExists(projectId, modelName);
        const metadata = await this.modelRegistry.getMetadata(projectId);
        const model = metadata?.backend?.models?.find(m => m.name === modelName);
        if (!model)
            throw new common_1.NotFoundException(`Model ${modelName} metadata not found`);
        const columns = model.fields.map(f => {
            let pgType = 'TEXT';
            if (f.type === 'int')
                pgType = 'INTEGER';
            if (f.type === 'float')
                pgType = 'REAL';
            if (f.type === 'boolean')
                pgType = 'BOOLEAN';
            if (f.type === 'date')
                pgType = 'TIMESTAMP';
            const unique = f.isUnique ? 'UNIQUE' : '';
            const notNull = f.isRequired ? 'NOT NULL' : '';
            return `"${f.name}" ${pgType} ${unique} ${notNull}`;
        });
        if (!columns.some(c => c.startsWith('"id"'))) {
            columns.unshift('"id" SERIAL PRIMARY KEY');
        }
        const createTableQuery = `
      CREATE TABLE IF NOT EXISTS "${tableName}" (
        ${columns.join(',\n        ')}
      );
    `;
        try {
            await this.pool.query(createTableQuery);
            this.createdTables.add(tableName);
        }
        catch (e) {
            if (e.code === '23505' || e.code === '42P07') {
                this.createdTables.add(tableName);
            }
            else {
                throw e;
            }
        }
    }
    getTableName(projectId, modelName) {
        return `${projectId}_${modelName}`;
    }
};
exports.DynamicService = DynamicService;
exports.DynamicService = DynamicService = DynamicService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [workflow_service_1.WorkflowService,
        model_registry_service_1.ModelRegistryService])
], DynamicService);
//# sourceMappingURL=dynamic.service.js.map