import { motion } from 'framer-motion'
import { Briefcase, Users, Check } from 'lucide-react'
import { EXPERIENCES } from '../data/portfolio'

export function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#090909] py-20 sm:py-28 border-t border-[#1e1e1e]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E50914]">
            Career Path
          </p>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F5F5F5]">
            Internship &amp; Experience
          </h2>
          <span className="section-rule mt-4" />
        </motion.div>

        <div className="space-y-6">
          {EXPERIENCES.map((exp, idx) => {
            const Icon = exp.type === 'internship' ? Briefcase : Users
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.48,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative crimson-card crimson-card-hover p-6 sm:p-8 overflow-hidden"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#E50914]"
                />

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 inline-flex items-center justify-center w-10 h-10 shrink-0 crimson-icon-box">
                      <Icon className="w-4.5 h-4.5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#F5F5F5]">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#ff4d57]">
                        {exp.organization}
                      </p>
                      {exp.meta && (
                        <p className="mt-0.5 text-xs text-[#737373]">
                          {exp.meta}
                        </p>
                      )}
                    </div>
                  </div>

                  <span className="crimson-badge px-3.5 py-1 text-xs font-semibold tabular-nums w-fit shrink-0">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#A3A3A3]">
                  {exp.description}
                </p>

                <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5">
                  {exp.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed text-[#D4D4D4]"
                    >
                      <Check className="w-3.5 h-3.5 mt-1 shrink-0 text-[#E50914]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-[#242424] flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="dark-chip px-2.5 py-1 text-[11px]">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
