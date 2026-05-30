import { Module } from '@nestjs/common';
import { DbMigratorService } from './db-migrator.service';
import { DeployController } from './deploy.controller';
import { GithubService } from './github.service';
import { VercelService } from './vercel.service';
import { RailwayService } from './railway.service';
import { MetadataModule } from '../metadata/metadata.module';

@Module({
  imports: [MetadataModule],
  controllers: [DeployController],
  providers: [GithubService, VercelService, RailwayService, DbMigratorService],
  exports: [GithubService, VercelService, RailwayService, DbMigratorService]
})
export class DeployModule {}
