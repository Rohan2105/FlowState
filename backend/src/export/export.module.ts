import { Module } from '@nestjs/common';
import { ExportController } from './export.controller';
import { GithubService } from './github.service';

@Module({
  controllers: [ExportController],
  providers: [GithubService],
  exports: [GithubService],
})
export class ExportModule {}
