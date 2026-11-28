import { motion } from 'framer-motion'
import { useGameStore } from '../stores/gameStore'
import { sound } from '../systems/soundSystem'

export default function WelcomeScreen() {
  const setPhase = useGameStore((s) => s.setPhase)
  const locations = useGameStore((s) => s.locations)
  const setActivePanel = useGameStore((s) => s.setActivePanel)

  const handleEnter = () => {
    sound.startAmbient()
    sound.playInteract()
    setPhase('playing')
  }

  const handleQuickJump = (id: string) => {
    handleEnter()
    setTimeout(() => {
      setActivePanel(id)
    }, 200)
  }

  return (
    <div className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-gradient-to-b from-[#060814fa] via-[#0b1329f5] to-[#060814fa] text-white select-none px-6">
      {/* Subtle Architectural Corner Accents */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t border-l border-white/20" />
      <div className="absolute top-8 right-8 w-16 h-16 border-t border-r border-white/20" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-b border-l border-white/20" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b border-r border-white/20" />

      <motion.div
        className="flex flex-col items-center text-center max-w-3xl"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
      >
        {/* Category Header */}
        <motion.div
          className="font-mono text-xs tracking-[0.3em] text-cyan-400 uppercase mb-3 flex items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.7 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          INTERACTIVE 3D DEVELOPER SHOWROOM
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          className="font-game text-5xl sm:text-7xl md:text-8xl font-black tracking-wider uppercase mb-3 bg-clip-text text-transparent bg-gradient-to-b from-white via-gray-100 to-gray-400 drop-shadow-[0_4px_30px_rgba(0,0,0,0.8)]"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          RISHAB SHEKHAWAT
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="font-game text-lg sm:text-2xl text-cyan-400 font-semibold tracking-widest uppercase mb-6 drop-shadow-[0_0_15px_rgba(0,212,255,0.4)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.8 }}
        >
          Developer &bull; Creator &bull; Problem Solver
        </motion.p>

        {/* Specialization Tags */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-gray-300 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full">Artificial Intelligence</span>
          <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full">Machine Learning</span>
          <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full">Systems Architecture</span>
          <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full">3D Real-Time Web</span>
        </motion.div>

        {/* Primary Action Button */}
        <motion.button
          onClick={handleEnter}
          className="cyber-button text-lg sm:text-xl px-12 py-3.5 cursor-pointer shadow-[0_0_35px_rgba(0,212,255,0.35)]"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
        >
          ENTER 3D WORLD
        </motion.button>

        {/* Quick Jump Links for Rapid Review */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-2 mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <span className="text-[11px] font-mono text-gray-400 mr-1">QUICK NAV:</span>
          {locations.slice(0, 3).map((loc) => {
            const label = loc.name
              .replace('TECH LABORATORY', 'SKILLS')
              .replace('EXHIBITION HALL', 'PROJECTS')

            return (
              <button
                key={loc.id}
                onClick={() => handleQuickJump(loc.id)}
                className="px-3 py-1 bg-white/5 hover:bg-cyan-500/20 hover:text-cyan-400 border border-white/10 hover:border-cyan-500/40 rounded-full text-xs font-mono text-gray-300 transition-all cursor-pointer"
              >
                {label}
              </button>
            )
          })}
          <button
            onClick={() => handleQuickJump('opensource')}
            className="px-3 py-1 bg-emerald-500/10 hover:bg-emerald-500/25 hover:text-emerald-300 border border-emerald-500/30 rounded-full text-xs font-mono text-emerald-300 transition-all cursor-pointer"
          >
            S&amp;AI
          </button>
          {locations.slice(3).map((loc) => {
            const label = loc.name
              .replace('TROPHY GALLERY', 'ACHIEVEMENTS')
              .replace('COMM TOWER', 'CONTACT')
              .replace('AI NEURAL DOME', 'AI LAB')

            return (
              <button
                key={loc.id}
                onClick={() => handleQuickJump(loc.id)}
                className="px-3 py-1 bg-white/5 hover:bg-cyan-500/20 hover:text-cyan-400 border border-white/10 hover:border-cyan-500/40 rounded-full text-xs font-mono text-gray-300 transition-all cursor-pointer"
              >
                {label}
              </button>
            )
          })}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            download="Rishab_Shekhawat_Resume.pdf"
            className="px-3 py-1 bg-emerald-500/10 hover:bg-emerald-500/25 border border-emerald-500/30 rounded-full text-xs font-mono text-emerald-400 transition-all cursor-pointer flex items-center gap-1"
          >
            <span>📄</span>
            <span>RESUME</span>
          </a>
        </motion.div>

        {/* Interaction Hint */}
        <motion.p
          className="mt-6 text-xs font-sans text-gray-500 tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.7 }}
        >
          Move with WASD &bull; Look with Mouse &bull; Shift to sprint &bull; Fast-travel via minimap
        </motion.p>
      </motion.div>
    </div>
  )
}
