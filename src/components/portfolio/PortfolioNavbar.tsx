import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { PROFILE_INFO } from '../../data/portfolioData'

export interface NavItem {
  id: string
  label: string
  icon?: string
  accent?: boolean
}

// Centered 7-section layout preserving S&AI right at the visual center (#4 of 7)
export const PORTFOLIO_NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'opensource', label: 'S&AI', icon: '🌿', accent: true },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

export default function PortfolioNavbar({ onLaunchGame }: { onLaunchGame: () => void }) {
  const [activeId, setActiveId] = useState<string>('about')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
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
      { rootMargin: '-24% 0px -56% 0px', threshold: [0.1, 0.35] },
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
          ? 'bg-[#050811]/95 backdrop-blur-2xl border-b border-white/[0.1] shadow-[0_12px_36px_rgba(2,6,18,0.65)]'
          : 'bg-[#050811]/35 backdrop-blur-sm border-b border-white/[0.04]'
      }`}
    >
      {/* Top Scroll Progress Line */}
      <motion.div
        className="h-[2px] bg-gradient-to-r from-teal-300 via-slate-200 to-amber-300 origin-left"
        style={{ scaleX }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Identity Mark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="flex items-center gap-3 shrink-0 group"
        >
          <div className="w-9 h-9 rounded-xl bg-slate-900/90 border border-teal-300/35 flex items-center justify-center font-display font-bold text-sm text-teal-300 shadow-[0_0_20px_rgba(45,212,191,0.18)] group-hover:border-teal-300/70 transition-colors">
            {PROFILE_INFO.monogram}
          </div>
          <div className="hidden sm:block leading-tight">
            <div className="font-display font-semibold text-[15px] tracking-tight text-slate-100">
              {PROFILE_INFO.shortName}
            </div>
            <div className="font-mono text-[10px] text-teal-300/85 tracking-widest uppercase">
              NST Pune &bull; CS &amp; AI
            </div>
          </div>
        </a>

        {/* Minimalist Floating Pill Navigation */}
        <nav
          aria-label="Primary sections"
          className="hidden lg:flex items-center gap-0.5 bg-[#09101f]/75 backdrop-blur-md border border-white/[0.09] px-1.5 py-1 rounded-full"
        >
          {PORTFOLIO_NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            if (item.accent) {
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-3.5 py-1.5 rounded-full font-display font-semibold text-xs tracking-wide uppercase transition-all cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-teal-300 text-slate-950 shadow-[0_0_18px_rgba(94,234,212,0.4)]'
                      : 'bg-teal-400/10 text-teal-200 border border-teal-300/30 hover:bg-teal-400/20 hover:text-white'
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
                    layoutId="portfolioNavPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white/[0.09] border border-white/[0.12] -z-10"
                  />
                )}
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* Right Utility: Verified Resume + Playable 3D Game Feature + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            download="Rishab_Shekhawat_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-white/[0.04] hover:border-teal-300/50 hover:bg-teal-400/10 text-xs font-medium text-slate-100 transition-all"
          >
            <span>Resume PDF</span>
            <span className="text-teal-300">&#8599;</span>
          </a>

          <motion.button
            type="button"
            onClick={onLaunchGame}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-gradient-to-r from-teal-300 to-sky-400 hover:brightness-110 text-slate-950 font-display font-bold text-xs shadow-[0_6px_22px_rgba(45,212,191,0.28)] cursor-pointer transition-all"
            title="Launch Interactive 3D Open-World Portfolio Game"
          >
            <span>🎮</span>
            <span>3D Game</span>
          </motion.button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-full border border-white/15 bg-[#09101f]/80 text-slate-200 hover:text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            className="lg:hidden border-t border-white/[0.08] bg-[#060a16]/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-4 py-3 grid grid-cols-2 gap-2">
              {PORTFOLIO_NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 py-2.5 rounded-xl text-left text-xs font-medium flex items-center gap-2 cursor-pointer transition-colors ${
                    item.accent
                      ? 'col-span-2 justify-center bg-teal-400/15 border border-teal-300/35 text-teal-200 font-display font-bold uppercase tracking-wider'
                      : activeId === item.id
                      ? 'bg-white/10 border border-white/20 text-white'
                      : 'bg-white/[0.03] border border-white/[0.07] text-slate-300 hover:text-white'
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
                className="px-3 py-2.5 rounded-xl bg-teal-400/10 border border-teal-300/30 text-center text-xs font-medium text-teal-200"
              >
                Resume PDF &#8599;
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onLaunchGame()
                }}
                className="px-3 py-2.5 rounded-xl bg-gradient-to-r from-teal-300 to-sky-400 text-slate-950 text-center text-xs font-display font-bold cursor-pointer"
              >
                🎮 Play 3D Game
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
