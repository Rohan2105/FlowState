import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AiModule } from './ai/ai.module';
import { DynamicRuntimeModule } from './dynamic-runtime/dynamic-runtime.module';
import { GenerationModule } from './generation/generation.module';
import { DeployModule } from './deploy/deploy.module';
import { WorkflowModule } from './workflows/workflow.module';
import { ExportModule } from './export/export.module';
import { ImportModule } from './common/import.module';
import { CacheModule } from '@nestjs/cache-manager';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';

@Module({
  imports: [
    ThrottlerModule.forRoot([{
      ttl: 60000,
      limit: 10,
    }]),
    CacheModule.register({
      isGlobal: true,
    }),
    AiModule,
    DynamicRuntimeModule,
    GenerationModule,
    DeployModule,
    WorkflowModule,
    ExportModule,
    ImportModule
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard
    }
  ],
})
export class AppModule {}
