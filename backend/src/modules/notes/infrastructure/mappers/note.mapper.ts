import { NoteResponseDto } from '../../application/dto/note-response.dto';
import { Note } from '../../domain/entities/note.entity';
import { TagMapper } from '../../../tags/infrastructure/mappers/tag.mapper';

export class NoteMapper {
  static toDomain(prismaNote: any): Note {
    return new Note(
      prismaNote.id,
      prismaNote.title,
      prismaNote.body,
      prismaNote.archived,
      (prismaNote.tags ?? []).map((tag: any) => TagMapper.toDomain(tag)),
      prismaNote.createdAt,
      prismaNote.updatedAt,
    );
  }

  static toResponseDto(
    note: Note,
  ): NoteResponseDto {
    return {
      id: note.id!,
      title: note.title,
      body: note.body,
      archived: note.archived,
      tagIds: note.tags.map(tag => tag.id),
      createdAt: note.createdAt,
      updatedAt: note.updatedAt,
    };
  }
}