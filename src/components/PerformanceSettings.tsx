import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore, QualitySetting } from '../stores/gameStore'

export default function PerformanceSettings() {
  const showSettings = useGameStore((s) => s.showSettings)
  const setShowSettings = useGameStore((s) => s.setShowSettings)
  const quality = useGameStore((s) => s.quality)
  const setQuality = useGameStore((s) => s.setQuality)

  const presets: { id: QualitySetting; label: string; desc: string }[] = [
    {
      id: 'low',
      label: 'PERFORMANCE',
      desc: 'Maximum FPS for mobile or battery mode. Shadows, bloom & ambient particles off.',
    },
    {
      id: 'medium',
      label: 'BALANCED',
      desc: 'Fast native WebGL rendering with IBL reflections, GPU particles & no shadow/bloom lag.',
    },
    {
      id: 'high',
      label: 'CINEMATIC',
      desc: 'Crisp shadows, selective mipmap bloom, sky beams & interactive physics blocks.',
    },
  ]

  return (
    <AnimatePresence>
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm select-none">
          <motion.div
            className="cyber-panel p-6 max-w-md w-full rounded-sm text-white relative shadow-[0_0_40px_rgba(0,212,255,0.2)]"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <div className="flex items-center justify-between pb-4 border-b border-gray-800 mb-6">
              <h2 className="font-game font-bold text-xl text-[#00d4ff] tracking-wider flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#00d4ff] rounded-xs" />
                SYSTEM & GRAPHICS
              </h2>
              <button
                onClick={() => setShowSettings(false)}
                className="text-gray-400 hover:text-white font-mono text-lg px-2 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 mb-6">
              <div className="font-mono text-xs text-gray-400 uppercase tracking-widest mb-2">
                Rendering Fidelity
              </div>
              {presets.map((p) => (
                <div
                  key={p.id}
                  onClick={() => setQuality(p.id, true)}
                  className={`p-3.5 rounded border cursor-pointer transition-all ${
                    quality === p.id
                      ? 'border-[#00d4ff] bg-[#00d4ff15] shadow-[0_0_15px_rgba(0,212,255,0.2)]'
                      : 'border-gray-800 bg-[#0a0f2450] hover:border-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-game font-bold tracking-wider text-sm text-white">
                      {p.label}
                    </span>
                    {quality === p.id && (
                      <span className="font-mono text-[10px] text-[#00d4ff] bg-[#00d4ff20] px-2 py-0.5 rounded">
                        ACTIVE
                      </span>
                    )}
                  </div>
                  <div className="font-sans text-xs text-gray-400">{p.desc}</div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-gray-800 flex justify-end">
              <button
                onClick={() => setShowSettings(false)}
                className="cyber-button text-sm px-6 py-2 cursor-pointer"
              >
                APPLY & CLOSE
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
