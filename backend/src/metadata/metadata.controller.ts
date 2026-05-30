import { Controller, Get, Param, NotFoundException } from '@nestjs/common';
import { MetadataService } from './metadata.service';

@Controller('api/metadata')
export class MetadataController {
  constructor(private readonly metadataService: MetadataService) {}

  @Get(':projectId')
  async getMetadata(@Param('projectId') projectId: string) {
    const metadata = await this.metadataService.getProjectMetadata(projectId);
    if (!metadata) {
      throw new NotFoundException('Project metadata not found');
    }
    return metadata;
  }
}
