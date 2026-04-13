// Defina esse tipo no topo do arquivo ou em um arquivo separado types/progress.type.ts
interface SubjectSummary {
  id: string
  code: string
  name: string
  workload: number
  semester: string // semestre em que cursou, ex: "2025/1"
  grade?: number // opcional pois atividades complementares não têm nota
}

interface CurriculumProgress {
  approvedSubjects: SubjectSummary[]
  failedSubjects: SubjectSummary[]
  pendingSubjects: SubjectSummary[] // disciplinas do currículo que ainda não cursou
  iaa: number
  completedHours: number
  totalHours: number
  completionPercentage: number
}

export type { CurriculumProgress, SubjectSummary }
