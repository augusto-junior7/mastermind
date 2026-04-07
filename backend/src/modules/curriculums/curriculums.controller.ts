import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common'
import { CurriculumsService } from './curriculums.service'
import { CreateCurriculumDto } from './dto/create-curriculum.dto'

@Controller('curriculums')
export class CurriculumsController {
  constructor(private readonly curriculumsService: CurriculumsService) {}

  @Get()
  findAll() {
    return this.curriculumsService.findAll()
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.curriculumsService.findById(id)
  }

  @Get('course/:courseId')
  findByCourseCode(@Param('courseId') courseId: string) {
    return this.curriculumsService.findByCourseCode(courseId)
  }

  @Post()
  create(@Body() curriculum: CreateCurriculumDto) {
    return this.curriculumsService.create(curriculum)
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() curriculum: CreateCurriculumDto) {
    return this.curriculumsService.update(id, curriculum)
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.curriculumsService.delete(id)
  }
}
