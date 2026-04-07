import { EnrollmentStatus } from '@prisma/client'

export class CreateEnrollmentDto {
  readonly registrationNumber!: string
  readonly campus!: string
  readonly entrySemester!: string
  readonly status!: EnrollmentStatus
  readonly userId!: string
  readonly curriculumId!: string
}
