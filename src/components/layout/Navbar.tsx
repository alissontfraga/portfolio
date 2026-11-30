import { useEffect, useState } from 'react'
import { profile } from '../../data/profile'
import { content } from '../../i18n/content'
import { useLanguage } from '../../i18n/LanguageContext'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import { cn } from '../../lib/cn'
import { ButtonLink } from '../ui/Button'
import { StableLabel } from '../ui/StableLabel'
import { CloseIcon, DownloadIcon, MenuIcon } from '../icons'

const CV_LABELS = [content.pt.hero.downloadCv, content.en.hero.downloadCv]

const NAV = [
  { id: 'sobre', key: 'about' },
  { id: 'experiencia', key: 'experience' },
  { id: 'projetos', key: 'projects' },
  { id: 'habilidades', key: 'skills' },
  { id: 'formacao', key: 'education' },
  { id: 'conceitos', key: 'concepts' },
  { id: 'contato', key: 'contact' },
] as const

const SECTION_IDS = NAV.map((item) => item.id)

export function Navbar() {
  const { t, lang, setLang } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(SECTION_IDS)
  const resumeUrl = lang === 'en' ? profile.resumeUrlEn : profile.resumeUrlPt
  const resumeFilename = lang === 'en' ? 'AlissonFraga_CV_En.pdf' : 'AlissonFraga_CV.pdf'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open
          ? 'bg-bg/85 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl'
          : 'bg-transparent',
      )}
    >
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="group flex shrink-0 items-center gap-2.5" aria-label={profile.name}>
          <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-accent/15 ring-1 ring-accent/30 transition-colors group-hover:bg-pink-950">
            <img
              src="/brand-icon.png"
              alt=""
              className="h-9 w-9 scale-125 object-contain"
            />
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight sm:block">{profile.name}</span>
        </a>

        <div className="hidden items-center gap-1 xl:flex">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={cn(
                'rounded-full px-3.5 py-2 text-sm transition-colors',
                active === item.id ? 'bg-accent/10 text-accent' : 'text-muted hover:text-ink',
              )}
            >
              {t.nav[item.key]}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center rounded-full border border-line bg-white/3 p-0.5 text-[11px] font-semibold"
            role="group"
            aria-label="Language"
          >
            {(['pt', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={cn(
                  'rounded-full px-2.5 py-1 uppercase tracking-wide transition-colors',
                  lang === code ? 'bg-accent text-white' : 'text-muted hover:text-ink',
                )}
              >
                {code}
              </button>
            ))}
          </div>

          <ButtonLink
            href={resumeUrl}
            download={resumeFilename}
            className="hidden h-9 px-4 text-xs sm:inline-flex"
          >
            <DownloadIcon className="h-4 w-4" />
            <span className="hidden md:inline">
              <StableLabel variants={CV_LABELS}>{t.hero.downloadCv}</StableLabel>
            </span>
            <span className="md:hidden">CV</span>
          </ButtonLink>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white/3 text-muted transition-colors hover:text-ink xl:hidden"
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-bg/95 backdrop-blur-xl xl:hidden">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-1 px-5 py-4 sm:px-8">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={cn(
                  'rounded-lg px-3 py-2.5 text-sm transition-colors',
                  active === item.id ? 'bg-accent/10 text-accent' : 'text-muted hover:bg-white/4 hover:text-ink',
                )}
              >
                {t.nav[item.key]}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
