"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamicRuntimeModule = void 0;
const common_1 = require("@nestjs/common");
const dynamic_controller_1 = require("./dynamic.controller");
const dynamic_service_1 = require("./dynamic.service");
const workflow_module_1 = require("../workflows/workflow.module");
const metadata_module_1 = require("../metadata/metadata.module");
const model_registry_service_1 = require("./model-registry.service");
let DynamicRuntimeModule = class DynamicRuntimeModule {
};
exports.DynamicRuntimeModule = DynamicRuntimeModule;
exports.DynamicRuntimeModule = DynamicRuntimeModule = __decorate([
    (0, common_1.Module)({
        imports: [workflow_module_1.WorkflowModule, metadata_module_1.MetadataModule],
        controllers: [dynamic_controller_1.DynamicController],
        providers: [dynamic_service_1.DynamicService, model_registry_service_1.ModelRegistryService],
    })
], DynamicRuntimeModule);
//# sourceMappingURL=dynamic-runtime.module.js.map