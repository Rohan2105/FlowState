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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var AiService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiService = void 0;
const common_1 = require("@nestjs/common");
const cache_manager_1 = require("@nestjs/cache-manager");
const openai_1 = __importDefault(require("openai"));
const metadata_service_1 = require("../metadata/metadata.service");
let AiService = AiService_1 = class AiService {
    cacheManager;
    metadataService;
    openai = null;
    logger = new common_1.Logger(AiService_1.name);
    constructor(cacheManager, metadataService) {
        this.cacheManager = cacheManager;
        this.metadataService = metadataService;
        if (process.env.OPENAI_API_KEY) {
            this.openai = new openai_1.default({ apiKey: process.env.OPENAI_API_KEY });
        }
        else {
            this.logger.warn('OPENAI_API_KEY is not set. AI generation will use a fallback mock.');
        }
    }
    async generateAppSchema(prompt) {
        const cacheKey = `ai-prompt:${Buffer.from(prompt).toString('base64')}`;
        const cached = await this.cacheManager.get(cacheKey);
        if (cached) {
            this.logger.log('Returning AI response from cache');
            return cached;
        }
        const systemPrompt = `You are an expert AI software architect. 
You convert a user's app idea into a strict JSON configuration representing the desired application.
The JSON must define:
1. "appName": The name of the application.
2. "backend": { "models": [ { "name": string, "fields": [{ "name": string, "type": string, "isRequired": boolean, "isUnique": boolean }] } ] }
3. "frontend": { "components": [ { "type": string, "props": object, "id": string } ] }
4. "workflows": [ { "trigger": string, "actions": string[] } ]

Return ONLY valid JSON using this exact structure.`;
        let rawPayload;
        if (!this.openai) {
            this.logger.log(`Using mock generation for: ${prompt}`);
            rawPayload = this.getMockSchema();
        }
        else {
            try {
                const response = await this.openai.chat.completions.create({
                    model: 'gpt-4o-mini',
                    messages: [
                        { role: 'system', content: systemPrompt },
                        { role: 'user', content: prompt },
                    ],
                    response_format: { type: 'json_object' },
                });
                const content = response.choices[0].message.content;
                rawPayload = JSON.parse(content || '{}');
            }
            catch (error) {
                this.logger.error('Failed to generate schema via OpenAI', error);
                throw new common_1.HttpException('AI Generation Failed', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
        const projectId = `proj_${Date.now().toString(36)}`;
        const metadata = await this.metadataService.processAndStore(projectId, rawPayload);
        await this.cacheManager.set(cacheKey, metadata, 3600000);
        return metadata;
    }
    getMockSchema() {
        return {
            appName: "GeneratedApp",
            backend: {
                models: [
                    {
                        name: "InventoryItem",
                        fields: [
                            { name: "name", type: "string", isRequired: true, isUnique: false },
                            { name: "quantity", type: "int", isRequired: true, isUnique: false },
                            { name: "sku", type: "string", isRequired: true, isUnique: true }
                        ]
                    }
                ]
            },
            frontend: {
                components: [
                    { type: "table", props: { source: "InventoryItem", columns: ["name", "quantity", "sku"] }, id: "inventory-table" }
                ]
            },
            workflows: []
        };
    }
};
exports.AiService = AiService;
exports.AiService = AiService = AiService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, metadata_service_1.MetadataService])
], AiService);
//# sourceMappingURL=ai.service.js.map