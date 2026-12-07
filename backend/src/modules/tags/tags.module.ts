import { Module } from '@nestjs/common';
import { PrismaModule } from '../../prisma/prisma.module';
import { TagsController } from './presentation/controllers/tags.controller';
import { TagsService } from './application/services/tags.service';
import { PrismaTagRepository } from './infrastructure/repositories/prisma-tag.repository';

@Module({
  imports: [PrismaModule],

  controllers: [TagsController],

  providers: [
    TagsService,

    {
      provide: 'TagRepository',
      useClass: PrismaTagRepository,
    },
  ],
})
export class TagsModule {}