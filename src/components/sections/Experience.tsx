import { useLanguage } from '../../i18n/LanguageContext'
import { Card } from '../ui/Card'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionTitle } from '../ui/SectionTitle'
import { BriefcaseIcon } from '../icons'

export function Experience() {
  const { t } = useLanguage()

  return (
    <Section id="experiencia" className="border-y border-line/60 bg-surface/20">
      <SectionTitle eyebrow={t.experience.eyebrow} title={t.experience.title} subtitle={t.experience.subtitle} />

      <ol className="relative mt-12 space-y-6 before:absolute before:bottom-3 before:left-3 before:top-3 before:w-px before:bg-line before:content-['']">
        {t.experience.items.map((item, index) => (
          <li key={`${item.role}-${item.period}`} className="relative pl-10 sm:pl-12">
            <span className="absolute left-0 top-5 grid h-6 w-6 place-items-center rounded-full border border-accent/40 bg-bg text-accent">
              <span className="h-2 w-2 rounded-full bg-accent" />
            </span>

            <Reveal delay={index * 90}>
              <Card hover className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                      <BriefcaseIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold">{item.role}</h3>
                      <p className="mt-0.5 text-sm text-muted">{item.company}</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-muted">
                    {item.period}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted">{item.description}</p>

                <ul className="mt-4 space-y-2">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5 text-sm text-muted">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" aria-hidden />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
