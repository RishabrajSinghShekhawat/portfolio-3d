import { useState } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '../../stores/gameStore'

const KEY_STRENGTHS = [
  'Leadership',
  'Teamwork',
  'English Communication',
  'Discipline',
  'Adaptability',
  'Learning Mindset',
  'AI Interest',
]

export default function AboutPanel() {
  const setActivePanel = useGameStore((s) => s.setActivePanel)
  const [photoLoaded, setPhotoLoaded] = useState(true)

  const stats = [
    { label: 'SPECIALIZATION', value: 'AI & Machine Learning' },
    { label: 'INSTITUTION', value: 'NST Pune (1st Year)' },
    { label: 'UPCOMING ROLE', value: 'AI Intern • Cairo 2027' },
    { label: 'LOCATION', value: 'Pune, India' },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md select-none">
      <motion.div
        className="cyber-panel p-6 sm:p-8 max-w-2xl w-full rounded-sm text-white relative shadow-[0_0_50px_rgba(0,212,255,0.25)] max-h-[90vh] overflow-y-auto scrollbar-cyber"
        initial={{ scale: 0.92, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 20 }}
        transition={{ duration: 0.25 }}
      >
        {/* Close Button */}
        <button
          onClick={() => setActivePanel(null)}
          className="absolute top-6 right-6 text-gray-400 hover:text-white font-mono text-xl cursor-pointer transition-colors"
          title="Close Panel"
        >
          ✕
        </button>

        {/* Section Header */}
        <div className="flex items-center gap-3 pb-4 border-b border-gray-800 mb-6">
          <div className="w-3.5 h-3.5 bg-[#00d4ff] rounded-xs shadow-[0_0_10px_#00d4ff]" />
          <div>
            <h2 className="font-game font-bold text-2xl sm:text-3xl text-[#00d4ff] tracking-wider">
              WHO AM I?
            </h2>
            <p className="font-mono text-xs text-gray-400 tracking-widest uppercase">
              // LOCATION 01 &bull; HEADQUARTERS &amp; PROFILE
            </p>
          </div>
        </div>

        {/* Profile Card & Bio */}
        <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start mb-6">
          {/* Avatar Hologram Badge */}
          <div className="relative w-28 h-28 shrink-0 flex items-center justify-center bg-gradient-to-tr from-[#0284c7] via-[#38bdf8] to-[#818cf8] rounded-sm p-1 shadow-[0_0_20px_rgba(0,212,255,0.4)]">
            <div className="w-full h-full bg-[#060a17] flex flex-col items-center justify-center overflow-hidden">
              {photoLoaded ? (
                <img
                  src="/linkedin-photo.jpg"
                  alt="Rishabraj Singh Shekhawat"
                  className="w-full h-full object-cover"
                  onError={() => setPhotoLoaded(false)}
                />
              ) : (
                <>
                  <span className="font-game font-black text-4xl text-[#00d4ff] tracking-widest">
                    RS
                  </span>
                  <span className="font-mono text-[9px] text-gray-400 mt-1">NST PUNE</span>
                </>
              )}
            </div>
          </div>

          {/* Primary Statement */}
          <div className="space-y-3 text-center sm:text-left">
            <div>
              <h3 className="font-game text-xl sm:text-2xl font-bold text-white tracking-wide">
                Rishabraj Singh Shekhawat
              </h3>
              <p className="font-mono text-xs text-cyan-400">
                Computer Science &bull; Artificial Intelligence &amp; Generative AI
              </p>
            </div>
            <p className="font-sans text-gray-300 text-sm leading-relaxed">
              First-year Computer Science student at Newton School of Technology (NST Pune),{' '}
              <strong className="text-cyan-300 font-semibold">
                selected for an AI internship opportunity through AIESEC at AAST in Cairo, Egypt (June 2027)
              </strong>
              . Focused on Artificial Intelligence, Generative AI, Prompt Engineering, and practical AI applications.
            </p>
            <p className="font-sans text-gray-400 text-xs sm:text-sm leading-relaxed">
              Strong English communication, leadership, and teamwork mindset — eager to learn, contribute, and collaborate across diverse international engineering environments.
            </p>
          </div>
        </div>

        {/* Quick Attributes Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
          {stats.map((s, idx) => (
            <div
              key={idx}
              className="bg-[#0b132980] border border-[#00d4ff20] p-3 rounded-sm text-center"
            >
              <div className="font-mono text-[10px] text-gray-400 tracking-wider uppercase mb-1">
                {s.label}
              </div>
              <div className="font-game font-bold text-xs sm:text-sm text-[#00d4ff]">
                {s.value}
              </div>
            </div>
          ))}
        </div>

        {/* Education & Key Strengths */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
          <div className="p-3.5 bg-[#0b132970] border border-gray-800 rounded-sm">
            <div className="font-mono text-[10px] text-cyan-400 tracking-widest uppercase mb-2">
              EDUCATION
            </div>
            <div className="space-y-2 text-xs">
              <div>
                <div className="font-game font-bold text-white">Newton School of Technology</div>
                <div className="font-sans text-gray-400">Computer Science &bull; First Year</div>
              </div>
              <div>
                <div className="font-game font-bold text-white">Prince EduHub, Sikar, Rajasthan</div>
                <div className="font-sans text-gray-400">Senior Secondary Education &bull; High School</div>
              </div>
            </div>
          </div>

          <div className="p-3.5 bg-[#0b132970] border border-gray-800 rounded-sm">
            <div className="font-mono text-[10px] text-cyan-400 tracking-widest uppercase mb-2">
              KEY STRENGTHS
            </div>
            <div className="flex flex-wrap gap-1.5">
              {KEY_STRENGTHS.map((strength) => (
                <span
                  key={strength}
                  className="font-mono text-[10px] px-2 py-1 rounded bg-[#00d4ff15] border border-[#00d4ff30] text-cyan-200"
                >
                  {strength}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Direct Contact Bar */}
        <div className="p-4 bg-[#0b132950] border border-gray-800 rounded-sm mb-6 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-2 text-gray-300">
            <span>✉️ rishabshekhawat026@gmail.com</span>
            <span>&bull;</span>
            <span>📞 +91 6367808685</span>
            <span>&bull;</span>
            <a
              href="https://www.linkedin.com/in/rishabraj-singh-shekhawat-5a1a43408/"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-400 hover:underline"
            >
              LinkedIn ↗
            </a>
          </div>
          <button
            onClick={() => setActivePanel('contact')}
            className="text-[#00d4ff] hover:underline cursor-pointer flex items-center gap-1"
          >
            <span>OPEN CONTACT TOWER</span>
            <span>↗</span>
          </button>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap justify-between items-center gap-3 pt-4 border-t border-gray-800">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            download="Rishab_Shekhawat_Resume.pdf"
            className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500 hover:text-black rounded-sm font-mono text-xs flex items-center gap-2 transition-all cursor-pointer"
          >
            <span>📄</span>
            <span>DOWNLOAD RESUME [PDF]</span>
          </a>
          <button
            onClick={() => setActivePanel(null)}
            className="cyber-button text-sm px-6 py-2 cursor-pointer"
          >
            RESUME EXPLORATION [ESC]
          </button>
        </div>
      </motion.div>
    </div>
  )
}
