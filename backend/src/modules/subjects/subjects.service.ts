import { HttpException, Injectable } from '@nestjs/common'
import { SubjectType } from '@prisma/client'
import { PrismaService } from 'src/prisma/prisma.service'
import { CreateSubjectDto } from './dto/create-subject.dto'

@Injectable()
export class SubjectsService {
  constructor(private prisma: PrismaService) {}

  private async collectDependentIds(
    subjectId: string,
    visited: Set<string>,
  ): Promise<void> {
    const dependentItems = await this.prisma.prerequisiteItem.findMany({
      where: {
        requirementSubjectId: subjectId,
      },
      select: {
        groupId: true,
      },
    })

    if (dependentItems.length === 0) {
      return
    }

    const uniqueGroupIds = Array.from(
      new Set(dependentItems.map((item) => item.groupId)),
    )

    const prerequisiteGroups = await this.prisma.prerequisiteGroup.findMany({
      where: {
        id: {
          in: uniqueGroupIds,
        },
      },
      select: {
        targetSubjectId: true,
      },
    })

    const uniqueDependentIds = Array.from(
      new Set(prerequisiteGroups.map((group) => group.targetSubjectId)),
    )

    const mandatoryDependents = await this.prisma.subject.findMany({
      where: {
        id: {
          in: uniqueDependentIds,
        },
        curriculumSubjects: {
          some: {
            type: SubjectType.MANDATORY,
          },
        },
      },
      select: {
        id: true,
      },
    })

    for (const { id: dependentId } of mandatoryDependents) {
      if (visited.has(dependentId)) {
        continue
      }

      visited.add(dependentId)
      await this.collectDependentIds(dependentId, visited)
    }
  }

  async findAll() {
    const subjects = await this.prisma.subject.findMany()

    if (subjects.length === 0) {
      return []
    }

    return subjects
  }

  async findByCode(code: string) {
    const subject = await this.prisma.subject.findUnique({
      where: { code },
    })

    if (!subject) {
      throw new HttpException('Subject not found', 404)
    }

    return subject
  }

  async findByCurriculum(curriculumId: string) {
    const curriculum = await this.prisma.curriculum.findUnique({
      where: { id: curriculumId },
    })

    if (!curriculum) {
      throw new HttpException('Curriculum not found', 404)
    }

    const subjects = await this.prisma.subject.findMany({
      where: {
        curriculumSubjects: {
          some: {
            curriculumId,
          },
        },
      },
    })

    if (subjects.length === 0) {
      return []
    }

    return subjects
  }

  async findPrerequisites(code: string) {
    const subject = await this.prisma.subject.findUnique({
      where: { code },
      select: {
        id: true,
        code: true,
        name: true,
        _count: {
          select: {
            prerequisiteGroups: true,
          },
        },
      },
    })

    if (!subject) {
      throw new HttpException('Subject not found', 404)
    }

    if (subject._count.prerequisiteGroups === 0) {
      return []
    }

    const prerequisiteGroups = await this.prisma.prerequisiteGroup.findMany({
      where: {
        targetSubjectId: subject.id,
      },
    })

    const prerequisites = await this.prisma.prerequisiteItem.findMany({
      where: {
        groupId: {
          in: prerequisiteGroups.map((group) => group.id),
        },
      },
    })

    const subjects = await this.prisma.subject.findMany({
      where: {
        id: {
          in: prerequisites.map(
            (prerequisite) => prerequisite.requirementSubjectId,
          ),
        },
      },
    })

    return subjects
  }

  async findDependents(code: string) {
    const subject = await this.prisma.subject.findUnique({
      where: { code },
      select: {
        id: true,
        code: true,
        name: true,
        _count: {
          select: {
            prerequisiteItems: true,
          },
        },
      },
    })

    if (!subject) {
      throw new HttpException('Subject not found', 404)
    }

    if (subject._count.prerequisiteItems === 0) {
      return []
    }

    const dependents = await this.prisma.prerequisiteItem.findMany({
      where: {
        requirementSubjectId: subject.id,
      },
    })

    const prerequisiteGroups = await this.prisma.prerequisiteGroup.findMany({
      where: {
        id: {
          in: dependents.map((dependent) => dependent.groupId),
        },
      },
    })

    const subjects = await this.prisma.subject.findMany({
      where: {
        id: {
          in: prerequisiteGroups.map((group) => group.targetSubjectId),
        },
      },
    })

    return subjects
  }

  async findImpact(code: string) {
    const subject = await this.prisma.subject.findUnique({
      where: { code },
      select: { id: true },
    })

    if (!subject) {
      throw new HttpException('Subject not found', 404)
    }

    const visitedDependents = new Set<string>()
    await this.collectDependentIds(subject.id, visitedDependents)

    return visitedDependents.size
  }

  async create(createSubjectData: CreateSubjectDto) {
    const { code, name, workload, departmentId } = createSubjectData

    if (await this.prisma.subject.findUnique({ where: { code } })) {
      throw new HttpException('Subject with this code already exists', 400)
    }

    const subject = await this.prisma.subject.create({
      data: {
        code,
        name,
        workload,
        department: {
          connect: { id: departmentId },
        },
      },
    })

    return subject
  }

  async update(code: string, updateSubjectData: CreateSubjectDto) {
    const { name, workload } = updateSubjectData

    const subjectAlreadyExists = await this.prisma.subject.findUnique({
      where: { code },
    })

    if (!subjectAlreadyExists) {
      throw new HttpException('Subject not found', 404)
    }

    const subject = await this.prisma.subject.update({
      where: { code },
      data: {
        name,
        workload,
      },
    })

    return subject
  }

  async delete(code: string) {
    await this.prisma.subject.delete({
      where: { code },
    })
  }
}
