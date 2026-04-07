import { Injectable } from '@nestjs/common'
import { PrismaService } from 'src/prisma/prisma.service'
import { CreateEnrollmentDto } from './dto/create-enrollment.dto'

@Injectable()
export class EnrollmentsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.enrollment.findMany()
  }

  async findOne(id: string) {
    return this.prisma.enrollment.findUnique({
      where: { id },
    })
  }

  async findByRegistrationNumber(registrationNumber: string) {
    return this.prisma.enrollment.findUnique({
      where: { registrationNumber },
    })
  }

  async findByUserId(userId: string) {
    return this.prisma.enrollment.findMany({
      where: { userId },
    })
  }

  async create(createEnrollmentDto: CreateEnrollmentDto) {
    return this.prisma.enrollment.create({
      data: createEnrollmentDto,
    })
  }

  async update(id: string, updateEnrollmentDto: CreateEnrollmentDto) {
    return this.prisma.enrollment.update({
      where: { id },
      data: updateEnrollmentDto,
    })
  }

  async delete(id: string) {
    return this.prisma.enrollment.delete({
      where: { id },
    })
  }
}
