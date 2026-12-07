import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../prisma/prisma.service';
import { Note } from '../../domain/entities/note.entity';
import { NoteRepository } from '../../domain/repositories/note.repository';
import { NoteMapper } from '../mappers/note.mapper';
import { UpdateNoteDto } from '../../application/dto/update-note.dto';

@Injectable()
export class PrismaNoteRepository
  implements NoteRepository
{
  constructor(
    private readonly prisma: PrismaService,
  ) {}

async create(title: string, body: string | null, tagIds: number[]): Promise<Note> {
  const created = await this.prisma.note.create({
    data: {
      title: title,
      body: body,
      tags: {
        connect: tagIds.map((id) => ({ id })),
      },
    },
    include: { tags: true,},
  });

  return NoteMapper.toDomain(created);
}

  async findAll(): Promise<Note[]> {
    const prismaNotes = await this.prisma.note.findMany({
      orderBy: {
        createdAt: 'desc'
      },
      include: { tags: true,},
    });

    return prismaNotes.map(prismaNote => NoteMapper.toDomain(prismaNote));
  }
  
  async findById(id: number): Promise<Note | null> {
    const prismaNote = await this.prisma.note.findUnique({
      where: { id },
      include: { tags: true,},
    });

    return prismaNote ? NoteMapper.toDomain(prismaNote) : null;
  }

  async filterByArchived(archived: boolean): Promise<Note[]> {
    const prismaNotes = await this.prisma.note.findMany({
      where: { archived },
      orderBy: {
        createdAt: 'desc'
      },
      include: { tags: true,},
    });

    return prismaNotes.map(prismaNote => NoteMapper.toDomain(prismaNote));
  }

  async update(id: number, dto: UpdateNoteDto): Promise<Note | null> {
    try {
      const prismaNote = await this.prisma.note.update({
        where: { id },
        data: {
          title: dto.title,
          body: dto.body,
          archived: dto.archived,
          ...(dto.tagIds !== undefined
            ? {
                tags: {
                  set: dto.tagIds.map((tagId) => ({ id: tagId })),
                },
              }
            : {}),
        },
        include: { tags: true,},
      });
      
      return NoteMapper.toDomain(prismaNote);
    } catch (error) {
      return null;
    }
  }

  async delete(id: number): Promise<void> {
    await this.prisma.note.delete({
      where: { id },
    });
  }
}