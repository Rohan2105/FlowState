"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var RailwayService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RailwayService = void 0;
const common_1 = require("@nestjs/common");
let RailwayService = RailwayService_1 = class RailwayService {
    logger = new common_1.Logger(RailwayService_1.name);
    async deploy(projectId) {
        this.logger.log(`Deploying backend and database for project ${projectId} to Railway...`);
        return { success: true, url: `https://api-${projectId}.up.railway.app` };
    }
};
exports.RailwayService = RailwayService;
exports.RailwayService = RailwayService = RailwayService_1 = __decorate([
    (0, common_1.Injectable)()
], RailwayService);
//# sourceMappingURL=railway.service.js.map