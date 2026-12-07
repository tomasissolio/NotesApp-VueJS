import {
  IsNotEmpty,
  IsString,
  MaxLength,
} from 'class-validator';

export class TagDto {
  @IsString()
  @IsNotEmpty({ message: 'Name cannot be empty.' })
  @MaxLength(85)
  name!: string;
}