import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../prisma/prisma.service';
import { Tag } from '../../domain/entities/tag.entity';
import { TagRepository } from '../../domain/repositories/tag.repository';
import { TagMapper } from '../mappers/tag.mapper';
import { TagDto } from '../../application/dto/tag.dto';

@Injectable()
export class PrismaTagRepository implements TagRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(name: string): Promise<Tag> {
    const created = await this.prisma.tag.create({
      data: {
        name: name,
      },
    });

    return TagMapper.toDomain(created);
  }

  async findById(id: number): Promise<Tag | null> {
    const prismaTag = await this.prisma.tag.findUnique({
      where: { id },
    });

    return prismaTag ? TagMapper.toDomain(prismaTag) : null;
  }

  async findAll(): Promise<Tag[]> {
    const prismaTags = await this.prisma.tag.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });

    return prismaTags.map((prismaTag) => TagMapper.toDomain(prismaTag));
  }

  async update(id: number, dto: TagDto): Promise<Tag | null> {
    try {
      const prismaTag = await this.prisma.tag.update({
        where: { id },
        data: {
          name: dto.name,
        },
      });

      return TagMapper.toDomain(prismaTag);
    } catch (error) {
      return null;
    }
  }

  async delete(id: number): Promise<void> {
    await this.prisma.tag.delete({
      where: { id },
    });
  }
}
