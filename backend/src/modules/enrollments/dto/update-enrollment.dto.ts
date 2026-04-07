import { EnrollmentStatus } from '@prisma/client'

export class UpdateEnrollmentDto {
  readonly registrationNumber!: string
  readonly campus!: string
  readonly entrySemester!: string
  readonly status!: EnrollmentStatus
  readonly curriculumId!: string
}
