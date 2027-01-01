import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  BrainCircuit,
  Code2,
  Server,
  BarChart3,
  Workflow,
  Sparkles,
} from 'lucide-react'
import {
  PROFILE,
  COUNTERS,
  WHAT_I_DO,
  type CapabilityItem,
  type CounterStat,
} from '../data/portfolio'

const ICON_MAP: Record<CapabilityItem['icon'], typeof BrainCircuit> = {
  ai: BrainCircuit,
  fullstack: Code2,
  backend: Server,
  analytics: BarChart3,
  automation: Workflow,
  problem: Sparkles,
}

function AnimatedCounter({ stat }: { stat: CounterStat }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const inView = useInView(ref, { once: true, amount: 'some' })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1100
    const startTime = performance.now()
    let frameId = 0

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(stat.target * eased)
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick)
      } else {
        setValue(stat.target)
      }
    }

    frameId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frameId)
  }, [inView, stat.target])

  const formatted = stat.decimals
    ? value.toFixed(stat.decimals)
    : Math.round(value).toString()

  return (
    <p
      ref={ref}
      className="text-3xl font-extrabold tracking-tight text-[#E50914] tabular-nums"
    >
      {formatted}
      {stat.suffix ?? ''}
    </p>
  )
}

export function About() {
  return (
    <>
      <section
        id="about"
        className="bg-[#090909] py-20 sm:py-28 border-t border-[#1e1e1e]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E50914]">
                About Me
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F5F5F5]">
                A Little About Me
              </h2>
              <span className="section-rule mt-4 mb-7" />

              <div className="space-y-4">
                {PROFILE.aboutParagraphs.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-sm sm:text-[15px] leading-relaxed text-[#A3A3A3]"
                  >
                    {i === 0 ? (
                      <>
                        Hi! I&apos;m{' '}
                        <strong className="font-semibold text-[#F5F5F5]">
                          Darshan Panchal
                        </strong>
                        , a passionate B.Tech Information Technology student at Sigma University with a CGPA of{' '}
                        <strong className="font-semibold text-[#F5F5F5] tabular-nums">
                          8.34
                        </strong>
                        . I love building AI-powered applications, automation systems, modern web applications, and data-driven solutions.
                      </>
                    ) : (
                      paragraph
                    )}
                  </p>
                ))}
              </div>

              <div className="mt-9 pt-8 border-t border-[#242424] grid grid-cols-2 sm:grid-cols-4 gap-6">
                {COUNTERS.map((stat) => (
                  <div key={stat.label}>
                    <AnimatedCounter stat={stat} />
                    <p className="mt-1 text-xs font-medium text-[#A3A3A3]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="w-full max-w-[320px] rounded-2xl border border-[#242424] bg-[#151515] p-2">
                <div className="aspect-[4/4.85] w-full overflow-hidden rounded-xl bg-[#101010]">
                  <img
                    src={PROFILE.portrait}
                    alt={`${PROFILE.name}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section
        id="what-i-do"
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
              Capabilities
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F5F5F5]">
              What I Do
            </h2>
            <span className="section-rule mt-4" />
            <p className="mt-4 max-w-xl text-sm text-[#A3A3A3]">
              A blend of AI, full stack engineering, and data-driven thinking to build real-world solutions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHAT_I_DO.map((cap, idx) => {
              const Icon = ICON_MAP[cap.icon]
              return (
                <motion.div
                  key={cap.id}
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
                  <span className="inline-flex items-center justify-center w-10 h-10 crimson-icon-box mb-5">
                    <Icon className="w-4.5 h-4.5" />
                  </span>
                  <h3 className="text-base font-semibold text-[#F5F5F5]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#A3A3A3]">
                    {cap.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
