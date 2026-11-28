import type { ComponentType } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import { Card } from '../ui/Card'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionTitle } from '../ui/SectionTitle'
import {
  BoxesIcon,
  CheckCircleIcon,
  CloudIcon,
  ContainerIcon,
  CpuIcon,
  DatabaseIcon,
  FileTextIcon,
  GitBranchIcon,
  GlobeIcon,
  LayersIcon,
  ShieldIcon,
  TerminalIcon,
  type IconProps,
} from '../icons'

const CONCEPT_ICONS: ComponentType<IconProps>[] = [
  BoxesIcon,
  GlobeIcon,
  ShieldIcon,
  LayersIcon,
  DatabaseIcon,
  TerminalIcon,
  ContainerIcon,
  CloudIcon,
  CpuIcon,
  FileTextIcon,
  GitBranchIcon,
  CheckCircleIcon,
]

export function Concepts() {
  const { t } = useLanguage()

  return (
    <Section id="conceitos" className="border-y border-line/60 bg-surface/20">
      <SectionTitle eyebrow={t.concepts.eyebrow} title={t.concepts.title} subtitle={t.concepts.subtitle} />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.concepts.items.map((item, index) => {
          const Icon = CONCEPT_ICONS[index] ?? BoxesIcon

          return (
            <Reveal key={item.title} delay={(index % 3) * 60} className="h-full">
              <Card hover className="group h-full p-5">
                <div className="flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/10 text-accent ring-1 ring-accent/20 transition-colors group-hover:bg-accent group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[11px] text-muted/60">{String(index + 1).padStart(2, '0')}</span>
                </div>

                <h3 className="mt-4 font-display text-[15px] font-semibold leading-snug">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
              </Card>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
