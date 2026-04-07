import { HttpException, Injectable } from '@nestjs/common'
import { PrismaService } from 'src/prisma/prisma.service'
import { CreateCourseDto } from './dto/create-course.dto'
import { UpdateCourseDto } from './dto/update-course.dto'

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const courses = await this.prisma.course.findMany()

    return courses
  }

  async findByCode(code: string) {
    const course = await this.prisma.course.findUnique({
      where: { code },
    })

    if (!course) {
      throw new HttpException('Course not found', 404)
    }

    return course
  }

  async create(createCourseDto: CreateCourseDto) {
    const existingCourse = await this.prisma.course.findUnique({
      where: { code: createCourseDto.code },
    })

    if (existingCourse) {
      throw new HttpException('Course with this code already exists', 400)
    }

    const course = await this.prisma.course.create({
      data: {
        ...createCourseDto,
      },
    })

    return course
  }

  async update(code: string, updateCourseDto: UpdateCourseDto) {
    const existingCourse = await this.prisma.course.findUnique({
      where: { code },
    })

    if (!existingCourse) {
      throw new HttpException('Course not found', 404)
    }

    const courseWithSameCode = await this.prisma.course.findUnique({
      where: { code: updateCourseDto.code || '' },
    })

    if (courseWithSameCode && courseWithSameCode.code !== existingCourse.code) {
      throw new HttpException('Course with this code already exists', 400)
    }

    const course = await this.prisma.course.update({
      where: { code },
      data: {
        ...updateCourseDto,
        ...(updateCourseDto.departmentId !== undefined && {
          departmentId: updateCourseDto.departmentId || null,
        }),
      },
    })

    return course
  }

  async delete(code: string) {
    const existingCourse = await this.prisma.course.findUnique({
      where: { code },
    })

    if (!existingCourse) {
      throw new HttpException('Course not found', 404)
    }

    await this.prisma.course.delete({
      where: { code },
    })
    return { message: 'Course deleted successfully' }
  }
}
