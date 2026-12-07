import {
  Body,
  Controller,
  Post,
  Get,
  Patch,
  Param,
  ParseIntPipe,
  Delete,
} from '@nestjs/common';

import { TagDto } from '../../application/dto/tag.dto';
import { TagsService } from '../../application/services/tags.service';
import { TagResponseDto } from '../../application/dto/tag-response.dto';

@Controller('tags')
export class TagsController {
  constructor(
    private readonly tagsService: TagsService,
  ) {}

  @Post()
  async create(
    @Body() dto: TagDto,
  ): Promise<TagResponseDto> {
    return this.tagsService.create(dto);
  }

  @Get()
  async findAll(): Promise<TagResponseDto[]> {
    return this.tagsService.findAll();
  }

  @Get(':id')
  async findById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<TagResponseDto | null> {
    return this.tagsService.findById(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: TagDto,
  ): Promise<TagResponseDto> {
    return this.tagsService.update(id, dto);
  }

  @Delete(':id')
  async delete(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    return this.tagsService.delete(id);
  }
}