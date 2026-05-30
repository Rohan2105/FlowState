"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const ai_module_1 = require("./ai/ai.module");
const dynamic_runtime_module_1 = require("./dynamic-runtime/dynamic-runtime.module");
const generation_module_1 = require("./generation/generation.module");
const deploy_module_1 = require("./deploy/deploy.module");
const workflow_module_1 = require("./workflows/workflow.module");
const export_module_1 = require("./export/export.module");
const import_module_1 = require("./common/import.module");
const cache_manager_1 = require("@nestjs/cache-manager");
const cache_manager_redis_yet_1 = require("cache-manager-redis-yet");
const throttler_1 = require("@nestjs/throttler");
const core_1 = require("@nestjs/core");
const bull_1 = require("@nestjs/bull");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            throttler_1.ThrottlerModule.forRoot([{
                    ttl: 60000,
                    limit: 10,
                }]),
            cache_manager_1.CacheModule.registerAsync({
                isGlobal: true,
                useFactory: async () => ({
                    store: await (0, cache_manager_redis_yet_1.redisStore)({
                        socket: {
                            host: '127.0.0.1',
                            port: 6379,
                        },
                    }),
                }),
            }),
            bull_1.BullModule.forRoot({
                redis: {
                    host: '127.0.0.1',
                    port: 6379,
                },
            }),
            ai_module_1.AiModule,
            dynamic_runtime_module_1.DynamicRuntimeModule,
            generation_module_1.GenerationModule,
            deploy_module_1.DeployModule,
            workflow_module_1.WorkflowModule,
            export_module_1.ExportModule,
            import_module_1.ImportModule
        ],
        controllers: [app_controller_1.AppController],
        providers: [
            app_service_1.AppService,
            {
                provide: core_1.APP_GUARD,
                useClass: throttler_1.ThrottlerGuard
            }
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map