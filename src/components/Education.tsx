import { motion } from 'framer-motion'
import { GraduationCap, MapPin } from 'lucide-react'
import { EDUCATION } from '../data/portfolio'

const EDUCATION_ITEMS = [
  { label: 'University', value: EDUCATION.institution },
  { label: 'Degree', value: EDUCATION.degree },
  { label: 'Semester', value: EDUCATION.status },
  { label: 'CGPA', value: EDUCATION.cgpa, accent: true },
  { label: 'SGPA', value: EDUCATION.sgpa, accent: true },
]

export function Education() {
  return (
    <section
      id="education"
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
            Education
          </p>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F5F5F5]">
            Academic Background
          </h2>
          <span className="section-rule mt-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="group relative crimson-card crimson-card-hover p-6 sm:p-8 overflow-hidden"
        >
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#E50914]"
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7 pb-6 border-b border-[#242424]">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center justify-center w-11 h-11 shrink-0 crimson-icon-box">
                <GraduationCap className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-[#F5F5F5]">
                  {EDUCATION.institution}
                </h3>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#A3A3A3]">
                  <MapPin className="w-3.5 h-3.5 text-[#E50914]" />
                  {EDUCATION.location}
                </p>
              </div>
            </div>

            <span className="crimson-badge px-3.5 py-1 text-xs font-semibold tabular-nums w-fit">
              CGPA {EDUCATION.cgpa}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {EDUCATION_ITEMS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#242424] bg-[#0e0e0e] p-4"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#737373]">
                  {item.label}
                </p>
                <p
                  className={`mt-1.5 text-sm font-semibold leading-snug ${
                    item.accent
                      ? 'text-lg font-extrabold text-[#E50914] tabular-nums'
                      : 'text-[#F5F5F5]'
                  }`}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
