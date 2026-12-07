import { TagResponseDto } from '../../application/dto/tag-response.dto';
import { Tag } from '../../domain/entities/tag.entity';

export class TagMapper {
  static toDomain(prismaTag: any): Tag {
    return new Tag(
      prismaTag.id,
      prismaTag.name,
      prismaTag.createdAt,
      prismaTag.updatedAt,
    );
  }

  static toResponseDto(
    tag: Tag,
  ): TagResponseDto {
    return {
      id: tag.id!,
      name: tag.name,
      createdAt: tag.createdAt,
      updatedAt: tag.updatedAt,
    };
  }
}