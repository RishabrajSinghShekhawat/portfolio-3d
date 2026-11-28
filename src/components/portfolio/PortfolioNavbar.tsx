import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { PROFILE_INFO } from '../../data/portfolioData'

export interface NavItem {
  id: string
  label: string
  icon?: string
  accent?: boolean
}

// 7 centered navigation items with S&AI intentionally placed dead-center (#4 of 7)
export const PORTFOLIO_NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'opensource', label: 'S&AI', icon: '🌿', accent: true },
  { id: 'achievements', label: 'Achievements' },
  { id: 'neural', label: 'AI Lab' },
  { id: 'contact', label: 'Contact' },
]

interface PortfolioNavbarProps {
  onLaunchGame: () => void
}

export default function PortfolioNavbar({ onLaunchGame }: PortfolioNavbarProps) {
  const [activeId, setActiveId] = useState<string>('about')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] },
    )

    PORTFOLIO_NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id: string) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#060914]/90 backdrop-blur-xl border-b border-slate-800/80 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'bg-[#060914]/70 backdrop-blur-md border-b border-white/5'
      }`}
    >
      {/* Reading Progress Indicator */}
      <motion.div
        className="h-[2px] bg-gradient-to-r from-cyan-400 via-emerald-400 to-violet-500 origin-left"
        style={{ scaleX }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand Monogram & Academic Affiliation */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="flex items-center gap-3 shrink-0 group"
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-sky-500 via-cyan-400 to-indigo-500 flex items-center justify-center font-game font-bold text-sm text-white shadow-[0_0_16px_rgba(56,189,248,0.35)] group-hover:scale-105 transition-transform">
            {PROFILE_INFO.monogram}
          </div>
          <div className="hidden sm:block leading-tight">
            <div className="font-game font-bold text-base tracking-wide text-slate-100">
              {PROFILE_INFO.shortName}
            </div>
            <div className="font-mono text-[10px] text-emerald-400 tracking-wider uppercase">
              NST Pune &bull; CS &amp; AI
            </div>
          </div>
        </a>

        {/* Centered Navigation (S&AI dead-center #4 of 7) */}
        <nav
          aria-label="Primary sections"
          className="hidden lg:flex items-center gap-1 bg-slate-900/75 border border-slate-800/90 px-2 py-1.5 rounded-full"
        >
          {PORTFOLIO_NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            if (item.accent) {
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-3.5 py-1.5 rounded-full font-game font-bold text-xs tracking-wider uppercase transition-all cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-emerald-400 text-slate-950 shadow-[0_0_16px_rgba(16,185,129,0.45)]'
                      : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 hover:bg-emerald-500/25 hover:text-white'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              )
            }

            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-3 py-1.5 rounded-full font-sans font-medium text-xs transition-colors cursor-pointer ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolioNavActivePill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-slate-800 border border-cyan-500/35 -z-10"
                  />
                )}
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* Action Controls: Resume + Playable 3D Game Feature */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            download="Rishab_Shekhawat_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900/70 hover:border-emerald-400/60 text-xs font-medium text-slate-200 hover:text-white transition-colors"
          >
            <span>📄</span>
            <span>Resume</span>
          </a>

          <motion.button
            onClick={onLaunchGame}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 hover:brightness-110 text-white font-sans font-semibold text-xs shadow-[0_4px_18px_rgba(6,182,212,0.3)] cursor-pointer transition-all"
            title="Launch Interactive 3D Open-World Game Feature"
          >
            <span>🎮</span>
            <span>3D Game</span>
          </motion.button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg border border-slate-700 bg-slate-900/80 text-slate-200 hover:text-white cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden border-t border-slate-800 bg-[#080d1e]/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-4 py-3 grid grid-cols-2 gap-2">
              {PORTFOLIO_NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 py-2.5 rounded-lg text-left text-xs font-medium flex items-center gap-2 cursor-pointer transition-colors ${
                    item.accent
                      ? 'col-span-2 justify-center bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-game font-bold uppercase tracking-wider'
                      : activeId === item.id
                      ? 'bg-cyan-500/15 border border-cyan-500/35 text-cyan-200'
                      : 'bg-slate-900/70 border border-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  {item.icon && <span>{item.icon}</span>}
                  <span>{item.label}</span>
                </button>
              ))}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                download="Rishab_Shekhawat_Resume.pdf"
                className="col-span-2 px-3 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-center text-xs font-medium text-emerald-300"
              >
                📄 Download Resume PDF
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
