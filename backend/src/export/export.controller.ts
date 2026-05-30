import { Controller, Post, Body } from '@nestjs/common';
import { GithubService } from './github.service';

@Controller('api/export')
export class ExportController {
  constructor(private readonly githubService: GithubService) {}

  @Post('github')
  async exportToGithub(
    @Body('repoName') repoName: string,
    @Body('schema') schema: any,
    @Body('githubToken') githubToken?: string
  ) {
    if (!repoName || !schema) {
      return { error: 'repoName and schema are required' };
    }
    return this.githubService.exportToGithub(repoName, schema, githubToken);
  }
}
