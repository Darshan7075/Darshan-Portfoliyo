import { motion } from 'framer-motion'
import {
  BrainCircuit,
  Briefcase,
  HeartPulse,
  Award,
  Users,
  Check,
  Trophy,
} from 'lucide-react'
import { ACHIEVEMENTS, HACKATHONS, type AchievementItem } from '../data/portfolio'

const ICON_MAP: Record<AchievementItem['icon'], typeof BrainCircuit> = {
  brain: BrainCircuit,
  briefcase: Briefcase,
  heart: HeartPulse,
  award: Award,
  users: Users,
}

export function HackathonsAndAchievements() {
  return (
    <>
      <section className="bg-[#090909] py-20 sm:py-24 border-t border-[#1e1e1e]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E50914]">
              Recognition
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F5F5F5]">
              Achievements
            </h2>
            <span className="section-rule mt-4" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ACHIEVEMENTS.map((ach, idx) => {
              const Icon = ICON_MAP[ach.icon]
              return (
                <motion.div
                  key={ach.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group crimson-card crimson-card-hover p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="inline-flex items-center justify-center w-10 h-10 crimson-icon-box">
                        <Icon className="w-4.5 h-4.5" />
                      </span>
                      <span className="crimson-badge px-2.5 py-0.5 text-[10px] font-semibold tracking-wider">
                        {ach.badge}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#F5F5F5] leading-snug">
                      {ach.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#A3A3A3]">
                      {ach.subtitle}
                    </p>
                  </div>
                  <p className="mt-5 pt-3.5 border-t border-[#242424] text-[10px] font-medium uppercase tracking-wider text-[#737373]">
                    {ach.footerMeta}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section
        id="hackathons"
        className="bg-[#101010] py-20 sm:py-28 border-t border-[#1e1e1e]"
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
              Achievements &amp; Leadership
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F5F5F5]">
              Hackathons &amp; Team Leadership
            </h2>
            <span className="section-rule mt-4" />
            <p className="mt-4 text-sm text-[#A3A3A3]">
              Competing, prototyping, and shipping solutions against the clock.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {HACKATHONS.map((hack, idx) => (
              <motion.div
                key={hack.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.48,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative crimson-card crimson-card-hover p-6 flex flex-col justify-between overflow-hidden"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2px] bg-[#E50914]/75"
                />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="inline-flex items-center justify-center w-9 h-9 crimson-icon-box">
                      <Trophy className="w-4 h-4" />
                    </span>
                    <span className="crimson-badge px-2.5 py-0.5 text-[10px] font-semibold">
                      {hack.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#F5F5F5]">
                    {hack.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#ff4d57]">
                    {hack.project}
                  </p>
                  <p className="mt-3.5 text-xs sm:text-[13px] leading-relaxed text-[#A3A3A3]">
                    {hack.summary}
                  </p>
                </div>

                <ul className="mt-5 pt-4 border-t border-[#242424] space-y-2">
                  {hack.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-[#D4D4D4]"
                    >
                      <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#E50914]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
