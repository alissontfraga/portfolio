import { useState } from 'react'
import { profile } from '../../data/profile'
import { content } from '../../i18n/content'
import { useLanguage } from '../../i18n/LanguageContext'
import { ButtonLink } from '../ui/Button'
import { SocialLinks } from '../ui/SocialLinks'
import { StableLabel } from '../ui/StableLabel'
import { ArrowRightIcon, DownloadIcon } from '../icons'

const CV_LABELS = [content.pt.hero.downloadCv, content.en.hero.downloadCv]

export function Hero() {
  const { t, lang } = useLanguage()
  const [photoFailed, setPhotoFailed] = useState(false)
  const resumeUrl = lang === 'en' ? profile.resumeUrlEn : profile.resumeUrlPt
  const resumeFilename = lang === 'en' ? 'AlissonFraga_CV_En.pdf' : 'AlissonFraga_CV.pdf'

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-28 sm:pt-32 lg:pb-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-70" />
        <div className="absolute left-1/2 top-[-18rem] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[130px]" />
        <div className="absolute right-[-6rem] top-1/3 h-72 w-72 rounded-full bg-accent/10 blur-[110px]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        <div className="md:text-center lg:text-left">
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="text-ink">
              {profile.name}
            </span>
          </h1>
          <p className="mt-3 font-display text-lg font-medium text-accent sm:text-xl">{t.hero.role}</p>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base lg:mx-0">{t.hero.tagline}</p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <ButtonLink href={resumeUrl} download={resumeFilename} size="lg">
              <DownloadIcon className="h-4 w-4" />
              <StableLabel variants={CV_LABELS}>{t.hero.downloadCv}</StableLabel>
            </ButtonLink>
            <ButtonLink href="#projetos" variant="outline" size="lg">
              {t.hero.viewProjects}
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
          </div>

          <div className="mt-9 flex items-center justify-center gap-4 lg:justify-start">
            <SocialLinks />
            <span className="h-px w-10 bg-line" aria-hidden />
            <span className="text-xs text-muted">{t.hero.scroll}</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[22rem]">
          <div
            aria-hidden
            className="absolute -inset-8 rounded-full bg-linear-to-br from-accent/25 via-transparent to-accent/10 blur-3xl"
          />

          <div className="relative rounded-full bg-linear-to-br from-accent/80 via-line to-accent p-1.5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9),14px_20px_50px_-12px_rgba(241,41,74,0.9),24px_30px_90px_-30px_rgba(241,41,74,0.5)]">
            <div className="relative aspect-square overflow-hidden rounded-full border border-line bg-surface">
              {!photoFailed && profile.photoUrl ? (
                <img
                  src={profile.photoUrl}
                  alt={t.hero.photoAlt}
                  onError={() => setPhotoFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(241,41,74,0.28),transparent_62%)]">
                  <span className="font-display text-7xl font-bold tracking-tight text-white/90">
                    {profile.initials}
                  </span>
                </div>
              )}
              <div aria-hidden className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
