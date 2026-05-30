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
exports.MetadataService = void 0;
const common_1 = require("@nestjs/common");
const metadata_validator_1 = require("./metadata.validator");
const metadata_normalizer_1 = require("./metadata.normalizer");
const metadata_registry_1 = require("./metadata.registry");
const prisma_generator_1 = require("../generation/prisma.generator");
const swagger_generator_1 = require("../generation/swagger.generator");
let MetadataService = class MetadataService {
    validator;
    normalizer;
    registry;
    prismaGenerator;
    swaggerGenerator;
    constructor(validator, normalizer, registry, prismaGenerator, swaggerGenerator) {
        this.validator = validator;
        this.normalizer = normalizer;
        this.registry = registry;
        this.prismaGenerator = prismaGenerator;
        this.swaggerGenerator = swaggerGenerator;
    }
    async processAndStore(projectId, rawPayload) {
        const normalized = this.normalizer.normalize(rawPayload);
        normalized.generated = {
            prisma: this.prismaGenerator.generateSchema(normalized),
            swagger: this.swaggerGenerator.generateDocs(normalized)
        };
        this.validator.validate(normalized);
        await this.registry.saveMetadata(projectId, normalized);
        normalized.id = projectId;
        return normalized;
    }
    async getProjectMetadata(projectId) {
        return this.registry.getMetadata(projectId);
    }
};
exports.MetadataService = MetadataService;
exports.MetadataService = MetadataService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [metadata_validator_1.MetadataValidator,
        metadata_normalizer_1.MetadataNormalizer,
        metadata_registry_1.MetadataRegistry,
        prisma_generator_1.PrismaGeneratorService,
        swagger_generator_1.SwaggerGeneratorService])
], MetadataService);
//# sourceMappingURL=metadata.service.js.map