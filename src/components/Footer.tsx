import { Mail, ArrowUp } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
]

export function Footer() {
  return (
    <footer className="border-t border-[#242424] bg-[#090909] py-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#1f1f1f]">
          <div className="text-center md:text-left">
            <a
              href="#home"
              className="text-sm font-extrabold uppercase tracking-[0.06em]"
            >
              <span className="text-[#E50914]">Darshan</span>{' '}
              <span className="text-[#F5F5F5]">Panchal</span>
            </a>
            <p className="mt-1 text-xs text-[#737373]">
              Data Analytics · Python · AI Automation
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#A3A3A3]"
          >
            {FOOTER_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="hover:text-[#E50914] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {[
              { icon: GitHubIcon, href: PROFILE.githubUrl, label: 'GitHub', ext: true },
              { icon: LinkedInIcon, href: PROFILE.linkedinUrl, label: 'LinkedIn', ext: true },
              { icon: Mail, href: `mailto:${PROFILE.email}`, label: 'Email', ext: false },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.ext ? '_blank' : undefined}
                rel={s.ext ? 'noopener noreferrer' : undefined}
                aria-label={s.label}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#262626] bg-[#141414] text-[#A3A3A3] hover:text-[#F5F5F5] hover:border-[#E50914] transition-colors"
              >
                <s.icon className="w-4 h-4" />
              </a>
            ))}
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#262626] bg-[#141414] text-[#A3A3A3] hover:text-white hover:bg-[#E50914] hover:border-[#E50914] transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#737373]">
          <p>© 2026 {PROFILE.name}. All rights reserved.</p>
          <p>
            Designed &amp; Built by{' '}
            <span className="text-[#E50914] font-medium">{PROFILE.name}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
