import { Tag } from "../../../tags/domain/entities/tag.entity";

export class Note {
  constructor(
    public id: number,
    public title: string,
    public body: string | null,
    public archived: boolean,
    public tags: Tag[],
    
    public createdAt: Date,
    public updatedAt: Date | null,
  ) {}
}