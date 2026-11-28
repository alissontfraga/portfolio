import { profile } from '../../data/profile'
import { useLanguage } from '../../i18n/LanguageContext'
import { cn } from '../../lib/cn'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionTitle } from '../ui/SectionTitle'
import { ArrowUpRightIcon, GitHubIcon } from '../icons'

export function Projects() {
  const { t } = useLanguage()

  return (
    <Section id="projetos">
      <SectionTitle eyebrow={t.projects.eyebrow} title={t.projects.title} subtitle={t.projects.subtitle} />

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {profile.projects.map((project, index) => {
          const copy = t.projects.items[project.id]
          if (!copy) return null

          return (
            <Reveal key={project.id} delay={index * 80} className="h-full">
              <Card hover className={cn('flex h-full flex-col', project.image ? 'overflow-hidden' : 'p-6')}>
                {project.image && (
                  <div className="aspect-video shrink-0 overflow-hidden border-b border-line bg-surface-2">
                    <img
                      src={project.image}
                      alt={copy.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div className={cn('flex flex-1 flex-col', project.image && 'p-6')}>
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-xs text-accent">0{index + 1}</span>
                    <span className="rounded-full border border-line px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted">
                      {copy.highlights[0]}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{copy.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{copy.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-5 border-t border-line pt-4 text-sm">
                    <a
                      href={project.repo}
                      className="inline-flex items-center gap-1.5 font-medium text-muted transition-colors hover:text-accent"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      {t.projects.codeLabel}
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        className="inline-flex items-center gap-1.5 font-medium text-muted transition-colors hover:text-accent"
                      >
                        {t.projects.demoLabel}
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
