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

import { CreateNoteDto } from '../../application/dto/create-note.dto';
import { NotesService } from '../../application/services/notes.service';
import { NoteResponseDto } from '../../application/dto/note-response.dto';
import { UpdateNoteDto } from '../../application/dto/update-note.dto';

@Controller('notes')
export class NotesController {
  constructor(
    private readonly notesService: NotesService,
  ) {}

  @Post()
  async create(
    @Body() dto: CreateNoteDto,
  ): Promise<NoteResponseDto> {
    return this.notesService.create(dto);
  }

  @Get()
  async findAll(): Promise<NoteResponseDto[]> {
    return this.notesService.findAll();
  }

  @Get(':id')
  async findById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<NoteResponseDto | null> {
    return this.notesService.findById(id);
  }
  
  @Get('archived/:archived')
  async filterByArchived(
    @Param('archived') archived: string,
  ): Promise<NoteResponseDto[]> {
    return this.notesService.filterByArchived(archived === 'true');
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateNoteDto,
  ): Promise<NoteResponseDto> {
    return this.notesService.update(id, dto);
  }

  @Delete(':id')
  async delete(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    return this.notesService.delete(id);
  }
}