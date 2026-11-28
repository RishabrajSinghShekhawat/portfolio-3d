import { useState } from 'react'
import { motion } from 'framer-motion'
import { PROFILE_INFO } from '../../data/portfolioData'

interface PortfolioHeroProps {
  onLaunchGame: () => void
}

const DOSSIER_FACTS = [
  { label: 'Institution', value: 'Newton School of Technology (NST Pune)', highlight: 'First Year CSE (AI & ML)' },
  { label: 'Global Selection', value: 'AIESEC AI Internship @ AAST', highlight: 'Cairo, Egypt • June 2027' },
  { label: 'Open Source', value: 'S-AI-Projects/Amazing-Python-Scripts', highlight: '10 Pull Requests (#81–#90)' },
  { label: 'Campus & Athletics', value: 'IIT Mandi Himshikhar Trophy & National Karate', highlight: 'Silver & Bronze Medalist' },
  { label: 'Leadership', value: 'House Captain & Student Senate', highlight: 'Prince EduHub • NST Pune' },
]

export default function PortfolioHero({ onLaunchGame }: PortfolioHeroProps) {
  const [avatarMissing, setAvatarMissing] = useState(false)

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/70 bg-gradient-to-b from-[#081026] via-[#060914] to-[#060914]"
    >
      {/* Subtle Ambient Background Accent Orbs */}
      <motion.div
        aria-hidden
        animate={{ opacity: [0.22, 0.36, 0.22], scale: [1, 1.06, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-cyan-500/20 blur-[120px]"
      />
      <motion.div
        aria-hidden
        animate={{ opacity: [0.16, 0.28, 0.16], scale: [1, 1.08, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-10 -right-24 w-96 h-96 rounded-full bg-indigo-500/20 blur-[130px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Crisp Editorial Introduction */}
        <motion.div
          className="lg:col-span-7 space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs tracking-wide">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{PROFILE_INFO.institution}</span>
            <span className="text-slate-500">&bull;</span>
            <span className="text-emerald-300">{PROFILE_INFO.year}</span>
          </div>

          <div className="space-y-3">
            <h1 className="font-game font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.08]">
              {PROFILE_INFO.fullName}
            </h1>
            <p className="text-lg sm:text-xl font-medium text-sky-300/95">
              {PROFILE_INFO.role} &bull; Open-Source Contributor
            </p>
          </div>

          <p className="text-[15px] sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            {PROFILE_INFO.summary}
          </p>

          <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
            {PROFILE_INFO.secondarySummary}
          </p>

          {/* Primary Actions for Faculty & Recruiters + Integrated Game CTA */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <motion.a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              download="Rishab_Shekhawat_Resume.pdf"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-slate-950 font-semibold text-sm shadow-[0_8px_24px_rgba(255,255,255,0.12)] hover:bg-slate-100 transition-colors"
            >
              <span>📄</span>
              <span>Download Verified Resume</span>
            </motion.a>

            <motion.button
              onClick={onLaunchGame}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold text-sm shadow-[0_8px_26px_rgba(6,182,212,0.3)] hover:brightness-110 transition-all cursor-pointer"
            >
              <span>🎮</span>
              <span>Launch 3D World Feature</span>
            </motion.button>

            <motion.button
              onClick={() => scrollTo('opensource')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 hover:bg-emerald-500/25 hover:text-white font-medium text-sm cursor-pointer transition-colors"
            >
              <span>🌿</span>
              <span>S&amp;AI Open Source (#81–#90)</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Right: Scannable Academic Snapshot Card */}
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="rounded-2xl bg-[#0b1329]/90 border border-slate-800 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)] space-y-5">
            <div className="flex items-center gap-4 pb-4 border-b border-slate-800/80">
              {!avatarMissing ? (
                <img
                  src="/linkedin-photo.jpg"
                  alt={PROFILE_INFO.fullName}
                  onError={() => setAvatarMissing(true)}
                  className="w-16 h-16 rounded-full object-cover border-2 border-cyan-400/70 shrink-0"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-sky-500 via-cyan-400 to-indigo-500 border-2 border-cyan-400/60 flex items-center justify-center font-game font-bold text-2xl text-white shrink-0">
                  {PROFILE_INFO.monogram}
                </div>
              )}

              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                  Academic &amp; Honor Dossier
                </div>
                <div className="font-game font-bold text-xl text-white leading-tight mt-0.5">
                  {PROFILE_INFO.shortName}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">{PROFILE_INFO.location}</div>
              </div>
            </div>

            <dl className="space-y-3">
              {DOSSIER_FACTS.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-0.5 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      {fact.label}
                    </dt>
                    <span className="font-mono text-[11px] text-emerald-400 font-medium text-right">
                      {fact.highlight}
                    </span>
                  </div>
                  <dd className="text-slate-100 font-medium text-[13px]">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <button
                onClick={() => scrollTo('achievements')}
                className="text-amber-300 hover:text-amber-200 font-medium cursor-pointer"
              >
                View Trophy Showcase &rarr;
              </button>
              <a
                href={PROFILE_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sky-400 hover:text-sky-300 font-medium"
              >
                LinkedIn Profile &#8599;
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
