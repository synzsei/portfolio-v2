export type Detail =
  | 'resume'
  | 'expertise'
  | 'contact'
  | 'stack'
  | 'projects'
  | 'experience'
  | { project: string }
  | { skill: number }
export type Open = (detail: Detail) => void
