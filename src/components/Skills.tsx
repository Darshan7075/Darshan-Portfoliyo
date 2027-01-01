import { motion } from 'framer-motion'
import {
  Code2,
  Palette,
  Settings,
  BrainCircuit,
  Database,
  Wrench,
  Puzzle,
  Trophy,
  MessageSquare,
  Handshake,
  Clock,
  Zap,
  Layers,
  Mic,
} from 'lucide-react'
import {
  SKILL_CATEGORIES,
  SOFT_SKILLS,
  type SoftSkillItem,
} from '../data/portfolio'

const TECH_ICON_MAP: Record<string, typeof Code2> = {
  programming: Code2,
  frontend: Palette,
  backend: Settings,
  'ai-ml': BrainCircuit,
  databases: Database,
  tools: Wrench,
}

const SOFT_ICON_MAP: Record<SoftSkillItem['icon'], typeof Puzzle> = {
  puzzle: Puzzle,
  trophy: Trophy,
  message: MessageSquare,
  handshake: Handshake,
  clock: Clock,
  zap: Zap,
  layers: Layers,
  mic: Mic,
}

export function Skills() {
  return (
    <section
      id="skills"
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
            Technical Skills
          </p>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F5F5F5]">
            My Skills
          </h2>
          <span className="section-rule mt-4" />
          <p className="mt-4 max-w-xl text-sm text-[#A3A3A3]">
            A versatile stack spanning AI/ML, full-stack development, data, and leadership.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((group, idx) => {
            const Icon = TECH_ICON_MAP[group.id] ?? Code2
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group crimson-card crimson-card-hover p-6"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="inline-flex items-center justify-center w-9 h-9 crimson-icon-box">
                    <Icon className="w-4 h-4" />
                  </span>
                  <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#F5F5F5]">
                    {group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="dark-chip px-3 py-1.5 text-xs font-medium hover:border-[#E50914]/50 hover:text-[#F5F5F5] transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E50914]">
              Interpersonal Strengths
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#F5F5F5]">
              Soft Skills
            </h3>
            <span className="section-rule mt-3.5" />
            <p className="mt-3 text-sm text-[#A3A3A3]">
              The human skills that power great teams and great products.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SOFT_SKILLS.map((skill, idx) => {
              const Icon = SOFT_ICON_MAP[skill.icon]
              return (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group crimson-card crimson-card-hover p-5"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 crimson-icon-box mb-4">
                    <Icon className="w-4 h-4" />
                  </span>
                  <h4 className="text-sm font-semibold text-[#F5F5F5]">
                    {skill.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A3A3A3]">
                    {skill.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
