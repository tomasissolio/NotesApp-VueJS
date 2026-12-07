import { Module } from '@nestjs/common';
import { PrismaModule } from '../../prisma/prisma.module';
import { NotesController } from './presentation/controllers/notes.controller';
import { NotesService } from './application/services/notes.service';
import { PrismaNoteRepository } from './infrastructure/repositories/prisma-note.repository';

@Module({
  imports: [PrismaModule],

  controllers: [NotesController],

  providers: [
    NotesService,

    {
      provide: 'NoteRepository',
      useClass: PrismaNoteRepository,
    },
  ],
})
export class NotesModule {}