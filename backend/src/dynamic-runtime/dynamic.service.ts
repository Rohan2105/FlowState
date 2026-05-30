import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { Pool } from 'pg';
import { WorkflowService } from '../workflows/workflow.service';
import { ModelRegistryService } from './model-registry.service';

@Injectable()
export class DynamicService {
  private readonly logger = new Logger(DynamicService.name);
  private pool: Pool;

  constructor(
    private readonly workflowService: WorkflowService,
    private readonly modelRegistry: ModelRegistryService
  ) {
    const connectionString = process.env.DATABASE_URL;
    this.pool = new Pool({ connectionString });
  }

  async findMany(projectId: string, modelName: string, query: any) {
    await this.ensureModelExists(projectId, modelName);
    const tableName = this.getTableName(projectId, modelName);
    // Note: Parameterized query builder should be used in production, this is a simplified MVP
    const result = await this.pool.query(`SELECT * FROM "${tableName}"`);
    return result.rows;
  }

  async findUnique(projectId: string, modelName: string, id: string) {
    await this.ensureModelExists(projectId, modelName);
    const tableName = this.getTableName(projectId, modelName);
    const result = await this.pool.query(`SELECT * FROM "${tableName}" WHERE id = $1`, [id]);
    if (result.rows.length === 0) throw new NotFoundException(`${modelName} with ID ${id} not found`);
    return result.rows[0];
  }

  async create(projectId: string, modelName: string, data: any) {
    await this.ensureModelExists(projectId, modelName);
    const tableName = this.getTableName(projectId, modelName);
    
    // In real implementation, safely parameterize keys and values
    const keys = Object.keys(data).map(k => `"${k}"`).join(', ');
    const values = Object.values(data);
    const placeholders = values.map((_, i) => `$${i + 1}`).join(', ');
    
    const result = await this.pool.query(
      `INSERT INTO "${tableName}" (${keys}) VALUES (${placeholders}) RETURNING *`,
      values
    );
    const created = result.rows[0];
    
    await this.workflowService.triggerEvent(projectId, 'on_record_created', { modelName, record: created });
    return created;
  }

  async update(projectId: string, modelName: string, id: string, data: any) {
    await this.ensureModelExists(projectId, modelName);
    const tableName = this.getTableName(projectId, modelName);
    
    const keys = Object.keys(data);
    const values = Object.values(data);
    const sets = keys.map((k, i) => `"${k}" = $${i + 2}`).join(', ');
    
    const result = await this.pool.query(
      `UPDATE "${tableName}" SET ${sets} WHERE id = $1 RETURNING *`,
      [id, ...values]
    );
    
    const updated = result.rows[0];
    await this.workflowService.triggerEvent(projectId, 'on_record_updated', { modelName, record: updated });
    return updated;
  }

  async remove(projectId: string, modelName: string, id: string) {
    await this.ensureModelExists(projectId, modelName);
    const tableName = this.getTableName(projectId, modelName);
    
    const result = await this.pool.query(`DELETE FROM "${tableName}" WHERE id = $1 RETURNING *`, [id]);
    const removed = result.rows[0];
    
    await this.workflowService.triggerEvent(projectId, 'on_record_deleted', { modelName, record: removed });
    return removed;
  }

  private createdTables = new Set<string>();

  private async ensureModelExists(projectId: string, modelName: string) {
    const tableName = this.getTableName(projectId, modelName);
    if (this.createdTables.has(tableName)) return;

    await this.modelRegistry.validateModelExists(projectId, modelName);
    
    // In a dynamic runtime, automatically create the physical table based on metadata if it doesn't exist
    const metadata = await this.modelRegistry.getMetadata(projectId);
    const model = metadata?.backend?.models?.find(m => m.name === modelName);
    if (!model) throw new NotFoundException(`Model ${modelName} metadata not found`);
    
    // Map metadata types to Postgres types
    const columns = model.fields.map(f => {
      let pgType = 'TEXT';
      if (f.type === 'int') pgType = 'INTEGER';
      if (f.type === 'float') pgType = 'REAL';
      if (f.type === 'boolean') pgType = 'BOOLEAN';
      if (f.type === 'date') pgType = 'TIMESTAMP';
      
      const unique = f.isUnique ? 'UNIQUE' : '';
      const notNull = f.isRequired ? 'NOT NULL' : '';
      
      return `"${f.name}" ${pgType} ${unique} ${notNull}`;
    });

    // Ensure 'id' column exists implicitly if not defined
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
    } catch (e: any) {
      if (e.code === '23505' || e.code === '42P07') {
        // 23505 = unique_violation (sequence already exists), 42P07 = duplicate_table
        this.createdTables.add(tableName);
      } else {
        throw e;
      }
    }
  }

  private getTableName(projectId: string, modelName: string): string {
    // In our architecture, the Prisma generator will create tables named `${projectId}_${modelName}` or just `${modelName}`
    // Since we are simulating an isolated DB schema per project via metadata, we prefix table names with project ID
    return `${projectId}_${modelName}`;
  }
}
