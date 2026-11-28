import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ACHIEVEMENTS_DATA,
  ACHIEVEMENTS_SUMMARY,
  EDUCATION_TIMELINE,
  PROFILE_INFO,
} from '../../data/portfolioData'
import { MagneticButton, SectionHeading, TiltCard } from './MotionPrimitives'

export default function PortfolioShowcaseRest() {
  const [bannerZoomed, setBannerZoomed] = useState(false)
  const [copiedField, setCopiedField] = useState<string | null>(null)
  const [senderName, setSenderName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [messageText, setMessageText] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const copyValue = (key: string, value: string) => {
    navigator.clipboard.writeText(value)
    setCopiedField(key)
    setTimeout(() => setCopiedField(null), 2000)
  }

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`,
    )
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${messageText}`,
    )
    window.open(`mailto:${PROFILE_INFO.email}?subject=${subject}&body=${body}`, '_blank')
    setSubmitted(true)
    setSenderName('')
    setSenderEmail('')
    setMessageText('')
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <>
      {/* ── CHAPTER 05: EDUCATION & GLOBAL PATH TIMELINE ── */}
      <section id="education" className="py-20 sm:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            chapter="Chapter 05 — Education"
            title="Academic Trajectory &amp; Global Selection"
            subtitle="Structured chronological path grounded in verifiable academic study, international selection, and student governance."
          />

          <div className="relative pl-6 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-[11px] sm:before:left-[19px] before:top-3 before:bottom-3 before:w-[1px] before:bg-gradient-to-b before:from-teal-300/70 before:via-amber-300/60 before:to-slate-500/30">
            {EDUCATION_TIMELINE.map((item, idx) => {
              const dotClass =
                item.accent === 'teal'
                  ? 'bg-teal-300 shadow-[0_0_16px_rgba(94,234,212,0.75)]'
                  : item.accent === 'amber'
                  ? 'bg-amber-300 shadow-[0_0_16px_rgba(252,211,77,0.75)]'
                  : 'bg-slate-300 shadow-[0_0_12px_rgba(203,213,225,0.5)]'

              const badgeClass =
                item.accent === 'teal'
                  ? 'bg-teal-400/15 text-teal-200 border-teal-300/35'
                  : item.accent === 'amber'
                  ? 'bg-amber-400/15 text-amber-200 border-amber-300/35'
                  : 'bg-white/[0.06] text-slate-200 border-white/[0.14]'

              return (
                <motion.div
                  key={item.institution}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative"
                >
                  <span
                    className={`absolute -left-[22px] sm:-left-[29px] top-7 w-3.5 h-3.5 rounded-full border-2 border-[#050811] ${dotClass}`}
                  />

                  <div className="sanctuary-card rounded-3xl p-6 sm:p-7 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-slate-300 uppercase tracking-wider">
                        {item.period} &bull; {item.location}
                      </span>
                      <span
                        className={`font-mono text-[10px] font-semibold px-3 py-1 rounded-full border uppercase tracking-wider ${badgeClass}`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                        {item.institution}
                      </h3>
                      <div className="text-sm font-medium text-teal-200/90 mt-0.5">
                        {item.degree}
                      </div>
                    </div>

                    <ul className="space-y-1.5 pt-1">
                      {item.details.map((line) => (
                        <li key={line} className="text-sm text-slate-300/90 flex items-start gap-2">
                          <span className="text-teal-300 mt-1 text-xs">&rarr;</span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <div className="sanctuary-divider max-w-6xl mx-auto" />

      {/* ── CHAPTER 06: EXPERIENCE, LEADERSHIP & TROPHY GALLERY ── */}
      <section id="achievements" className="py-20 sm:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            chapter="Chapter 06 — Honors &amp; Leadership"
            title="Achievements, Governance &amp; Trophy Gallery"
            subtitle="Verified competition honors, national Karate medals, student governance roles, and upstream technical milestones."
          />

          {/* Centered Full-Width Trophy Banner — Zero text beside the photo */}
          <motion.button
            type="button"
            onClick={() => setBannerZoomed(true)}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            whileHover={{ scale: 1.006 }}
            className="w-full relative rounded-3xl overflow-hidden border border-amber-300/30 bg-[#080e1b] mb-8 group cursor-pointer block focus:outline-none focus:ring-2 focus:ring-amber-300"
            title="Click to enlarge high-resolution photograph"
          >
            <img
              src="/trophy-banner.jpg"
              alt=""
              aria-hidden
              className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-30 scale-110 pointer-events-none"
            />
            <div className="relative z-10 w-full flex items-center justify-center py-4 sm:py-6 px-4 bg-gradient-to-b from-black/25 via-transparent to-black/35">
              <img
                src="/trophy-banner.jpg"
                alt="Rishabraj Singh Shekhawat IIT Mandi Himshikhar 2026 & Open National Karate Awards"
                className="max-h-[380px] sm:max-h-[480px] w-auto object-contain rounded-2xl shadow-[0_18px_45px_rgba(0,0,0,0.75)] border border-white/10"
              />
            </div>
            <div className="absolute bottom-3.5 right-3.5 z-20 font-mono text-[11px] px-3.5 py-1.5 rounded-full bg-black/75 border border-amber-300/40 text-amber-200 opacity-90 group-hover:opacity-100 transition-opacity">
              Inspect Full Photo &#8599;
            </div>
          </motion.button>

          {/* 4-Metric Honors Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mb-8">
            {ACHIEVEMENTS_SUMMARY.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: idx * 0.06 }}
                className="sanctuary-card rounded-2xl p-4 text-center"
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  {item.label}
                </div>
                <div className={`font-display font-bold text-base sm:text-lg mt-1 ${item.color}`}>
                  {item.value}
                </div>
              </motion.div>
            ))}
          </div>

          {/* 6 Honors & Leadership Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ACHIEVEMENTS_DATA.map((item, idx) => {
              const tierStyle =
                item.accentColor === 'amber'
                  ? 'bg-amber-400/15 text-amber-200 border-amber-300/35'
                  : item.accentColor === 'teal'
                  ? 'bg-teal-400/15 text-teal-200 border-teal-300/35'
                  : 'bg-white/[0.06] text-slate-200 border-white/[0.14]'

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.42, delay: Math.min(idx * 0.06, 0.24) }}
                >
                  <TiltCard className="sanctuary-card rounded-3xl p-6 h-full flex flex-col justify-between hover:border-amber-300/35 transition-colors">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          {item.category}
                        </span>
                        <span
                          className={`font-mono text-[10px] font-semibold px-2.5 py-0.5 rounded-full border uppercase shrink-0 ${tierStyle}`}
                        >
                          {item.tier}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-lg text-white leading-snug mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-300/90 leading-relaxed">{item.desc}</p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-white/[0.07] flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-400">Distinction</span>
                      <span className="text-amber-200 font-medium">{item.highlight}</span>
                    </div>
                  </TiltCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <div className="sanctuary-divider max-w-6xl mx-auto" />

      {/* ── CHAPTER 07: CONTACT & SERENE FOOTER ── */}
      <section id="contact" className="py-20 sm:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            chapter="Chapter 07 — Connection"
            title="Start a Conversation"
            subtitle="Open to academic dialogue, AI & ML collaboration, software engineering projects, and global internship discussions."
          />

          {/* LinkedIn Spotlight Card */}
          <div className="sanctuary-card rounded-3xl p-6 sm:p-7 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#0d1c2e] to-[#132f3d] border border-teal-300/50 flex items-center justify-center font-display font-bold text-xl text-teal-200 shadow-[0_0_20px_rgba(45,212,191,0.18)] shrink-0">
                {PROFILE_INFO.monogram}
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal-300">
                  Verified LinkedIn Profile
                </div>
                <div className="font-display font-bold text-xl text-white">
                  {PROFILE_INFO.fullName}
                </div>
                <div className="font-mono text-xs text-slate-300 break-all">
                  {PROFILE_INFO.linkedinSlug}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => copyValue('linkedin', PROFILE_INFO.linkedinUrl)}
                className="px-4 py-2.5 rounded-full bg-white/[0.05] border border-white/[0.12] hover:border-teal-300/50 text-xs font-mono text-slate-200 cursor-pointer transition-colors"
              >
                {copiedField === 'linkedin' ? '✓ Copied' : 'Copy URL'}
              </button>
              <a
                href={PROFILE_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-full bg-teal-300 hover:bg-teal-200 text-slate-950 font-semibold text-xs transition-colors"
              >
                Connect on LinkedIn &#8599;
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="sanctuary-card rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                    Direct Email
                  </div>
                  <div className="text-sm font-medium text-white break-all mt-0.5">
                    {PROFILE_INFO.email}
                  </div>
                </div>
                <button
                  onClick={() => copyValue('email', PROFILE_INFO.email)}
                  className="px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.12] text-xs font-mono text-teal-200 cursor-pointer shrink-0 hover:border-teal-300/60"
                >
                  {copiedField === 'email' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="sanctuary-card rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                    Phone / WhatsApp
                  </div>
                  <a
                    href={`tel:${PROFILE_INFO.phoneHref}`}
                    className="text-sm font-medium text-amber-200 hover:text-amber-100 mt-0.5 block"
                  >
                    {PROFILE_INFO.phoneDisplay}
                  </a>
                </div>
                <button
                  onClick={() => copyValue('phone', PROFILE_INFO.phoneDisplay)}
                  className="px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.12] text-xs font-mono text-amber-200 cursor-pointer shrink-0 hover:border-amber-300/60"
                >
                  {copiedField === 'phone' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <a
                href={PROFILE_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="sanctuary-card rounded-2xl p-4 sm:p-5 block hover:border-teal-300/45 transition-colors"
              >
                <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                  GitHub Repositories
                </div>
                <div className="text-sm font-medium text-teal-200 mt-0.5">
                  @{PROFILE_INFO.githubHandle} &#8599;
                </div>
              </a>

              <div className="sanctuary-card rounded-2xl p-4 sm:p-5">
                <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                  Campus &amp; City
                </div>
                <div className="text-sm font-medium text-slate-100 mt-0.5">
                  {PROFILE_INFO.institution} &bull; {PROFILE_INFO.location}
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmitForm}
              className="lg:col-span-7 sanctuary-card rounded-3xl p-6 sm:p-7 space-y-4"
            >
              <div className="font-display font-bold text-xl text-white">Send Direct Note</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] text-slate-400 uppercase tracking-wider mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Prof. Name / Reviewer"
                    className="w-full rounded-xl bg-white/[0.04] border border-white/[0.12] focus:border-teal-300/70 px-3.5 py-2.5 text-sm text-white outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] text-slate-400 uppercase tracking-wider mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="email@domain.com"
                    className="w-full rounded-xl bg-white/[0.04] border border-white/[0.12] focus:border-teal-300/70 px-3.5 py-2.5 text-sm text-white outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] text-slate-400 uppercase tracking-wider mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Share research feedback, collaboration notes, or project inquiries..."
                  className="w-full rounded-xl bg-white/[0.04] border border-white/[0.12] focus:border-teal-300/70 px-3.5 py-2.5 text-sm text-white outline-none resize-none transition-colors"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="text-xs text-teal-200/90 font-mono">
                  {submitted
                    ? '✓ Email composer opened to rishabshekhawat026@gmail.com'
                    : 'Direct mailto dispatch to rishabshekhawat026@gmail.com'}
                </span>
                <MagneticButton
                  className="px-6 py-2.5 rounded-full bg-teal-300 hover:bg-teal-200 text-slate-950 font-semibold text-sm cursor-pointer transition-colors"
                >
                  Send Message &rarr;
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* ── SERENE FOOTER ── */}
      <footer className="border-t border-white/[0.08] bg-[#040710]/85 backdrop-blur-md py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} {PROFILE_INFO.fullName} &bull; {PROFILE_INFO.institution}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="/resume.pdf" download="Rishab_Shekhawat_Resume.pdf" className="hover:text-teal-200 transition-colors">
              Resume PDF
            </a>
            <a href={PROFILE_INFO.githubUrl} target="_blank" rel="noreferrer" className="hover:text-teal-200 transition-colors">
              GitHub
            </a>
            <a href={PROFILE_INFO.linkedinUrl} target="_blank" rel="noreferrer" className="hover:text-teal-200 transition-colors">
              LinkedIn
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-white cursor-pointer transition-colors"
            >
              Ascend to Top &uarr;
            </button>
          </div>
        </div>
      </footer>

      {/* ── TROPHY LIGHTBOX ── */}
      <AnimatePresence>
        {bannerZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBannerZoomed(false)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-full flex flex-col items-center gap-3"
            >
              <button
                onClick={() => setBannerZoomed(false)}
                className="self-end px-4 py-1.5 rounded-full bg-slate-900 border border-amber-300/50 text-amber-200 font-mono text-xs cursor-pointer hover:bg-amber-300 hover:text-slate-950 transition-colors"
              >
                ✕ Close Photo
              </button>
              <img
                src="/trophy-banner.jpg"
                alt="Full Resolution IIT Mandi Himshikhar & Open National Karate Trophy Banner"
                className="max-h-[82vh] w-auto object-contain rounded-2xl border border-amber-300/35 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
