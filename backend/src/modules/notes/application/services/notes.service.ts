import {Inject, Injectable, BadRequestException, NotFoundException} from '@nestjs/common';
import { CreateNoteDto } from '../dto/create-note.dto';
import { NoteResponseDto } from '../dto/note-response.dto';
import { NoteRepository } from '../../domain/repositories/note.repository';
import { NoteMapper } from '../../infrastructure/mappers/note.mapper';
import { UpdateNoteDto } from '../dto/update-note.dto';

@Injectable()
export class NotesService {

  constructor(
    @Inject('NoteRepository')
    private readonly noteRepository: NoteRepository,
  ) { }

  async create(dto: CreateNoteDto): Promise<NoteResponseDto>{

    const title = dto.title.trim();

    if (!title) {
      throw new BadRequestException('Title cannot be empty.',);
    }

    const cleanedBody = dto.body?.trim();
    const bodyToSave = cleanedBody === '' ? null : (cleanedBody ?? null);
    
    const tagIdsToSave =
      dto.tagIds === undefined || dto.tagIds === null 
      ? [] : dto.tagIds;

    const createdNote =
      await this.noteRepository.create(dto.title, bodyToSave, tagIdsToSave);

    return NoteMapper.toResponseDto(createdNote);
  }

  async findAll(): Promise<NoteResponseDto[]> {
    const notes = await this.noteRepository.findAll();
    return notes.map(note => NoteMapper.toResponseDto(note));
  }

  async findById(id: number): Promise<NoteResponseDto | null> {
    const note = await this.noteRepository.findById(id);
    return note ? NoteMapper.toResponseDto(note) : null;
  }

  async filterByArchived(archived: boolean): Promise<NoteResponseDto[]> {
    const notes = await this.noteRepository.filterByArchived(archived);
    return notes.map(note => NoteMapper.toResponseDto(note));
  } 

  async update(id: number, dto: UpdateNoteDto): Promise<NoteResponseDto> {
    if (dto.title !== undefined) {
      dto.title = dto.title.trim();
      if (!dto.title) {
        throw new BadRequestException('Title cannot be empty.');
      }
    }

    if (dto.body !== undefined) {
      const cleanedBody = dto.body.trim();
      dto.body = cleanedBody === '' ? undefined : cleanedBody;
    }

    const updatedNote = await this.noteRepository.update(id, dto);

    if (!updatedNote) {
      throw new NotFoundException(`Note with ID ${id} not found.`);
    }

    return NoteMapper.toResponseDto(updatedNote);
  }

  async delete(id: number): Promise<void> {
    const note = await this.noteRepository.findById(id);
    if (!note) {
      throw new NotFoundException(`Note with ID ${id} not found.`);
    }
    await this.noteRepository.delete(id);
  }
}