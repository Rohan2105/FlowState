"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetadataValidator = void 0;
const common_1 = require("@nestjs/common");
let MetadataValidator = class MetadataValidator {
    validate(metadata) {
        if (!metadata) {
            throw new common_1.BadRequestException('Metadata is null or undefined');
        }
        if (!metadata.frontend || !metadata.backend) {
            throw new common_1.BadRequestException('Metadata must contain frontend and backend sections');
        }
        return true;
    }
};
exports.MetadataValidator = MetadataValidator;
exports.MetadataValidator = MetadataValidator = __decorate([
    (0, common_1.Injectable)()
], MetadataValidator);
//# sourceMappingURL=metadata.validator.js.map