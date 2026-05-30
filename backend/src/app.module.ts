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
import { redisStore } from 'cache-manager-redis-yet';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { BullModule } from '@nestjs/bull';

@Module({
  imports: [
    ThrottlerModule.forRoot([{
      ttl: 60000,
      limit: 10,
    }]),
    CacheModule.registerAsync({
      isGlobal: true,
      useFactory: async () => ({
        store: await redisStore({
          socket: {
            host: '127.0.0.1',
            port: 6379,
          },
        }),
      }),
    }),
    BullModule.forRoot({
      redis: {
        host: '127.0.0.1',
        port: 6379,
      },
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
