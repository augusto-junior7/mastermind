export class CreateCurriculumDto {
  readonly code!: string
  readonly name!: string
  readonly courseId!: string
  readonly totalHours!: number
  readonly minSemesters!: number
  readonly maxSemesters!: number
  readonly minWeeklyHours!: number
  readonly maxWeeklyHours!: number
}
