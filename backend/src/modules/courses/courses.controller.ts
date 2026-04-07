import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common'
import { CoursesService } from './courses.service'
import { CreateCourseDto } from './dto/create-course.dto'
import { UpdateCourseDto } from './dto/update-course.dto'

@Controller('courses')
export class CoursesController {
  constructor(private readonly courseService: CoursesService) {}

  @Get()
  findAll() {
    return this.courseService.findAll()
  }

  @Get(':code')
  findByCode(@Param('code') code: string) {
    return this.courseService.findByCode(code)
  }

  @Post()
  create(@Body() course: CreateCourseDto) {
    return this.courseService.create(course)
  }

  @Patch(':code')
  update(@Param('code') code: string, @Body() course: UpdateCourseDto) {
    return this.courseService.update(code, course)
  }

  @Delete(':code')
  delete(@Param('code') code: string) {
    return this.courseService.delete(code)
  }
}
