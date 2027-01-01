export interface Project {
  id: string
  title: string
  category: string
  summary: string
  problem: string
  solution: string
  contribution: string
  outcome: string
  stack: string[]
  repo?: string
  source?: string
  screenshots?: [string, string][]
  steps: [string, string][]
  note: string
}
export interface Position {
  company: string
  role: string
  contributions: string[]
  period?: string
}
export interface RecordItem {
  title: string
  detail: string
  url?: string
}
export interface Profile {
  name: string
  title: string
  focus: string
  institution: string
  degree: string
  batch: string
  cgpa: string
  location: string
  coordinates: string
  email: string
  linkedin: string
  linkedinHandle: string
  github: string
  githubHandle: string
  mission: string
}
