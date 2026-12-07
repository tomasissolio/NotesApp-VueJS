import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  IsArray,
  IsInt,
} from 'class-validator';

export class CreateNoteDto {
  @IsString()
  @IsNotEmpty({ message: 'Title cannot be empty.' })
  @MaxLength(100)
  title!: string;

  @IsOptional()
  @IsString()
  @MaxLength(600)
  body?: string;

  @IsOptional()
  @IsArray({ message: 'Tags must be an array of IDs.' })
  @IsInt({ each: true, message: 'Each tag ID must be an integer.' })
  tagIds: number[] = [];
}