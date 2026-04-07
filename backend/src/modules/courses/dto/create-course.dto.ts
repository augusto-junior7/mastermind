export class CreateCourseDto {
  readonly code!: string
  readonly name!: string
  readonly departmentId: string | null = null
}
