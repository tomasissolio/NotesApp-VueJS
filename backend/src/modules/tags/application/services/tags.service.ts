import {Inject, Injectable, BadRequestException, NotFoundException} from '@nestjs/common';
import { TagDto } from '../dto/tag.dto';
import { TagResponseDto } from '../dto/tag-response.dto';
import { TagRepository } from '../../domain/repositories/tag.repository';
import { TagMapper } from '../../infrastructure/mappers/tag.mapper';

@Injectable()
export class TagsService {

  constructor(
    @Inject('TagRepository')
    private readonly tagRepository: TagRepository,
  ) { }

  async create(dto: TagDto): Promise<TagResponseDto>{

    const name = dto.name.trim();

    if (!name) {
      throw new BadRequestException('Name cannot be empty.',);
    }
    
    const createdTag =
      await this.tagRepository.create(dto.name);

    return TagMapper.toResponseDto(createdTag);
  }

    async findAll(): Promise<TagResponseDto[]> {
    const tags = await this.tagRepository.findAll();
    return tags.map(tag => TagMapper.toResponseDto(tag));
  }

    async findById(id: number): Promise<TagResponseDto | null> {
    const tag = await this.tagRepository.findById(id);
    return tag ? TagMapper.toResponseDto(tag) : null;
  }

    async update(id: number, dto: TagDto): Promise<TagResponseDto> {
    if (dto.name !== undefined) {
      dto.name = dto.name.trim();
      if (!dto.name) {
        throw new BadRequestException('Name cannot be empty.');
      }
    }

    const updatedTag = await this.tagRepository.update(id, dto);

    if (!updatedTag) {
      throw new NotFoundException(`Tag with ID ${id} not found.`);
    }

    return TagMapper.toResponseDto(updatedTag);
  }

  async delete(id: number): Promise<void> {
    const tag = await this.tagRepository.findById(id);
    if (!tag) {
      throw new NotFoundException(`Tag with ID ${id} not found.`);
    }
    await this.tagRepository.delete(id);
  }

}