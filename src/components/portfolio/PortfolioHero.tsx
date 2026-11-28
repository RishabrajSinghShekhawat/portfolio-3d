import { motion } from 'framer-motion'
import { PROFILE_INFO } from '../../data/portfolioData'
import { MagneticButton } from './MotionPrimitives'

export default function PortfolioHero({ onLaunchGame }: { onLaunchGame: () => void }) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="top"
      className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between py-12 sm:py-16 lg:py-20 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left-Aligned High-Contrast Editorial Introduction leaving Floating Waterfall Island Clear on Right */}
        <div className="lg:col-span-7 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#09101f]/80 backdrop-blur-md border border-teal-300/25 text-teal-200 font-mono text-[11px] tracking-wider uppercase"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-teal-300 animate-pulse" />
            <span>{PROFILE_INFO.institution}</span>
            <span className="text-slate-500">&bull;</span>
            <span className="text-amber-300/95">AIESEC Cairo 2027</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3"
          >
            <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-[4.25rem] tracking-tight text-white leading-[1.03]">
              Rishab Shekhawat
            </h1>
            <p className="font-display text-lg sm:text-2xl text-teal-200/90 font-medium tracking-tight">
              Computer Science Undergraduate &mdash; AI, Machine Learning &amp; Software Engineering
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="text-[15px] sm:text-base text-slate-200/95 leading-relaxed max-w-xl"
          >
            {PROFILE_INFO.summary}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3.5 pt-2"
          >
            <MagneticButton
              onClick={() => scrollTo('projects')}
              className="px-6 py-3.5 rounded-full bg-teal-300 hover:bg-teal-200 text-slate-950 font-display font-bold text-sm tracking-wide shadow-[0_10px_30px_rgba(45,212,191,0.28)] transition-colors cursor-pointer flex items-center gap-2"
            >
              <span>Explore My Work</span>
              <span>&darr;</span>
            </MagneticButton>

            <MagneticButton
              onClick={onLaunchGame}
              className="px-5 py-3.5 rounded-full bg-gradient-to-r from-teal-300/20 to-amber-300/20 hover:from-teal-300/30 hover:to-amber-300/30 border border-teal-300/45 text-teal-100 font-display font-semibold text-sm tracking-wide backdrop-blur-md transition-all cursor-pointer flex items-center gap-2"
            >
              <span>🎮</span>
              <span>Play 3D World Game</span>
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollTo('contact')}
              className="px-6 py-3.5 rounded-full bg-[#0a1222]/80 hover:bg-white/[0.1] border border-white/20 text-slate-100 font-display font-semibold text-sm tracking-wide backdrop-blur-md transition-colors cursor-pointer flex items-center gap-2"
            >
              <span>Contact Me</span>
              <span className="text-amber-300">&rarr;</span>
            </MagneticButton>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              download="Rishab_Shekhawat_Resume.pdf"
              className="px-4 py-3 text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-teal-200 transition-colors"
            >
              Resume PDF &#8599;
            </a>
          </motion.div>
        </div>

        {/* Right-Side Minimal Atmospheric Identity Card (Positioned low/compact so 3D Sky Sanctuary stays unobstructed) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 lg:self-end lg:mt-24"
        >
          <div className="sanctuary-card rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-3.5 pb-4 border-b border-white/[0.08]">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#0d1c2e] to-[#132f3d] border border-teal-300/50 flex items-center justify-center font-display font-bold text-lg text-teal-200 shadow-[0_0_20px_rgba(45,212,191,0.18)] shrink-0">
                {PROFILE_INFO.monogram}
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal-300/90">
                  Identity Snapshot
                </div>
                <div className="font-display font-bold text-lg text-white leading-snug">
                  {PROFILE_INFO.fullName}
                </div>
                <div className="text-xs text-slate-400">{PROFILE_INFO.location}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="font-mono text-[10px] text-slate-400 uppercase">University</div>
                <div className="text-slate-100 font-medium mt-0.5">NST Pune (CS)</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="font-mono text-[10px] text-slate-400 uppercase">AI Selection</div>
                <div className="text-amber-300 font-medium mt-0.5">AIESEC Cairo 2027</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="font-mono text-[10px] text-slate-400 uppercase">Open Source</div>
                <div className="text-teal-300 font-medium mt-0.5">10 S&amp;AI PRs (#81–#90)</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="font-mono text-[10px] text-slate-400 uppercase">Athletics</div>
                <div className="text-slate-100 font-medium mt-0.5">National Karate (2×)</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll Prompt Anchor */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="max-w-7xl mx-auto w-full flex items-center justify-between pt-8"
      >
        <button
          onClick={() => scrollTo('about')}
          className="inline-flex items-center gap-3 text-xs font-mono tracking-[0.2em] uppercase text-slate-300/80 hover:text-teal-200 transition-colors cursor-pointer"
        >
          <span className="relative w-5 h-8 rounded-full border border-white/25 flex justify-center pt-1.5">
            <motion.span
              animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 h-1.5 rounded-full bg-teal-300"
            />
          </span>
          <span>Scroll to explore world</span>
        </button>

        <span className="hidden sm:inline font-mono text-[11px] text-slate-400 tracking-wider">
          Move cursor for depth parallax &bull; Scroll to descend islands
        </span>
      </motion.div>
    </section>
  )
}
