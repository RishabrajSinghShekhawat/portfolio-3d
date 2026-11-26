import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '../stores/gameStore'

export default function LoadingScreen() {
  const loadProgress = useGameStore((s) => s.loadProgress)
  const setPhase = useGameStore((s) => s.setPhase)

  useEffect(() => {
    if (loadProgress >= 100) {
      const timer = setTimeout(() => {
        setPhase('welcome')
      }, 600)
      return () => clearTimeout(timer)
    }
  }, [loadProgress, setPhase])

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060814] text-white select-none">
      {/* Background Matrix/Grid Overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle, #00d4ff 1px, transparent 1px), linear-gradient(to right, #00d4ff0a 1px, transparent 1px), linear-gradient(to bottom, #00d4ff0a 1px, transparent 1px)',
          backgroundSize: '40px 40px, 20px 20px, 20px 20px',
        }}
      />

      {/* Center Holographic Core Loading Indicator */}
      <motion.div
        className="relative z-10 flex flex-col items-center px-6 max-w-md w-full"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Animated Cyber Emblem */}
        <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
          <motion.div
            className="absolute inset-0 border-2 border-dashed border-[#00d4ff] rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute inset-2 border border-[#8b5cf6] rounded-full opacity-60"
            animate={{ rotate: -360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          />
          <div className="font-game font-bold text-3xl tracking-widest text-[#00d4ff] drop-shadow-[0_0_12px_#00d4ff]">
            RS
          </div>
        </div>

        {/* Status Line */}
        <div className="w-full flex justify-between items-center font-mono text-xs text-[#00d4ff] tracking-wider mb-2">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00d4ff] animate-ping" />
            INITIALIZING 3D WORLD
          </span>
          <span>{Math.round(loadProgress)}%</span>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full h-2.5 bg-[#0b1329] border border-[#00d4ff40] rounded-sm p-[2px] overflow-hidden shadow-[0_0_15px_rgba(0,212,255,0.2)]">
          <motion.div
            className="h-full bg-gradient-to-r from-[#00d4ff] via-[#8b5cf6] to-[#ec4899] rounded-sm"
            style={{ width: `${loadProgress}%` }}
            transition={{ ease: 'easeOut' }}
          />
        </div>

        {/* Subtitle Telemetry */}
        <div className="mt-4 font-mono text-[11px] text-gray-400 tracking-widest text-center uppercase">
          Procedural Terrain &bull; Dynamic Lighting &bull; Physics Engine
        </div>
      </motion.div>
    </div>
  )
}
