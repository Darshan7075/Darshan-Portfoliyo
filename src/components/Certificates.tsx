import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Award,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileCheck2,
} from 'lucide-react'
import { CERTIFICATES, type CertificateItem } from '../data/portfolio'

type CertFilter = 'All' | CertificateItem['category']
const CERT_FILTERS: CertFilter[] = [
  'All',
  'Internship',
  'Hackathon',
  'Certification',
  'Leadership',
  'Badge',
]

function CertificateThumb({ cert }: { cert: CertificateItem }) {
  if (cert.image) {
    return (
      <img
        src={cert.image}
        alt={cert.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    )
  }

  return (
    <div className="relative h-full w-full bg-[#0e0e0e] p-4 flex flex-col justify-between overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-2.5 rounded-lg border border-[#E50914]/20 pointer-events-none"
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#E50914]">
          {cert.category}
        </span>
        {cert.pdfUrl ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#E50914]/15 border border-[#E50914]/30 px-2 py-0.5 text-[9px] font-semibold text-[#ff5c66]">
            <FileCheck2 className="w-2.5 h-2.5" />
            PDF
          </span>
        ) : (
          <Award className="w-3.5 h-3.5 text-[#737373]" />
        )}
      </div>

      <div className="relative z-10 text-center px-2 py-2">
        <p className="text-sm font-bold leading-snug text-[#F5F5F5] line-clamp-2">
          {cert.title}
        </p>
        <p className="mt-1.5 text-[10px] text-[#A3A3A3] truncate">
          {cert.issuer}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[10px] text-[#737373]">
        <span className="tabular-nums">{cert.date}</span>
        {cert.credentialId ? (
          <span className="truncate max-w-[120px] text-[#ff5c66]">
            {cert.credentialId}
          </span>
        ) : (
          <span>Verified</span>
        )}
      </div>
    </div>
  )
}

export function Certificates() {
  const [filter, setFilter] = useState<CertFilter>('All')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const filtered =
    filter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === filter)

  const activeIdx =
    selectedId !== null ? filtered.findIndex((c) => c.id === selectedId) : -1
  const activeCert = activeIdx >= 0 ? filtered[activeIdx] : null

  useEffect(() => {
    if (!activeCert) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedId(null)
      if (e.key === 'ArrowRight') {
        const next = filtered[(activeIdx + 1) % filtered.length]
        if (next) setSelectedId(next.id)
      }
      if (e.key === 'ArrowLeft') {
        const prev = filtered[(activeIdx - 1 + filtered.length) % filtered.length]
        if (prev) setSelectedId(prev.id)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeCert, activeIdx, filtered])

  const goPrev = () => {
    const prev = filtered[(activeIdx - 1 + filtered.length) % filtered.length]
    if (prev) setSelectedId(prev.id)
  }

  const goNext = () => {
    const next = filtered[(activeIdx + 1) % filtered.length]
    if (next) setSelectedId(next.id)
  }

  return (
    <section
      id="certificates"
      className="bg-[#090909] py-20 sm:py-28 border-t border-[#1e1e1e]"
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
            Certifications
          </p>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F5F5F5]">
            Certifications &amp; Credentials
          </h2>
          <span className="section-rule mt-4" />
          <p className="mt-4 text-sm text-[#A3A3A3]">
            {CERTIFICATES.length} credentials · 9 PDFs attached · Click any card to view
          </p>

          <div
            role="tablist"
            aria-label="Filter certificates"
            className="mt-6 flex flex-wrap items-center gap-1.5"
          >
            {CERT_FILTERS.map((item) => {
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
        </motion.div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((cert, idx) => (
              <motion.button
                key={cert.id}
                layout
                type="button"
                onClick={() => setSelectedId(cert.id)}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{
                  duration: 0.35,
                  delay: (idx % 6) * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group crimson-card crimson-card-hover p-3 text-left flex flex-col justify-between cursor-pointer focus:outline-none focus:border-[#E50914]"
              >
                <div>
                  <div className="relative aspect-[16/10.2] w-full rounded-lg overflow-hidden border border-[#242424]">
                    <CertificateThumb cert={cert} />
                    <div className="absolute inset-0 bg-black/65 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                      <span className="btn-crimson px-3.5 py-1.5 text-xs">
                        <Maximize2 className="w-3 h-3" />
                        {cert.pdfUrl ? 'View Certificate' : 'Enlarge'}
                      </span>
                    </div>
                  </div>

                  <div className="px-2 pt-3.5 pb-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#F5F5F5] leading-snug line-clamp-2">
                        {cert.title}
                      </h3>
                      <span className="text-[11px] font-medium text-[#737373] tabular-nums shrink-0 pt-0.5">
                        {cert.index}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#ff4d57] truncate">
                      {cert.issuer} · {cert.date}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#A3A3A3] line-clamp-2">
                      {cert.description}
                    </p>
                  </div>
                </div>

                <div className="mx-2 mt-3 pt-2.5 border-t border-[#242424] flex items-center justify-center text-[11px] font-medium text-[#D4D4D4] group-hover:text-[#E50914] transition-colors">
                  {cert.pdfUrl ? 'View Certificate →' : 'View Record →'}
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-4xl rounded-2xl border border-[#2a2a2a] bg-[#141414] overflow-hidden shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#242424] px-5 sm:px-6 py-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E50914]">
                    {activeCert.index} · {activeCert.category} · {activeCert.date}
                  </p>
                  <h3
                    id="cert-modal-title"
                    className="mt-1 text-lg sm:text-xl font-bold text-[#F5F5F5]"
                  >
                    {activeCert.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#A3A3A3]">
                    {activeCert.issuer}
                    {activeCert.credentialId
                      ? ` · Credential ID: ${activeCert.credentialId}`
                      : ''}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {activeCert.pdfUrl && (
                    <a
                      href={activeCert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden sm:inline-flex btn-crimson px-4 py-1.5 text-xs"
                    >
                      Open PDF
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    aria-label="Close certificate preview"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#262626] bg-[#090909] text-[#F5F5F5] hover:border-[#E50914] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="bg-[#090909] p-4 sm:p-6">
                {activeCert.image ? (
                  <img
                    src={activeCert.image}
                    alt={activeCert.title}
                    className="mx-auto max-h-[62vh] w-auto rounded-xl border border-[#262626]"
                  />
                ) : activeCert.pdfUrl ? (
                  <div className="w-full h-[58vh] sm:h-[64vh] rounded-xl overflow-hidden border border-[#262626] bg-white">
                    <iframe
                      src={`${activeCert.pdfUrl}#view=FitH`}
                      title={activeCert.title}
                      className="w-full h-full border-0"
                    />
                  </div>
                ) : (
                  <div className="relative mx-auto max-w-2xl aspect-[16/10] rounded-xl border border-[#E50914]/30 bg-[#141414] p-8 sm:p-12 flex flex-col justify-between text-center">
                    <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#E50914]">
                      <Award className="w-4 h-4" />
                      Certificate Record
                    </div>
                    <div>
                      <p className="text-xs text-[#737373] uppercase tracking-widest mb-2">
                        Awarded To
                      </p>
                      <p className="text-sm font-semibold text-[#F5F5F5] mb-4">
                        Darshan Panchal
                      </p>
                      <p className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] leading-tight">
                        {activeCert.title}
                      </p>
                      <p className="mt-3 text-xs text-[#A3A3A3]">
                        {activeCert.issuer}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#737373] pt-4 border-t border-[#262626]">
                      <span>Issued: {activeCert.date}</span>
                      <span>
                        {activeCert.credentialId
                          ? `ID: ${activeCert.credentialId}`
                          : 'Attach scan/PDF in src/data/portfolio.ts'}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-[#242424] px-5 sm:px-6 py-3.5 bg-[#141414]">
                <button
                  type="button"
                  onClick={goPrev}
                  className="btn-crimson-outline px-4 py-1.5 text-xs cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Prev
                </button>
                <span className="text-xs text-[#A3A3A3] tabular-nums">
                  {activeIdx + 1} / {filtered.length}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  className="btn-crimson-outline px-4 py-1.5 text-xs cursor-pointer"
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
