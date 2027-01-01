import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Mail, Copy, Check, Send, MapPin } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

export function Contact() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      setCopiedEmail(false)
    }
  }

  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`,
  )}&body=${encodeURIComponent(
    [
      `Name: ${name.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : '',
      `Email: ${email.trim()}`,
      '',
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n'),
  )}`

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError('Please fill in Your Name, Email, Subject, and Your Message.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSent(true)
    window.location.href = mailtoUrl
  }

  return (
    <section
      id="contact"
      className="bg-[#090909] py-20 sm:py-28 border-t border-[#1e1e1e]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center crimson-badge px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F5F5F5]">
            Let&apos;s Start a Conversation.
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm text-[#A3A3A3]">
            Have an opportunity, project idea, or collaboration in mind? I&apos;m always open to connecting with people and exploring new possibilities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left contact cards stack */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-3.5"
          >
            <a
              href={`tel:${PROFILE.phoneHref}`}
              className="group crimson-card crimson-card-hover p-4 flex items-center gap-4"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 shrink-0 crimson-icon-box">
                <Phone className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[11px] font-medium text-[#737373]">Phone</p>
                <p className="text-sm font-medium text-[#F5F5F5] tabular-nums">
                  {PROFILE.phoneDisplay}
                </p>
              </div>
            </a>

            <div className="group crimson-card p-4 flex items-center justify-between gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-4 min-w-0 hover:opacity-85 transition-opacity"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 shrink-0 crimson-icon-box">
                  <Mail className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#737373]">Email</p>
                  <p className="text-xs sm:text-sm font-medium text-[#F5F5F5] truncate">
                    {PROFILE.email}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="crimson-badge inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-semibold shrink-0 cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3 h-3" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="group crimson-card p-4 flex items-center gap-4">
              <span className="inline-flex items-center justify-center w-10 h-10 shrink-0 crimson-icon-box">
                <MapPin className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[11px] font-medium text-[#737373]">Location</p>
                <p className="text-sm font-medium text-[#F5F5F5]">
                  {PROFILE.location}, India
                </p>
              </div>
            </div>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group crimson-card crimson-card-hover p-4 flex items-center gap-4"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 shrink-0 crimson-icon-box">
                <LinkedInIcon className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#737373]">LinkedIn</p>
                <p className="text-xs sm:text-sm font-medium text-[#F5F5F5] truncate">
                  {PROFILE.linkedinHandle}
                </p>
              </div>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group crimson-card crimson-card-hover p-4 flex items-center gap-4"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 shrink-0 crimson-icon-box">
                <GitHubIcon className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#737373]">GitHub</p>
                <p className="text-sm font-medium text-[#F5F5F5] truncate">
                  {PROFILE.githubHandle}
                </p>
              </div>
            </a>
          </motion.div>

          {/* Right form card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 crimson-card p-6 sm:p-8"
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="py-12 text-center space-y-4"
                >
                  <span className="mx-auto inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#E50914] text-white">
                    <Check className="w-5 h-5" />
                  </span>
                  <h3 className="text-xl font-bold text-[#F5F5F5]">
                    Email draft opened for {name}
                  </h3>
                  <p className="max-w-md mx-auto text-sm text-[#A3A3A3]">
                    If your email client didn&apos;t open automatically, click below to launch it directly.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <a href={mailtoUrl} className="btn-crimson px-6 py-2.5 text-xs">
                      <Mail className="w-3.5 h-3.5" />
                      Open Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false)
                        setMessage('')
                      }}
                      className="btn-crimson-outline px-5 py-2.5 text-xs cursor-pointer"
                    >
                      Write another
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                  noValidate
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#D4D4D4] mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="crimson-input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium text-[#D4D4D4] mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Your phone"
                        className="crimson-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#D4D4D4] mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@email.com"
                      className="crimson-input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-[#D4D4D4] mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="What's this about?"
                      className="crimson-input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#D4D4D4] mb-2"
                    >
                      Your Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your idea..."
                      className="crimson-input resize-none"
                    />
                  </div>

                  {error && (
                    <p className="rounded-lg border border-[#E50914]/35 bg-[#E50914]/12 px-3.5 py-2.5 text-xs text-[#ff8a90]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn-crimson w-full rounded-lg py-3 text-sm cursor-pointer"
                  >
                    Send Message
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
