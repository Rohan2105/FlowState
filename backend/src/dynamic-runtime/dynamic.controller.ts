import { Controller, Get, Post, Put, Delete, Param, Body, Query } from '@nestjs/common';
import { DynamicService } from './dynamic.service';

@Controller('api/dynamic/:projectId/:model')
export class DynamicController {
  constructor(private readonly dynamicService: DynamicService) {}

  @Get()
  async findMany(@Param('projectId') projectId: string, @Param('model') model: string, @Query() query: any) {
    return this.dynamicService.findMany(projectId, model, query);
  }

  @Get(':id')
  async findOne(@Param('projectId') projectId: string, @Param('model') model: string, @Param('id') id: string) {
    return this.dynamicService.findUnique(projectId, model, id);
  }

  @Post()
  async create(@Param('projectId') projectId: string, @Param('model') model: string, @Body() body: any) {
    return this.dynamicService.create(projectId, model, body);
  }

  @Put(':id')
  async update(@Param('projectId') projectId: string, @Param('model') model: string, @Param('id') id: string, @Body() body: any) {
    return this.dynamicService.update(projectId, model, id, body);
  }

  @Delete(':id')
  async remove(@Param('projectId') projectId: string, @Param('model') model: string, @Param('id') id: string) {
    return this.dynamicService.remove(projectId, model, id);
  }
}
