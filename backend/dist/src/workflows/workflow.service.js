"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var WorkflowService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkflowService = void 0;
const common_1 = require("@nestjs/common");
const metadata_service_1 = require("../metadata/metadata.service");
const bull_1 = require("@nestjs/bull");
let WorkflowService = WorkflowService_1 = class WorkflowService {
    metadataService;
    workflowQueue;
    logger = new common_1.Logger(WorkflowService_1.name);
    constructor(metadataService, workflowQueue) {
        this.metadataService = metadataService;
        this.workflowQueue = workflowQueue;
    }
    async triggerEvent(projectId, eventType, payload) {
        const metadata = await this.metadataService.getProjectMetadata(projectId);
        if (!metadata || !metadata.workflows)
            return;
        const matchingWorkflows = metadata.workflows.filter((wf) => wf.trigger.type === eventType && wf.trigger.model === payload.modelName);
        for (const wf of matchingWorkflows) {
            this.logger.log(`Queueing workflow ${wf.name} for event ${eventType}`);
            await this.workflowQueue.add('execute-workflow', {
                workflow: wf,
                payload
            });
        }
    }
};
exports.WorkflowService = WorkflowService;
exports.WorkflowService = WorkflowService = WorkflowService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, bull_1.InjectQueue)('workflow')),
    __metadata("design:paramtypes", [metadata_service_1.MetadataService, Object])
], WorkflowService);
//# sourceMappingURL=workflow.service.js.map