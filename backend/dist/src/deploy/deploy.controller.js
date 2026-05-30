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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeployController = void 0;
const common_1 = require("@nestjs/common");
const vercel_service_1 = require("./vercel.service");
const railway_service_1 = require("./railway.service");
const github_service_1 = require("./github.service");
const metadata_service_1 = require("../metadata/metadata.service");
let DeployController = class DeployController {
    vercelService;
    railwayService;
    githubService;
    metadataService;
    constructor(vercelService, railwayService, githubService, metadataService) {
        this.vercelService = vercelService;
        this.railwayService = railwayService;
        this.githubService = githubService;
        this.metadataService = metadataService;
    }
    async deployGithub(projectId) {
        const metadata = await this.metadataService.getProjectMetadata(projectId);
        return this.githubService.exportProject(projectId, metadata);
    }
    async deployVercel(projectId) {
        return this.vercelService.deploy(projectId);
    }
    async deployRailway(projectId) {
        return this.railwayService.deploy(projectId);
    }
};
exports.DeployController = DeployController;
__decorate([
    (0, common_1.Post)(':projectId/github'),
    __param(0, (0, common_1.Param)('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DeployController.prototype, "deployGithub", null);
__decorate([
    (0, common_1.Post)(':projectId/vercel'),
    __param(0, (0, common_1.Param)('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DeployController.prototype, "deployVercel", null);
__decorate([
    (0, common_1.Post)(':projectId/railway'),
    __param(0, (0, common_1.Param)('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DeployController.prototype, "deployRailway", null);
exports.DeployController = DeployController = __decorate([
    (0, common_1.Controller)('api/deploy'),
    __metadata("design:paramtypes", [vercel_service_1.VercelService,
        railway_service_1.RailwayService,
        github_service_1.GithubService,
        metadata_service_1.MetadataService])
], DeployController);
//# sourceMappingURL=deploy.controller.js.map