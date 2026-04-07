import { Module } from '@nestjs/common'
import { CurriculumsService } from './curriculums.service'
import { CurriculumsController } from './curriculums.controller'

@Module({
  providers: [CurriculumsService],
  controllers: [CurriculumsController],
})
export class CurriculumsModule {}
