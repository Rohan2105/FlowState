import { Injectable, BadRequestException } from '@nestjs/common';
import { AppMetadata } from './metadata.types';

@Injectable()
export class MetadataValidator {
  validate(metadata: AppMetadata): boolean {
    if (!metadata) {
      throw new BadRequestException('Metadata is null or undefined');
    }

    if (!metadata.frontend || !metadata.backend) {
      throw new BadRequestException('Metadata must contain frontend and backend sections');
    }

    // Additional strict validations could go here
    return true;
  }
}
