import { Body, Controller, Delete, Get, Patch, Post } from '@nestjs/common'
import { EnrollmentsService } from './enrollments.service'
import { CreateEnrollmentDto } from './dto/create-enrollment.dto'

@Controller('enrollments')
export class EnrollmentsController {
  constructor(private readonly enrollmentsService: EnrollmentsService) {}

  @Get()
  findAll() {
    return this.enrollmentsService.findAll()
  }

  @Get(':id')
  findOne(id: string) {
    return this.enrollmentsService.findOne(id)
  }

  @Get('registration/:registrationNumber')
  findByRegistrationNumber(registrationNumber: string) {
    return this.enrollmentsService.findByRegistrationNumber(registrationNumber)
  }

  @Get('user/:userId')
  findByUserId(userId: string) {
    return this.enrollmentsService.findByUserId(userId)
  }

  @Post()
  create(@Body() createEnrollmentDto: CreateEnrollmentDto) {
    return this.enrollmentsService.create(createEnrollmentDto)
  }

  @Patch(':id')
  update(id: string, @Body() updateEnrollmentDto: CreateEnrollmentDto) {
    return this.enrollmentsService.update(id, updateEnrollmentDto)
  }

  @Delete(':id')
  delete(id: string) {
    return this.enrollmentsService.delete(id)
  }
}
