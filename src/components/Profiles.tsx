import { motion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

const PROFILE_LINKS = [
  {
    id: 'github',
    name: 'GitHub',
    subtitle: 'Code repositories & projects',
    href: PROFILE.githubUrl,
    icon: GitHubIcon,
    external: true,
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    subtitle: 'Professional network',
    href: PROFILE.linkedinUrl,
    icon: LinkedInIcon,
    external: true,
  },
  {
    id: 'email',
    name: 'Email',
    subtitle: 'Reach out directly',
    href: `mailto:${PROFILE.email}`,
    icon: Mail,
    external: false,
  },
]

export function Profiles() {
  return (
    <section
      id="profiles"
      className="bg-[#101010] py-20 sm:py-24 border-t border-[#1e1e1e]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E50914]">
            Connect
          </p>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F5F5F5]">
            Online Profiles
          </h2>
          <span className="section-rule mt-4" />
          <p className="mt-4 text-sm text-[#A3A3A3]">
            Connect with me across platforms and explore my work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROFILE_LINKS.map((item, idx) => (
            <motion.a
              key={item.id}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group crimson-card crimson-card-hover p-5 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="inline-flex items-center justify-center w-10 h-10 shrink-0 crimson-icon-box">
                  <item.icon className="w-4.5 h-4.5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[#F5F5F5]">
                    {item.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#A3A3A3] truncate">
                    {item.subtitle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 shrink-0 text-[#737373] group-hover:text-[#E50914] transition-colors" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
