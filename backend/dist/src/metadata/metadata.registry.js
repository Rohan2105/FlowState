"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var MetadataRegistry_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetadataRegistry = void 0;
const common_1 = require("@nestjs/common");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
let MetadataRegistry = MetadataRegistry_1 = class MetadataRegistry {
    logger = new common_1.Logger(MetadataRegistry_1.name);
    memoryCache = new Map();
    async saveMetadata(projectId, metadata) {
        this.memoryCache.set(projectId, metadata);
        const projectPath = path.join(process.cwd(), '..', 'generated-apps', projectId);
        if (!fs.existsSync(projectPath)) {
            fs.mkdirSync(projectPath, { recursive: true });
        }
        fs.writeFileSync(path.join(projectPath, 'metadata.json'), JSON.stringify(metadata, null, 2));
        const prismaSchema = metadata.generated?.prisma || '';
        fs.writeFileSync(path.join(projectPath, 'schema.prisma'), prismaSchema);
        const swaggerDocs = metadata.generated?.swagger || '';
        fs.writeFileSync(path.join(projectPath, 'api-docs.md'), swaggerDocs);
        fs.writeFileSync(path.join(projectPath, 'workflows.json'), JSON.stringify(metadata.workflows || [], null, 2));
        const dirs = ['exports', 'deployment', 'snapshots'];
        dirs.forEach(dir => {
            const dirPath = path.join(projectPath, dir);
            if (!fs.existsSync(dirPath)) {
                fs.mkdirSync(dirPath);
            }
        });
        this.logger.log(`Saved metadata and project structure for project ${projectId}`);
    }
    async getMetadata(projectId) {
        if (this.memoryCache.has(projectId)) {
            return this.memoryCache.get(projectId);
        }
        const projectPath = path.join(process.cwd(), '..', 'generated-apps', projectId, 'metadata.json');
        if (fs.existsSync(projectPath)) {
            const raw = fs.readFileSync(projectPath, 'utf8');
            const parsed = JSON.parse(raw);
            this.memoryCache.set(projectId, parsed);
            return parsed;
        }
        return null;
    }
};
exports.MetadataRegistry = MetadataRegistry;
exports.MetadataRegistry = MetadataRegistry = MetadataRegistry_1 = __decorate([
    (0, common_1.Injectable)()
], MetadataRegistry);
//# sourceMappingURL=metadata.registry.js.map