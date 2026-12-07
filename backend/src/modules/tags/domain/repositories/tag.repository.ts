import {Tag} from "../entities/tag.entity";
import {TagDto} from "../../application/dto/tag.dto";

export abstract class TagRepository {
  abstract create(name: string): Promise<Tag>;
  abstract findById(id: number): Promise<Tag | null>;
  abstract findAll(): Promise<Tag[]>;
  abstract update(id: number, tag: TagDto): Promise<Tag | null>;
  abstract delete(id: number): Promise<void>;
}