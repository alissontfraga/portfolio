import profileData from './profile.json'

export type ProjectId = string

export interface ProjectMeta {
  id: ProjectId
  tech: string[]
  repo: string
  demo?: string
  image?: string
}

export interface Profile {
  name: string
  initials: string
  email: string
  phone: string
  whatsapp: string
  github: string
  linkedin: string
  resumeUrlPt: string
  resumeUrlEn: string
  photoUrl: string
  projects: ProjectMeta[]
}

export const profile = profileData as Profile

export const socialLinks = [
  { label: 'GitHub', href: profile.github, icon: 'github' as const },
  { label: 'LinkedIn', href: profile.linkedin, icon: 'linkedin' as const },
  { label: 'E-mail', href: `mailto:${profile.email}`, icon: 'mail' as const },
]
