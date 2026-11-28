import { useLanguage } from '../../i18n/LanguageContext'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionTitle } from '../ui/SectionTitle'
import { AwardIcon, GraduationCapIcon, ArrowUpRightIcon } from '../icons'

export function Education() {
  const { t } = useLanguage()
  const { degree } = t.education

  return (
    <Section id="formacao">
      <SectionTitle eyebrow={t.education.eyebrow} title={t.education.title} subtitle={t.education.subtitle} />

      <div className="mt-12 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <Card className="h-full p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                <GraduationCapIcon className="h-6 w-6" />
              </span>
              <div>
                <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
                  {degree.status}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold">{degree.course}</h3>
                <p className="mt-1 text-sm text-muted">
                  {degree.school} · {degree.period}
                </p>
                <p className="mt-1 text-sm text-muted">{degree.expected}</p>
              </div>
            </div>

            <div className="mt-8 border-t border-line pt-6">
              <h4 className="font-display text-sm font-semibold">{t.education.disciplinesTitle}</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {t.education.disciplines.map((discipline) => (
                  <Badge key={discipline}>{discipline}</Badge>
                ))}
              </div>
            </div>
          </Card>
        </Reveal>

        <Reveal delay={120}>
          <Card className="h-full p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                <AwardIcon className="h-5 w-5" />
              </span>
              <h3 className="font-display text-sm font-semibold">{t.education.certificationsTitle}</h3>
            </div>

            <ul className="mt-5 space-y-3">
              {t.education.certifications.map((certification) => (
                <li key={certification.id}>
                  <a
                    href={certification.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start gap-3 rounded-xl border border-line bg-white/[0.02] p-3.5 transition-colors hover:border-accent/40"
                  >
                    {certification.image ? (
                      <img
                        src={certification.image}
                        alt=""
                        loading="lazy"
                        className="h-12 w-12 shrink-0 rounded-lg border border-line object-cover"
                      />
                    ) : (
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium leading-snug text-ink">{certification.name}</span>
                      <span className="mt-0.5 block text-xs text-muted">
                        {certification.issuer}
                        {certification.date ? ` · ${certification.date}` : ''}
                      </span>
                      {certification.description && (
                        <span className="mt-1 block text-xs leading-relaxed text-muted">
                          {certification.description}
                        </span>
                      )}
                    </span>
                    <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
