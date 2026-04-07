import { HttpException, Injectable } from '@nestjs/common'
import { PrismaService } from 'src/prisma/prisma.service'
import { CreateCurriculumDto } from './dto/create-curriculum.dto'
import { UpdateCurriculumDto } from './dto/update-curriculum.dto'

@Injectable()
export class CurriculumsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const curriculums = await this.prisma.curriculum.findMany()

    return curriculums
  }

  async findById(id: string) {
    const curriculum = await this.prisma.curriculum.findUnique({
      where: { id },
    })

    if (!curriculum) {
      throw new HttpException('Curriculum not found', 404)
    }

    return curriculum
  }

  async findByCourseCode(courseId: string) {
    const course = await this.prisma.course.findUnique({
      where: { code: courseId },
    })

    if (!course) {
      throw new HttpException('Course not found', 404)
    }

    const curriculums = await this.prisma.curriculum.findMany({
      where: {
        courseId: courseId,
      },
    })

    if (!curriculums) {
      throw new HttpException(
        'Curriculum not found for the given course code',
        404,
      )
    }

    return curriculums
  }

  async create(createCurriculumDto: CreateCurriculumDto) {
    const curriculum = await this.prisma.curriculum.create({
      data: {
        ...createCurriculumDto,
      },
    })

    return curriculum
  }

  async update(id: string, updateCurriculumDto: UpdateCurriculumDto) {
    const curriculum = await this.prisma.curriculum.update({
      where: { id },
      data: {
        ...updateCurriculumDto,
      },
    })

    return curriculum
  }

  async delete(id: string) {
    await this.prisma.curriculum.delete({
      where: { id },
    })

    return { message: 'Curriculum deleted successfully' }
  }
}
