import { profile } from '../../data/profile'
import { useLanguage } from '../../i18n/LanguageContext'
import { SocialLinks } from '../ui/SocialLinks'
import { ArrowUpIcon } from '../icons'

export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-surface/30">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/15 text-sm font-bold text-accent ring-1 ring-accent/30">
            {profile.initials}
          </span>
          <div>
            <p className="font-display text-sm font-semibold">{profile.name}</p>
            <p className="text-xs text-muted">
              © {year} · {t.footer.rights}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <SocialLinks size="sm" />
          <span className="hidden h-6 w-px bg-line sm:block" aria-hidden />
          <p className="text-xs text-muted">{t.footer.builtWith}</p>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-white/[0.03] px-4 py-2 text-xs font-medium text-muted transition-colors hover:border-accent/50 hover:text-ink md:self-auto"
        >
          <ArrowUpIcon className="h-4 w-4" />
          {t.footer.backToTop}
        </a>
      </div>
    </footer>
  )
}
