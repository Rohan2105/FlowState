import { Injectable, Logger } from '@nestjs/common';
import * as fs from 'fs/promises';
import * as path from 'path';

@Injectable()
export class ApiGeneratorService {
  private readonly logger = new Logger(ApiGeneratorService.name);

  async generateApi(schema: any) {
    this.logger.log('Generating API routes...');
    const outDir = path.join(process.cwd(), '../generated-apps/backend/routes');
    await fs.mkdir(outDir, { recursive: true });
    
    for (const model of schema.backend?.models || []) {
      const code = `// Auto-generated route for ${model.name}\nimport { Router } from 'express';\nconst router = Router();\nexport default router;`;
      await fs.writeFile(path.join(outDir, `${model.name.toLowerCase()}.route.ts`), code);
    }
  }
}
