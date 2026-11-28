import { motion } from 'framer-motion'
import { useGameStore, TimeOfDay } from '../stores/gameStore'
import { sound } from '../systems/soundSystem'

const ENTRANCE_COORDS: Record<string, [number, number, number]> = {
  about: [0, 0, -22],
  skills: [28, 0, -10],
  projects: [-28, 0, -15],
  achievements: [20, 0, 24],
  contact: [-20, 0, 28],
  neural: [0, 0, 38],
}

export default function GameHUD() {
  const setShowSettings = useGameStore((s) => s.setShowSettings)
  const showSettings = useGameStore((s) => s.showSettings)
  const musicEnabled = useGameStore((s) => s.musicEnabled)
  const setMusicEnabled = useGameStore((s) => s.setMusicEnabled)
  const locations = useGameStore((s) => s.locations)
  const setActivePanel = useGameStore((s) => s.setActivePanel)
  const activePanel = useGameStore((s) => s.activePanel)
  const isPointerLocked = useGameStore((s) => s.isPointerLocked)
  const setTeleportTarget = useGameStore((s) => s.setTeleportTarget)
  const timeOfDay = useGameStore((s) => s.timeOfDay)
  const setTimeOfDay = useGameStore((s) => s.setTimeOfDay)
  const isHoverboardActive = useGameStore((s) => s.isHoverboardActive)
  const toggleHoverboard = useGameStore((s) => s.toggleHoverboard)
  const setViewMode = useGameStore((s) => s.setViewMode)

  const handleExitToPortfolio = () => {
    sound.playInteract()
    if (document.pointerLockElement) {
      document.exitPointerLock()
    }
    setActivePanel(null)
    setViewMode('portfolio')
  }

  const handleToggleSound = () => {
    const isMuted = sound.toggleMute()
    setMusicEnabled(!isMuted)
  }

  const handleCycleTime = () => {
    sound.playInteract()
    const next: Record<TimeOfDay, TimeOfDay> = {
      sunset: 'night',
      night: 'day',
      day: 'sunset',
    }
    setTimeOfDay(next[timeOfDay])
  }

  const handleNavClick = (id: string) => {
    sound.playInteract()
    setActivePanel(activePanel === id ? null : id)
  }

  const handleFastTravel = (e: React.MouseEvent, id: string) => {
    e.stopPropagation()
    sound.playInteract()
    const coords = ENTRANCE_COORDS[id]
    if (coords) {
      setTeleportTarget(coords)
    }
  }

  const renderNavButton = (loc: (typeof locations)[number]) => {
    const isActive = activePanel === loc.id
    const label = loc.name
      .replace('HEADQUARTERS', 'ABOUT')
      .replace('TECH LABORATORY', 'SKILLS')
      .replace('EXHIBITION HALL', 'PROJECTS')
      .replace('TROPHY GALLERY', 'ACHIEVEMENTS')
      .replace('COMM TOWER', 'CONTACT')
      .replace('AI NEURAL DOME', 'AI LAB')

    return (
      <div key={loc.id} className="relative group flex items-center">
        <button
          onClick={() => handleNavClick(loc.id)}
          className={`font-game font-semibold text-[11px] xl:text-xs tracking-wider uppercase px-2.5 xl:px-3 py-1.5 rounded-full transition-all cursor-pointer flex items-center gap-1.5 ${
            isActive
              ? 'bg-cyan-500 text-black shadow-[0_0_15px_rgba(0,212,255,0.4)]'
              : 'text-gray-300 hover:text-white hover:bg-white/5'
          }`}
        >
          <span>{loc.icon}</span>
          <span>{label}</span>
        </button>

        <button
          onClick={(e) => handleFastTravel(e, loc.id)}
          className="opacity-0 group-hover:opacity-100 transition-opacity ml-[-6px] mr-1 w-5 h-5 rounded-full bg-white/10 hover:bg-cyan-500 hover:text-black text-cyan-400 flex items-center justify-center text-[9px] cursor-pointer"
          title={`Warp character directly to ${label}`}
        >
          ⚡
        </button>
      </div>
    )
  }

  const renderNavBar = (extraClass: string) => (
    <nav
      className={`pointer-events-auto items-center gap-0.5 xl:gap-1 bg-[#0a0f24eb] border border-white/15 p-1.5 rounded-full shadow-[0_4px_24px_rgba(0,0,0,0.5)] ${extraClass}`}
    >
      {locations.slice(0, 3).map(renderNavButton)}

      {/* Centered S&AI Open-Source Column */}
      <button
        onClick={() => handleNavClick('opensource')}
        className={`font-game font-semibold text-[11px] xl:text-xs tracking-wider uppercase px-2.5 xl:px-3 py-1.5 rounded-full transition-all cursor-pointer flex items-center gap-1.5 ${
          activePanel === 'opensource'
            ? 'bg-emerald-400 text-black shadow-[0_0_15px_rgba(16,185,129,0.5)]'
            : 'text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 hover:text-white hover:bg-emerald-500/20'
        }`}
        title="S&AI Open-Source Contributions (#81-#90)"
      >
        <span>🌿</span>
        <span>S&amp;AI</span>
      </button>

      {locations.slice(3).map(renderNavButton)}
    </nav>
  )

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-4 sm:p-6 text-white select-none">
      {/* ── TOP HEADER & SECTION NAVIGATION ── */}
      <div className="flex flex-col gap-2.5 w-full">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full gap-4">
          {/* Top Left: Back to Portfolio + Developer Profile Badge */}
          <div className="pointer-events-auto flex flex-wrap items-center gap-2.5">
            <motion.button
              onClick={handleExitToPortfolio}
              className="px-3.5 py-2 rounded-full bg-gradient-to-r from-[#0ea5e9] to-[#6366f1] hover:brightness-110 text-white font-sans font-semibold text-xs tracking-wide flex items-center gap-1.5 shadow-[0_4px_18px_rgba(14,165,233,0.35)] cursor-pointer transition-all"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              title="Return to Readable Academic Portfolio"
            >
              <span>&larr;</span>
              <span>Readable Portfolio</span>
            </motion.button>

            <motion.div
              className="flex items-center gap-3.5 bg-[#0a0f24eb] border border-white/15 px-4 py-2 rounded-full shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#0284c7] via-[#06b6d4] to-[#8b5cf6] flex items-center justify-center font-game font-bold text-xs text-white shadow-[0_0_12px_rgba(0,212,255,0.4)]">
                RS
              </div>

              <div>
                <div className="font-game font-bold text-sm sm:text-base tracking-wide text-white flex items-center gap-2">
                  Rishab Shekhawat
                  <span className="font-mono text-[10px] bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded-full border border-cyan-500/20">
                    3D FEATURE
                  </span>
                </div>
                <div className="font-sans text-[11px] text-gray-400 hidden sm:flex items-center gap-2">
                  <span>Open-World Explorer</span>
                  <span>&bull;</span>
                  <span className="text-emerald-400 text-[10px] flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    NST PUNE
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Inline Nav on Ultra-Wide Screens */}
          {renderNavBar('hidden 2xl:flex')}

          {/* Top Right: Controls (with MiniMap clearance) */}
          <div className="flex items-center gap-1.5 self-end md:self-auto pointer-events-auto mr-0 md:mr-36">
            <motion.button
              onClick={() => {
                sound.playInteract()
                toggleHoverboard()
              }}
              className={`px-3 py-2 rounded-full text-xs font-mono font-semibold flex items-center gap-1.5 cursor-pointer transition-all border ${
                isHoverboardActive
                  ? 'bg-cyan-500 text-black border-cyan-400 shadow-[0_0_15px_rgba(0,212,255,0.5)]'
                  : 'bg-[#0a0f24eb] border-white/15 text-gray-300 hover:text-white hover:border-cyan-400/40'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Toggle Neon Hoverboard (15 m/s speed) [Shortcut: V]"
            >
              <span>🛹</span>
              <span className="hidden lg:inline">{isHoverboardActive ? 'BOARD ON' : 'HOVERBOARD [V]'}</span>
            </motion.button>

            <motion.button
              onClick={handleCycleTime}
              className="px-3 py-2 bg-[#0a0f24eb] border border-white/15 hover:border-cyan-400/40 rounded-full text-xs font-mono text-gray-300 hover:text-white flex items-center gap-1.5 cursor-pointer transition-all shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title={`Current Sky: ${timeOfDay.toUpperCase()} (Click to cycle)`}
            >
              <span>{timeOfDay === 'sunset' ? '🌅' : timeOfDay === 'night' ? '🌙' : '☀️'}</span>
              <span className="hidden lg:inline uppercase text-[11px]">{timeOfDay}</span>
            </motion.button>

            <motion.a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              download="Rishab_Shekhawat_Resume.pdf"
              className="px-3 py-2 bg-[#0a0f24eb] border border-white/15 hover:border-emerald-400/50 rounded-full text-xs font-mono text-emerald-400 hover:text-white flex items-center gap-1.5 cursor-pointer transition-all shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Download Verified Resume PDF"
            >
              <span>📄</span>
              <span className="hidden xl:inline text-[11px]">RESUME</span>
            </motion.a>

            <motion.button
              onClick={handleToggleSound}
              className="w-9 h-9 flex items-center justify-center bg-[#0a0f24eb] border border-white/15 hover:border-cyan-400/50 rounded-full cursor-pointer transition-all shadow-[0_4px_20px_rgba(0,0,0,0.4)] text-cyan-400 text-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title={musicEnabled ? 'Mute Ambient Audio' : 'Unmute Ambient Audio'}
            >
              {musicEnabled ? '🔊' : '🔇'}
            </motion.button>

            <motion.button
              onClick={() => setShowSettings(!showSettings)}
              className="w-9 h-9 flex items-center justify-center bg-[#0a0f24eb] border border-white/15 hover:border-cyan-400/50 rounded-full cursor-pointer transition-all shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Display Quality Settings"
            >
              <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </motion.button>
          </div>
        </div>

        {/* Centered Section Nav Dock on Standard Laptop / Desktop Viewports (768px - 1535px) */}
        <div className="hidden md:flex 2xl:hidden justify-center w-full md:pr-28 lg:pr-0">
          {renderNavBar('flex flex-wrap justify-center')}
        </div>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-3">
        <div className="flex md:hidden pointer-events-auto items-center gap-1 bg-[#0a0f24eb] border border-white/15 p-1.5 rounded-full overflow-x-auto max-w-full">
          {locations.slice(0, 3).map((loc) => (
            <button
              key={loc.id}
              onClick={() => handleNavClick(loc.id)}
              className={`font-game text-xs px-2.5 py-1.5 rounded-full cursor-pointer whitespace-nowrap ${
                activePanel === loc.id ? 'bg-cyan-500 text-black font-bold' : 'text-gray-300'
              }`}
            >
              {loc.id.toUpperCase()}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('opensource')}
            className={`font-game text-xs px-2.5 py-1.5 rounded-full cursor-pointer whitespace-nowrap ${
              activePanel === 'opensource' ? 'bg-emerald-400 text-black font-bold' : 'text-emerald-300'
            }`}
          >
            S&amp;AI
          </button>
          {locations.slice(3).map((loc) => (
            <button
              key={loc.id}
              onClick={() => handleNavClick(loc.id)}
              className={`font-game text-xs px-2.5 py-1.5 rounded-full cursor-pointer whitespace-nowrap ${
                activePanel === loc.id ? 'bg-cyan-500 text-black font-bold' : 'text-gray-300'
              }`}
            >
              {loc.id.toUpperCase()}
            </button>
          ))}
        </div>

        <motion.div
          className="hidden sm:flex pointer-events-auto items-center gap-3 text-xs font-mono bg-[#0a0f24eb] border border-white/15 px-5 py-2.5 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.6)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {isPointerLocked ? (
            <span className="flex items-center gap-2 text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <strong className="text-white font-semibold">FREE-LOOK ACTIVE</strong>
              <span className="text-gray-400">(Move mouse to orbit &bull; Press ESC to release)</span>
            </span>
          ) : (
            <span className="flex items-center gap-2 text-gray-300">
              <span className="text-cyan-400 font-bold">🖱️</span>
              <span>
                <strong className="text-white font-semibold">Click screen</strong> for free-look or{' '}
                <strong className="text-white font-semibold">drag</strong> to orbit
              </span>
            </span>
          )}

          <span className="text-gray-600">&bull;</span>
          <span className="flex items-center gap-1 text-gray-300">
            <strong className="text-white font-semibold">V</strong>{' '}
            {isHoverboardActive ? 'Dismount Board' : 'Hoverboard (15m/s)'}
          </span>
          <span className="text-gray-600">&bull;</span>
          <span className="flex items-center gap-1 text-gray-300">
            <strong className="text-white font-semibold">WASD</strong> Move
          </span>
          <span className="text-gray-600">&bull;</span>
          <span className="flex items-center gap-1 text-gray-300">
            <strong className="text-white font-semibold">Shift</strong> Sprint
          </span>
          <span className="text-gray-600">&bull;</span>
          <span className="flex items-center gap-1 text-gray-300">
            <strong className="text-white font-semibold">Space</strong> Jump
          </span>
        </motion.div>
      </div>
    </div>
  )
}
