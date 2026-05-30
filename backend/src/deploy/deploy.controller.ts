import { Controller, Post, Body, Param } from '@nestjs/common';
import { VercelService } from './vercel.service';
import { RailwayService } from './railway.service';
import { GithubService } from './github.service';
import { MetadataService } from '../metadata/metadata.service';

@Controller('api/deploy')
export class DeployController {
  constructor(
    private readonly vercelService: VercelService,
    private readonly railwayService: RailwayService,
    private readonly githubService: GithubService,
    private readonly metadataService: MetadataService
  ) {}

  @Post(':projectId/github')
  async deployGithub(@Param('projectId') projectId: string) {
    const metadata = await this.metadataService.getProjectMetadata(projectId);
    return this.githubService.exportProject(projectId, metadata);
  }

  @Post(':projectId/vercel')
  async deployVercel(@Param('projectId') projectId: string) {
    return this.vercelService.deploy(projectId);
  }

  @Post(':projectId/railway')
  async deployRailway(@Param('projectId') projectId: string) {
    return this.railwayService.deploy(projectId);
  }
}
