export class Tag {
  constructor(
    public id: number,
    public name: string,
    public createdAt: Date,
    public updatedAt: Date | null,
  ) {}
}