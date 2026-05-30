import { Injectable, Logger } from '@nestjs/common';
import * as fs from 'fs/promises';
import * as path from 'path';

@Injectable()
export class UiGeneratorService {
  private readonly logger = new Logger(UiGeneratorService.name);

  async generateUi(schema: any) {
    this.logger.log('Generating UI components...');
    const outDir = path.join(process.cwd(), '../generated-apps/frontend/components');
    await fs.mkdir(outDir, { recursive: true });
    
    for (const comp of schema.frontend?.components || []) {
      const code = `// Auto-generated ${comp.type} component\nexport default function ${comp.id}Component() { return <div>${comp.type}</div>; }`;
      await fs.writeFile(path.join(outDir, `${comp.id}.tsx`), code);
    }
  }
}
