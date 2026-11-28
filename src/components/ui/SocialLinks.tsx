import { cn } from '../../lib/cn'
import { socialLinks } from '../../data/profile'
import { GitHubIcon, LinkedInIcon, MailIcon } from '../icons'

const icons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  mail: MailIcon,
}

interface SocialLinksProps {
  className?: string
  size?: 'sm' | 'md'
}

export function SocialLinks({ className, size = 'md' }: SocialLinksProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      {socialLinks.map((link) => {
        const Icon = icons[link.icon]
        return (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('mailto:') ? undefined : '_blank'}
            rel={link.href.startsWith('mailto:') ? undefined : 'noreferrer'}
            aria-label={link.label}
            className={cn(
              'grid place-items-center rounded-full border border-line bg-white/[0.03] text-muted transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent',
              size === 'md' ? 'h-10 w-10' : 'h-9 w-9',
            )}
          >
            <Icon className={size === 'md' ? 'h-5 w-5' : 'h-4 w-4'} />
          </a>
        )
      })}
    </div>
  )
}
