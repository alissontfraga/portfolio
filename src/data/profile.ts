/**
 * Central place for everything that is NOT translated and/or belongs to you.
 * Replace the placeholder values below with your real information.
 */
export type ProjectId = 'expenses' | 'picpay' | 'unspoken'

export interface ProjectMeta {
  id: ProjectId
  tech: string[]
  repo: string
  demo?: string
}

export const profile = {
  // TODO: replace with your real details
  name: 'SEU NOME',
  initials: 'SN',
  email: 'seu@email.com',
  phone: '+55 00 00000-0000',
  whatsapp: 'https://wa.me/5500000000000',
  github: 'https://github.com/seu-usuario',
  linkedin: 'https://linkedin.com/in/seu-usuario',

  // Files live in /public. Drop your own files there and update the paths if needed.
  // photoUrl: put your photo in /public/photo.png and set this to '/photo.png'.
  // Leave it empty to show the initials avatar.
  resumeUrl: '/resume.pdf',
  photoUrl: '',

  projects: [
    {
      id: 'expenses',
      tech: ['C#/.NET 10', 'ASP.NET Core', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
      repo: '#',
      demo: '#',
    },
    {
      id: 'picpay',
      tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Flyway', 'Testes'],
      repo: '#',
    },
    {
      id: 'unspoken',
      tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Docker'],
      repo: '#',
      demo: '#',
    },
  ] satisfies ProjectMeta[],
}

export const socialLinks = [
  { label: 'GitHub', href: profile.github, icon: 'github' as const },
  { label: 'LinkedIn', href: profile.linkedin, icon: 'linkedin' as const },
  { label: 'E-mail', href: `mailto:${profile.email}`, icon: 'mail' as const },
]
