import type { ComponentType } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionTitle } from '../ui/SectionTitle'
import { CodeIcon, DatabaseIcon, MonitorIcon, ServerIcon, WrenchIcon, type IconProps } from '../icons'

const GROUP_ICONS: ComponentType<IconProps>[] = [CodeIcon, ServerIcon, MonitorIcon, DatabaseIcon, WrenchIcon]

export function Skills() {
  const { t } = useLanguage()

  return (
    <Section id="habilidades" className="border-y border-line/60 bg-surface/20">
      <SectionTitle eyebrow={t.skills.eyebrow} title={t.skills.title} subtitle={t.skills.subtitle} />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.skills.groups.map((group, index) => {
          const Icon = GROUP_ICONS[index] ?? CodeIcon

          return (
            <Reveal key={group.title} delay={index * 60} className="h-full">
              <Card hover className="h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-sm font-semibold">{group.title}</h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              </Card>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
