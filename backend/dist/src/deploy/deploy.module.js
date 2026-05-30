"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeployModule = void 0;
const common_1 = require("@nestjs/common");
const db_migrator_service_1 = require("./db-migrator.service");
const deploy_controller_1 = require("./deploy.controller");
const github_service_1 = require("./github.service");
const vercel_service_1 = require("./vercel.service");
const railway_service_1 = require("./railway.service");
const metadata_module_1 = require("../metadata/metadata.module");
let DeployModule = class DeployModule {
};
exports.DeployModule = DeployModule;
exports.DeployModule = DeployModule = __decorate([
    (0, common_1.Module)({
        imports: [metadata_module_1.MetadataModule],
        controllers: [deploy_controller_1.DeployController],
        providers: [github_service_1.GithubService, vercel_service_1.VercelService, railway_service_1.RailwayService, db_migrator_service_1.DbMigratorService],
        exports: [github_service_1.GithubService, vercel_service_1.VercelService, railway_service_1.RailwayService, db_migrator_service_1.DbMigratorService]
    })
], DeployModule);
//# sourceMappingURL=deploy.module.js.map