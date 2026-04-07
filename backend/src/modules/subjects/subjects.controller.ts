import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common'
import { SubjectsService } from './subjects.service'
import { CreateSubjectDto } from './dto/create-subject.dto'

@Controller('subjects')
export class SubjectsController {
  constructor(private readonly subjectsService: SubjectsService) {}

  @Get()
  findAll() {
    return this.subjectsService.findAll()
  }

  @Get(':code')
  findByCode(@Param('code') code: string) {
    return this.subjectsService.findByCode(code)
  }

  @Get('curriculum/:curriculumId')
  findByCurriculum(@Param('curriculumId') curriculumId: string) {
    return this.subjectsService.findByCurriculum(curriculumId)
  }

  @Get(':code/prerequisites')
  getPrerequisites(@Param('code') code: string) {
    return this.subjectsService.getPrerequisites(code)
  }

  @Get(':code/dependents')
  getDependents(@Param('code') code: string) {
    return this.subjectsService.getDependents(code)
  }

  @Get(':code/impact')
  getImpact(@Param('code') code: string) {
    return this.subjectsService.getImpact(code)
  }

  @Post()
  create(@Body() createSubjectData: CreateSubjectDto) {
    return this.subjectsService.create(createSubjectData)
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSubjectData: CreateSubjectDto) {
    return this.subjectsService.update(id, updateSubjectData)
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.subjectsService.delete(id)
  }
}
