import { Injectable } from '@nestjs/common'
import { PrismaService } from 'src/prisma/prisma.service'
import { CreateTranscriptDto } from './dto/create-transcript.dto'
import { UpdateTranscriptDto } from './dto/update-transcript.dto'
/*import { TranscriptStatus } from '@prisma/client'*/

@Injectable()
export class TranscriptsService {
  constructor(private prisma: PrismaService) {}

  async findById(id: string) {
    return await this.prisma.transcript.findUnique({
      where: { id },
    })
  }

  async findByEnrollmentId(enrollmentId: string) {
    return await this.prisma.transcript.findMany({
      where: { enrollmentId },
    })
  }

  async findByEnrollmentIdAndSemester(enrollmentId: string, semester: string) {
    return await this.prisma.transcript.findMany({
      where: {
        enrollmentId,
        semester,
      },
    })
  }

  /*
  async getProgress(enrollmentId: string) {
    let progress = {
      approvedSubjects: [],
      failedSubjects: [],
      pendingSubjects: [],
      completedHours: 0,
      totalHours: 0,
      completionPercentage: 0,
    }

    const transcripts = await this.prisma.transcript.findMany({
      where: { enrollmentId },
      include: {
        subject: true,
      },
    })

    transcripts.forEach((transcript) => {
      const { status, subject } = transcript

      switch (status) {
        case TranscriptStatus.APPROVED:
          progress.approvedSubjects.push(subject)
          progress.completedHours += subject.workload
          break
        case TranscriptStatus.FAILED_GRADE:
          progress.failedSubjects.push(subject)
          break
        case TranscriptStatus.FAILED_ATTENDANCE:
          progress.failedSubjects.push(subject)
          break
        case TranscriptStatus.COMPLEMENTARY_ACTIVITY:
          progress.completedHours += subject.workload
          break
      }
    })

    // Calculate total hours and completion percentage
    progress.totalHours = await this.prisma.subject.sum({
      where: { enrollmentId },
      select: { workload: true },
    })

    if (progress.totalHours > 0) {
      progress.completionPercentage = Math.round(
        (progress.completedHours / progress.totalHours) * 100
      )
    }

    return progress
  }
  */

  async create(createTranscriptDto: CreateTranscriptDto) {
    const {
      semester,
      grade,
      attendance,
      enrollmentId,
      status,
      workload,
      subjectId,
      complementaryActivityId,
      notes,
    } = createTranscriptDto
    return await this.prisma.transcript.create({
      data: {
        semester,
        grade,
        attendance,
        enrollmentId,
        status,
        workload,
        subjectId,
        complementaryActivityId,
        notes,
      },
    })
  }

  async update(id: string, updateTranscriptDto: UpdateTranscriptDto) {
    const {
      semester,
      grade,
      attendance,
      enrollmentId,
      status,
      workload,
      subjectId,
      complementaryActivityId,
      notes,
    } = updateTranscriptDto
    return await this.prisma.transcript.update({
      where: { id },
      data: {
        semester,
        grade,
        attendance,
        enrollmentId,
        status,
        workload,
        subjectId,
        complementaryActivityId,
        notes,
      },
    })
  }

  async delete(id: string) {
    return await this.prisma.transcript.delete({
      where: { id },
    })
  }
}
