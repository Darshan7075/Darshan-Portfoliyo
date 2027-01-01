import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  BrainCircuit,
  HeartPulse,
  GraduationCap,
  Database,
  Layers,
  BarChart3,
} from 'lucide-react'
import { PROJECTS } from '../data/portfolio'

const FILTERS = ['All', 'AI & Full Stack', 'Data & ML', 'Analytics'] as const
type FilterType = (typeof FILTERS)[number]

const PROJECT_ICONS: Record<string, typeof BrainCircuit> = {
  'devboost-ai': BrainCircuit,
  'sevasync-ai': HeartPulse,
  'ai-study-planner': GraduationCap,
  'pm-notification-viewer': Database,
  'futureself-ai': Layers,
  'ipl-data-analysis': BarChart3,
}

export function Projects() {
  const [filter, setFilter] = useState<FilterType>('All')

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  return (
    <section
      id="projects"
      className="bg-[#090909] py-20 sm:py-28 border-t border-[#1e1e1e]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E50914]">
              Projects
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F5F5F5]">
              Featured Projects
            </h2>
            <span className="section-rule mt-4" />
            <p className="mt-4 max-w-xl text-sm text-[#A3A3A3]">
              AI platforms, ML applications, and data dashboards solving real-world problems.
            </p>
          </motion.div>

          {/* Filter tabs: Solid Crimson active pill */}
          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap items-center gap-1.5"
          >
            {FILTERS.map((item) => {
              const active = filter === item
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap border ${
                    active
                      ? 'bg-[#E50914] border-[#E50914] text-white shadow-[0_6px_18px_rgba(229,9,20,0.35)]'
                      : 'bg-[#151515] border-[#262626] text-[#A3A3A3] hover:text-[#F5F5F5] hover:border-[#E50914]/45'
                  }`}
                >
                  {item}
                </button>
              )
            })}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const Icon = PROJECT_ICONS[project.id] ?? BrainCircuit
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group crimson-card crimson-card-hover p-6 sm:p-7 flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    {/* Subtle crimson category header bar */}
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-10 h-10 crimson-icon-box">
                          <Icon className="w-4.5 h-4.5" />
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E50914]">
                          {project.category}
                        </span>
                      </div>
                      <span className="crimson-badge px-2.5 py-0.5 text-[10px] font-semibold">
                        {project.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#F5F5F5] leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A3A3A3]">
                      {project.description}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 border-t border-[#242424] pt-5">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-[#D4D4D4]"
                        >
                          <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#E50914]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#242424] space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span key={t} className="dark-chip px-2.5 py-1 text-[11px]">
                          {t}
                        </span>
                      ))}
                    </div>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-crimson-outline px-4 py-2 text-xs w-fit"
                      >
                        Visit Live Site
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#E50914]" />
                      </a>
                    )}
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
