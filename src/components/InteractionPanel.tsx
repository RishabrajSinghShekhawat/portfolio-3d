import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '../stores/gameStore'
import { sound } from '../systems/soundSystem'

import AboutPanel from './panels/AboutPanel'
import SkillsPanel from './panels/SkillsPanel'
import ProjectsPanel from './panels/ProjectsPanel'
import OpenSourcePanel from './panels/OpenSourcePanel'
import AchievementsPanel from './panels/AchievementsPanel'
import ContactPanel from './panels/ContactPanel'
import NeuralPanel from './panels/NeuralPanel'

export default function InteractionPanel() {
  const nearbyLocation = useGameStore((s) => s.nearbyLocation)
  const activePanel = useGameStore((s) => s.activePanel)
  const setActivePanel = useGameStore((s) => s.setActivePanel)
  const completeMission = useGameStore((s) => s.completeMission)
  const discoverLocation = useGameStore((s) => s.discoverLocation)
  const isMobile = useGameStore((s) => s.isMobile)

  const handleOpen = () => {
    if (nearbyLocation) {
      sound.playInteract()
      setActivePanel(nearbyLocation.id)
      completeMission(nearbyLocation.id)
      discoverLocation(nearbyLocation.id)
    }
  }

  return (
    <>
      {/* Sleek Floating Location Arrival Card */}
      <AnimatePresence>
        {nearbyLocation && !activePanel && (
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="fixed bottom-20 left-1/2 transform -translate-x-1/2 z-30 pointer-events-auto cursor-pointer"
            onClick={handleOpen}
          >
            <div className="bg-[#0a0f24f2] border border-cyan-500/40 rounded-full shadow-[0_0_24px_rgba(0,212,255,0.25)] flex items-center gap-3.5 px-6 py-2.5 hover:border-cyan-400 transition-all group">
              <span className="text-xl">{nearbyLocation.icon}</span>

              <div className="flex flex-col">
                <span className="font-game font-bold text-sm sm:text-base text-white tracking-wide group-hover:text-cyan-400 transition-colors">
                  {nearbyLocation.name}
                </span>
                <span className="font-sans text-[11px] text-gray-400">
                  {isMobile ? 'Tap to view details' : 'Click or press E to view details'}
                </span>
              </div>

              <div className="w-7 h-7 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-mono text-xs font-bold border border-cyan-500/30 ml-2 group-hover:bg-cyan-500 group-hover:text-black transition-colors">
                &rarr;
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Modal Panel */}
      <AnimatePresence>
        {activePanel === 'about' && <AboutPanel key="about" />}
        {activePanel === 'skills' && <SkillsPanel key="skills" />}
        {activePanel === 'projects' && <ProjectsPanel key="projects" />}
        {activePanel === 'opensource' && <OpenSourcePanel key="opensource" />}
        {activePanel === 'achievements' && <AchievementsPanel key="achievements" />}
        {activePanel === 'contact' && <ContactPanel key="contact" />}
        {activePanel === 'neural' && <NeuralPanel key="neural" />}
      </AnimatePresence>
    </>
  )
}
