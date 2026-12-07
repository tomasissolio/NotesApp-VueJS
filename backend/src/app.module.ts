import { Module } from '@nestjs/common';
import { NotesModule } from './modules/notes/notes.module';
import { TagsModule } from './modules/tags/tags.module';

@Module({
  imports: [
    NotesModule,
    TagsModule,
  ],
})
export class AppModule {}