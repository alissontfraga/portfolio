import { useLanguage } from '../../i18n/LanguageContext'
import { Card } from '../ui/Card'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionTitle } from '../ui/SectionTitle'
import { SparklesIcon } from '../icons'

export function About() {
  const { t } = useLanguage()

  return (
    <Section id="sobre">
      <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div>
          <SectionTitle eyebrow={t.about.eyebrow} title={t.about.title} />

          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {t.about.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-line bg-white/[0.02] px-4 py-4 transition-colors hover:border-accent/40"
              >
                <p className="font-display text-2xl font-semibold text-accent">{stat.value}</p>
                <p className="mt-1 text-[11px] leading-snug text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <Reveal delay={120}>
          <Card className="p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                <SparklesIcon className="h-5 w-5" />
              </span>
              <p className="font-display text-sm font-semibold">{t.about.eyebrow}</p>
            </div>

            <dl className="mt-6 space-y-4">
              {t.about.facts.map((fact) => (
                <div key={fact.label} className="border-b border-line pb-4 last:border-0 last:pb-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{fact.label}</dt>
                  <dd className="mt-1 text-sm text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
