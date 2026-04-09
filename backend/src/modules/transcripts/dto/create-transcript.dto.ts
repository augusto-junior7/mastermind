import { TranscriptAttendance, TranscriptStatus } from '@prisma/client'

export class CreateTranscriptDto {
  semester: string
  grade: number
  attendance: TranscriptAttendance
  status: TranscriptStatus
  workload?: number
  enrollmentId: string
  subjectId?: string
  complementaryActivityId?: string
  notes?: string
}
