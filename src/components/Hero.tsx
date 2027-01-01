import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Mail, MapPin } from 'lucide-react'
import { PROFILE, EDUCATION } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

function useTypingRole(roles: string[]) {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIdx]
    const speed = isDeleting ? 42 : 78

    if (!isDeleting && displayText === current) {
      const pause = window.setTimeout(() => setIsDeleting(true), 1700)
      return () => window.clearTimeout(pause)
    }

    if (isDeleting && displayText === '') {
      setIsDeleting(false)
      setRoleIdx((prev) => (prev + 1) % roles.length)
      return
    }

    const timer = window.setTimeout(() => {
      setDisplayText((prev) =>
        isDeleting
          ? current.slice(0, prev.length - 1)
          : current.slice(0, prev.length + 1),
      )
    }, speed)

    return () => window.clearTimeout(timer)
  }, [displayText, isDeleting, roleIdx, roles])

  return displayText
}

const FOCUS_PILLS = ['Data Analytics', 'Python', 'AI Automation', 'Power BI']

export function Hero() {
  const typedRole = useTypingRole(PROFILE.typingRoles)

  return (
    <section
      id="home"
      className="relative hero-split-bg min-h-[calc(100svh-4rem)] flex flex-col justify-center py-20 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left editorial column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Open to Opportunities dot pill */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-[#262626] bg-[#151515] px-3.5 py-1.5 mb-7"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-[11px] font-medium text-[#D4D4D4]">
                Open to Opportunities
              </span>
            </motion.div>

            {/* Signature left vertical accent rule beside heading */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="border-l-[3px] border-[#E50914] pl-5 sm:pl-6"
            >
              <h1 className="text-4xl sm:text-6xl lg:text-[4.1rem] font-extrabold tracking-[-0.035em] leading-[1.05] text-[#F5F5F5]">
                Hi, I&apos;m{' '}
                <span className="text-[#E50914]">Darshan</span>
                <span className="block">Panchal</span>
              </h1>
            </motion.div>

            {/* Typing role line */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex items-center gap-2 text-base sm:text-lg font-medium text-[#D4D4D4] min-h-[1.75rem]"
            >
              <span>{typedRole}</span>
              <span
                aria-hidden="true"
                className="inline-block w-[2px] h-5 bg-[#E50914] caret-blink"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-[#A3A3A3]"
            >
              {PROFILE.intro}
            </motion.p>

            {/* Subtle focus pills */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {FOCUS_PILLS.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-[#262626] bg-[#141414] px-3 py-1 text-[11px] font-medium text-[#A3A3A3]"
                >
                  {pill}
                </span>
              ))}
            </motion.div>

            {/* Buttons: 1 Solid Crimson Filled + 1 Outline */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a href="#projects" className="btn-crimson px-6 py-3 text-xs sm:text-sm">
                Explore My Projects
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="btn-crimson-outline px-6 py-3 text-xs sm:text-sm"
              >
                <Mail className="w-4 h-4 text-[#E50914]" />
                Get In Touch
              </a>
            </motion.div>

            {/* Social icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.36 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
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
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#262626] bg-[#141414] text-[#A3A3A3] hover:text-[#FFFFFF] hover:border-[#E50914] transition-colors"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
              <span className="h-4 w-px bg-[#262626] hidden sm:inline-block mx-1" />
              <span className="inline-flex items-center gap-1.5 text-xs text-[#737373]">
                <MapPin className="w-3.5 h-3.5 text-[#E50914]" />
                {PROFILE.location}
              </span>
            </motion.div>
          </div>

          {/* Right portrait frame */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] rounded-2xl border border-[#2a2a2a] bg-[#151515] p-2.5 shadow-[0_28px_70px_rgba(0,0,0,0.65)]">
              <div className="relative aspect-[4/4.85] w-full overflow-hidden rounded-xl bg-[#101010]">
                <img
                  src={PROFILE.portrait}
                  alt={`${PROFILE.name} portrait`}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-[#F5F5F5]">
                      {PROFILE.name}
                    </p>
                    <p className="text-[11px] text-[#A3A3A3]">
                      {EDUCATION.institution}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#E50914] px-2.5 py-0.5 text-[10px] font-bold text-white tabular-nums shrink-0">
                    {EDUCATION.cgpa} GPA
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom scroll cue */}
        <div className="mt-14 flex justify-center">
          <a
            href="#about"
            className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#737373] hover:text-[#E50914] transition-colors"
          >
            Scroll to explore ↓
          </a>
        </div>
      </div>
    </section>
  )
}
