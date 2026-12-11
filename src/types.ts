export interface Bilingual {
  en: string
  id: string
}

export interface ExperienceItem {
  id: string
  company: string
  role: Bilingual
  period: Bilingual
  location: string
  bullets: Bilingual[]
  current?: boolean
}

export interface ProjectItem {
  id: string
  title: string
  year: number
  tags: string[]
  summary: Bilingual
  bullets: Bilingual[]
  links: {
    github?: string
    demo?: string
    paper?: string
  }
  award?: string
}

export interface AwardItem {
  result: Bilingual
  event: string
  category?: Bilingual
  year: number
  image?: string
}

export interface SkillCategory {
  name: Bilingual
  skills: string[]
  color: string
}
