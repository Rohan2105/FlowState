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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModelRegistryService = void 0;
const common_1 = require("@nestjs/common");
const metadata_service_1 = require("../metadata/metadata.service");
let ModelRegistryService = class ModelRegistryService {
    metadataService;
    constructor(metadataService) {
        this.metadataService = metadataService;
    }
    async validateModelExists(projectId, modelName) {
        const metadata = await this.metadataService.getProjectMetadata(projectId);
        if (!metadata) {
            throw new common_1.NotFoundException(`Project ${projectId} not found`);
        }
        const model = metadata.backend.models.find((m) => m.name.toLowerCase() === modelName.toLowerCase());
        if (!model) {
            throw new common_1.NotFoundException(`Model ${modelName} not found in project ${projectId}`);
        }
        return true;
    }
    async getMetadata(projectId) {
        return await this.metadataService.getProjectMetadata(projectId);
    }
};
exports.ModelRegistryService = ModelRegistryService;
exports.ModelRegistryService = ModelRegistryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [metadata_service_1.MetadataService])
], ModelRegistryService);
//# sourceMappingURL=model-registry.service.js.map