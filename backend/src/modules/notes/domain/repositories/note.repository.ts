import { Note } from '../entities/note.entity';
import { UpdateNoteDto } from '../../application/dto/update-note.dto'; 

export abstract class NoteRepository {
  abstract create(title: string, body: string | null, tagIds: number[]): Promise<Note>;
  abstract findAll(): Promise<Note[]>;
  abstract findById(id: number): Promise<Note | null>;
  abstract filterByArchived(archived: boolean): Promise<Note[]>;
  abstract update(id: number, dto: UpdateNoteDto): Promise<Note | null>;
  abstract delete(id: number): Promise<void>;
}