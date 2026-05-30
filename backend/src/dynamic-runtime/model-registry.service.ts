import { Injectable, NotFoundException } from '@nestjs/common';
import { MetadataService } from '../metadata/metadata.service';

@Injectable()
export class ModelRegistryService {
  constructor(private readonly metadataService: MetadataService) {}

  async validateModelExists(projectId: string, modelName: string): Promise<boolean> {
    const metadata = await this.metadataService.getProjectMetadata(projectId);
    if (!metadata) {
      throw new NotFoundException(`Project ${projectId} not found`);
    }

    const model = metadata.backend.models.find(
      (m: any) => m.name.toLowerCase() === modelName.toLowerCase()
    );

    if (!model) {
      throw new NotFoundException(`Model ${modelName} not found in project ${projectId}`);
    }

    return true;
  }

  async getMetadata(projectId: string) {
    return await this.metadataService.getProjectMetadata(projectId);
  }
}
