"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkflowModule = void 0;
const common_1 = require("@nestjs/common");
const workflow_service_1 = require("./workflow.service");
const workflow_processor_1 = require("./workflow.processor");
const metadata_module_1 = require("../metadata/metadata.module");
const mockQueue = {
    add: async (name, data) => {
        console.log(`[MockQueue] Added job ${name}`);
        new workflow_processor_1.WorkflowProcessor().handleWorkflow({ id: 'mock', data });
    }
};
let WorkflowModule = class WorkflowModule {
};
exports.WorkflowModule = WorkflowModule;
exports.WorkflowModule = WorkflowModule = __decorate([
    (0, common_1.Module)({
        imports: [metadata_module_1.MetadataModule],
        providers: [
            workflow_service_1.WorkflowService,
            workflow_processor_1.WorkflowProcessor,
            {
                provide: 'BullQueue_workflow',
                useValue: mockQueue
            }
        ],
        exports: [workflow_service_1.WorkflowService],
    })
], WorkflowModule);
//# sourceMappingURL=workflow.module.js.map