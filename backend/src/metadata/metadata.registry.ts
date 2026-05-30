import { Injectable, Logger } from '@nestjs/common';
import { AppMetadata } from './metadata.types';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class MetadataRegistry {
  private readonly logger = new Logger(MetadataRegistry.name);
  private memoryCache: Map<string, AppMetadata> = new Map();

  async saveMetadata(projectId: string, metadata: AppMetadata): Promise<void> {
    this.memoryCache.set(projectId, metadata);
    
    // We will save to local filesystem per architecture plan
    const projectPath = path.join(process.cwd(), '..', 'generated-apps', projectId);
    if (!fs.existsSync(projectPath)) {
      fs.mkdirSync(projectPath, { recursive: true });
    }
    
    // Save metadata
    fs.writeFileSync(path.join(projectPath, 'metadata.json'), JSON.stringify(metadata, null, 2));
    
    // Save Prisma schema
    const prismaSchema = metadata.generated?.prisma || '';
    fs.writeFileSync(path.join(projectPath, 'schema.prisma'), prismaSchema);
    
    // Save Swagger docs
    const swaggerDocs = metadata.generated?.swagger || '';
    fs.writeFileSync(path.join(projectPath, 'api-docs.md'), swaggerDocs);
    
    // Save Workflows
    fs.writeFileSync(path.join(projectPath, 'workflows.json'), JSON.stringify(metadata.workflows || [], null, 2));

    // Scaffold other required directories
    const dirs = ['exports', 'deployment', 'snapshots'];
    dirs.forEach(dir => {
      const dirPath = path.join(projectPath, dir);
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath);
      }
    });

    this.logger.log(`Saved metadata and project structure for project ${projectId}`);
  }

  async getMetadata(projectId: string): Promise<AppMetadata | null> {
    if (this.memoryCache.has(projectId)) {
      return this.memoryCache.get(projectId)!;
    }
    
    const projectPath = path.join(process.cwd(), '..', 'generated-apps', projectId, 'metadata.json');
    if (fs.existsSync(projectPath)) {
      const raw = fs.readFileSync(projectPath, 'utf8');
      const parsed = JSON.parse(raw);
      this.memoryCache.set(projectId, parsed);
      return parsed;
    }
    return null;
  }
}
