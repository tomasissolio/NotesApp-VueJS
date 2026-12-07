export class NoteResponseDto {
  id!: number;
  title!: string;
  body!: string | null;
  archived!: boolean;
  tagIds!: number[];
  createdAt!: Date;
  updatedAt!: Date | null;
}