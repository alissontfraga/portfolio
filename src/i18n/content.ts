import type { ProjectId } from '../data/profile'
import ptData from '../data/content.pt.json'
import enData from '../data/content.en.json'

export type Lang = 'pt' | 'en'

export interface NavContent {
  about: string
  experience: string
  projects: string
  skills: string
  education: string
  concepts: string
  contact: string
}

export interface Stat {
  value: string
  label: string
}

export interface Fact {
  label: string
  value: string
}

export interface ProjectCopy {
  title: string
  description: string
  highlights: string[]
}

export interface SkillGroup {
  title: string
  items: string[]
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  description: string
  bullets: string[]
}

export interface ConceptItem {
  title: string
  description: string
}

export interface Certification {
  id: string
  name: string
  issuer: string
  url: string
  date?: string
  description?: string
  image?: string
}

export interface Content {
  nav: NavContent
  hero: {
    role: string
    tagline: string
    downloadCv: string
    viewProjects: string
    photoAlt: string
    scroll: string
  }
  about: {
    eyebrow: string
    title: string
    paragraphs: string[]
    stats: Stat[]
    facts: Fact[]
  }
  experience: {
    eyebrow: string
    title: string
    subtitle: string
    items: ExperienceItem[]
  }
  projects: {
    eyebrow: string
    title: string
    subtitle: string
    codeLabel: string
    demoLabel: string
    moreRepos: string
    items: Record<ProjectId, ProjectCopy>
  }
  skills: {
    eyebrow: string
    title: string
    subtitle: string
    groups: SkillGroup[]
  }
  education: {
    eyebrow: string
    title: string
    subtitle: string
    degree: {
      school: string
      course: string
      period: string
      expected: string
      status: string
    }
    disciplinesTitle: string
    disciplines: string[]
    certificationsTitle: string
    certifications: Certification[]
  }
  concepts: {
    eyebrow: string
    title: string
    subtitle: string
    items: ConceptItem[]
  }
  contact: {
    eyebrow: string
    title: string
    subtitle: string
    emailCta: string
    copyEmail: string
    copied: string
  }
  footer: {
    builtWith: string
    rights: string
    backToTop: string
  }
}

const pt = ptData as Content
const en = enData as Content

export const content: Record<Lang, Content> = { pt, en }
