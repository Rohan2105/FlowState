import { Controller, Post, Body } from '@nestjs/common';
import { AiService } from './ai.service';

@Controller('api')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('generate-schema')
  async generateSchema(@Body('prompt') prompt: string) {
    if (!prompt) {
      return { error: 'Prompt is required' };
    }
    const result = await this.aiService.generateAppSchema(prompt);
    return result.schema;
  }
}
