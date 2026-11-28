import { useEffect, useRef, useState } from 'react'
import { profile } from '../../data/profile'
import { useLanguage } from '../../i18n/LanguageContext'
import { Button, ButtonLink } from '../ui/Button'
import { Card } from '../ui/Card'
import { Section } from '../ui/Section'
import { SectionTitle } from '../ui/SectionTitle'
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from '../icons'

const CONTACTS = [
  { label: 'E-mail', value: profile.email, href: `mailto:${profile.email}`, icon: MailIcon },
  { label: 'WhatsApp', value: profile.phone, href: profile.whatsapp, icon: PhoneIcon },
  {
    label: 'GitHub',
    value: profile.github.replace(/^https?:\/\//, ''),
    href: profile.github,
    icon: GitHubIcon,
  },
  {
    label: 'LinkedIn',
    value: profile.linkedin.replace(/^https?:\/\//, ''),
    href: profile.linkedin,
    icon: LinkedInIcon,
  },
]

export function Contact() {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard not available */
    }
  }

  return (
    <Section id="contato">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionTitle eyebrow={t.contact.eyebrow} title={t.contact.title} subtitle={t.contact.subtitle} />

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <ButtonLink href={`mailto:${profile.email}`} size="lg">
              <MailIcon className="h-4 w-4" />
              {t.contact.emailCta}
            </ButtonLink>
            <Button variant="outline" size="lg" onClick={copyEmail} aria-live="polite">
              {copied ? <CheckIcon className="h-4 w-4 text-emerald-400" /> : <CopyIcon className="h-4 w-4" />}
              {copied ? t.contact.copied : t.contact.copyEmail}
            </Button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {CONTACTS.map((contact) => {
            const Icon = contact.icon
            const external = !contact.href.startsWith('mailto:')

            return (
              <a
                key={contact.label}
                href={contact.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                className="group"
              >
                <Card hover className="flex h-full items-start gap-3 p-5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                      {contact.label}
                    </span>
                    <span className="mt-1 block truncate text-sm font-medium text-ink">{contact.value}</span>
                  </span>
                  <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:text-accent" />
                </Card>
              </a>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
