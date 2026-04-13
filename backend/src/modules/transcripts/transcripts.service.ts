import { Injectable } from '@nestjs/common'
import { PrismaService } from 'src/prisma/prisma.service'
import { CreateTranscriptDto } from './dto/create-transcript.dto'
import { UpdateTranscriptDto } from './dto/update-transcript.dto'
import {
  CurriculumProgress,
  SubjectSummary,
} from './entities/transcript.entities'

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

  async getProgress(enrollmentId: string) {
    const progress: CurriculumProgress = {
      approvedSubjects: [],
      failedSubjects: [],
      pendingSubjects: [],
      iaa: 0,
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

    // Status que indicam disciplina cumprida para fins curriculares
    const COMPLETED_STATUSES = new Set([
      'APPROVED',
      'REVALIDATED',
      'EXEMPTED',
      'ACCREDITED',
    ])

    // Status que indicam reprovação
    const FAILED_STATUSES = new Set(['FAILED_GRADE', 'FAILED_ATTENDANCE'])

    // 3. Separa aprovados e reprovados a partir do histórico
    for (const transcript of transcripts) {
      if (!transcript.subject) continue
      if (transcript.status === 'COMPLEMENTARY_ACTIVITY') continue
      if (transcript.status === 'SUSPENDED') continue
      if (transcript.status === 'INCOMPLETE') continue

      const subjectSummary: SubjectSummary = {
        id: transcript.subject.id,
        code: transcript.subject.code,
        name: transcript.subject.name,
        workload: transcript.workload ?? transcript.subject.workload,
        semester: transcript.semester,
        grade: transcript.grade ?? undefined,
      }

      if (COMPLETED_STATUSES.has(transcript.status)) {
        progress.approvedSubjects.push(subjectSummary)
        progress.completedHours += subjectSummary.workload
      } else if (FAILED_STATUSES.has(transcript.status)) {
        progress.failedSubjects.push(subjectSummary)
      }
    }

    // 5. Calcula IAA — só APPROVED com nota entra na média
    const approvedWithGrade = transcripts.filter(
      (t) => t.status === 'APPROVED' && t.grade !== null && t.subject !== null,
    )

    if (approvedWithGrade.length > 0) {
      const totalWeightedGrades = approvedWithGrade.reduce(
        (acc, transcript) => {
          const workload = transcript.workload ?? transcript.subject!.workload
          return acc + transcript.grade! * workload
        },
        0,
      )

      const totalWorkload = approvedWithGrade.reduce((acc, transcript) => {
        return acc + (transcript.workload ?? transcript.subject!.workload)
      }, 0)

      if (totalWorkload > 0) {
        progress.iaa = Number((totalWeightedGrades / totalWorkload).toFixed(2))
      }
    }

    // Calculate total hours and completion percentage
    const enrollment = await this.prisma.enrollment.findUnique({
      where: { id: enrollmentId },
      select: {
        curriculum: {
          select: { totalHours: true },
        },
      },
    })
    progress.totalHours = enrollment?.curriculum.totalHours ?? 0

    if (progress.totalHours > 0) {
      progress.completionPercentage = Math.round(
        (progress.completedHours / progress.totalHours) * 100,
      )
    }

    return progress
  }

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
