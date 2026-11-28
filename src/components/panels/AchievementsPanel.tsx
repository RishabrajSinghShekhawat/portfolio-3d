import { useState } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '../../stores/gameStore'

interface AchievementItem {
  title: string
  category: string
  icon: string
  desc: string
  highlight: string
  accent: string
  tier: string
}

export default function AchievementsPanel() {
  const setActivePanel = useGameStore((s) => s.setActivePanel)
  const [showFullPhoto, setShowFullPhoto] = useState(false)

  const summaryStats = [
    { label: 'GLOBAL AI SELECTION', value: 'Cairo 2027', color: 'text-cyan-400' },
    { label: 'NATIONAL KARATE', value: 'Silver + Bronze', color: 'text-amber-300' },
    { label: 'IIT MANDI', value: 'Himshikhar 🏆', color: 'text-yellow-400' },
    { label: 'LEADERSHIP', value: 'House Captain', color: 'text-emerald-400' },
  ]

  const achievements: AchievementItem[] = [
    {
      title: 'IIT Mandi Himshikhar 2026 — Parakram Champion',
      category: 'CAMPUS CHAMPIONSHIP • IIT MANDI',
      icon: '🏆',
      desc: 'Lifted championship silverware on stage during the IIT Mandi Himshikhar 2026 Certificate Distribution & Closing Ceremony, celebrating collective grit and victory at Parakram.',
      highlight: 'Gold Showcase',
      accent: 'from-[#facc15] to-[#f59e0b]',
      tier: 'CHAMPIONSHIP',
    },
    {
      title: 'Open National Karate Tournament — Silver & Bronze Medalist',
      category: 'NATIONAL ATHLETICS • COMBAT SPORTS',
      icon: '🥋',
      desc: 'Captured both Silver and Bronze medals on the national stage at the Open National Karate Tournament — forged through relentless training, precision, and composure under pressure.',
      highlight: '2× National Medals',
      accent: 'from-[#cbd5e1] to-[#d97706]',
      tier: 'SILVER & BRONZE',
    },
    {
      title: 'AIESEC Global AI Internship Selection — Cairo, Egypt',
      category: 'INTERNATIONAL TECH SELECTION • JUNE 2027',
      icon: '🌍',
      desc: 'Selected for an international Artificial Intelligence internship through AIESEC at the Arab Academy for Science, Technology & Maritime Transport (AAST) in Cairo, scheduled for June 2027.',
      highlight: 'AAST • Cairo 2027',
      accent: 'from-[#38bdf8] to-[#818cf8]',
      tier: 'GLOBAL SELECTION',
    },
    {
      title: 'House Captain — Architect of Team Morale',
      category: 'STUDENT LEADERSHIP • COORDINATION',
      icon: '👑',
      desc: 'Appointed House Captain to lead cohorts, rally teams across inter-house competitions, and translate shared goals into decisive collective momentum.',
      highlight: 'Captaincy Honor',
      accent: 'from-[#fbbf24] to-[#ea580c]',
      tier: 'LEADERSHIP',
    },
    {
      title: 'Student Senate & Hostel Coordination Lead',
      category: 'INSTITUTIONAL GOVERNANCE',
      icon: '🏛️',
      desc: 'Entrusted with Senate and hostel governance responsibilities — bridging communication between students and leadership while upholding discipline and campus harmony.',
      highlight: 'Student Senate',
      accent: 'from-[#34d399] to-[#059669]',
      tier: 'GOVERNANCE',
    },
    {
      title: 'AI Builder & Computer Science Journey — NST Pune',
      category: 'ACADEMIC MILESTONE • CS & AI',
      icon: '🚀',
      desc: 'Advancing from Prince EduHub (Sikar, Rajasthan) to First-Year Computer Science at Newton School of Technology, building Generative AI projects and contributing 10 open-source Pull Requests (#81–#90) to S-AI-Projects/Amazing-Python-Scripts.',
      highlight: 'NST Pune • 10 S&AI PRs',
      accent: 'from-[#c084fc] to-[#ec4899]',
      tier: 'INNOVATION',
    },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md select-none">
      <motion.div
        className="cyber-panel p-6 sm:p-8 max-w-4xl w-full rounded-sm text-white relative shadow-[0_0_50px_rgba(250,204,21,0.25)] max-h-[90vh] overflow-y-auto scrollbar-cyber"
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
      >
        <button
          onClick={() => setActivePanel(null)}
          className="absolute top-6 right-6 text-gray-400 hover:text-white font-mono text-xl cursor-pointer transition-colors"
          title="Close Panel"
        >
          ✕
        </button>

        {/* Section Header */}
        <div className="flex items-center gap-3 pb-4 border-b border-gray-800 mb-5">
          <div className="w-3.5 h-3.5 bg-[#facc15] rounded-xs shadow-[0_0_12px_#facc15]" />
          <div>
            <h2 className="font-game font-bold text-2xl sm:text-3xl text-[#facc15] tracking-wider">
              TROPHY GALLERY &amp; HALL OF HONORS
            </h2>
            <p className="font-mono text-xs text-gray-400 tracking-widest uppercase">
              // LOCATION 04 &bull; MEDALS, CHAMPIONSHIPS &amp; MILESTONES
            </p>
          </div>
        </div>

        {/* Pure Full-Width Visual Trophy Banner (zero text beside photo) */}
        <button
          type="button"
          onClick={() => setShowFullPhoto(true)}
          className="group relative w-full mb-5 rounded-sm overflow-hidden border border-[#facc1550] bg-[#060913] cursor-pointer shadow-[0_0_30px_rgba(250,204,21,0.16)] block"
          title="Click to view full-resolution photo"
        >
          {/* Ambient Blurred Echo Backdrop so portrait collage fills wide banner cleanly */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center scale-110 blur-2xl opacity-35"
            style={{ backgroundImage: "url('/trophy-banner.jpg')" }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#060913e8] via-transparent to-[#060913e8]"
          />

          {/* Centered Uncropped Trophy Ceremony Photo */}
          <div className="relative flex items-center justify-center py-2 px-4">
            <img
              src="/trophy-banner.jpg"
              alt="IIT Mandi Himshikhar 2026 Trophy Ceremony Banner"
              className="h-64 sm:h-72 w-auto max-w-full object-contain rounded-xs shadow-[0_0_25px_rgba(0,0,0,0.8)] transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>

          <span className="absolute bottom-2.5 right-3 px-2.5 py-1 rounded bg-black/75 border border-[#facc1550] font-mono text-[10px] text-[#fde047] opacity-80 group-hover:opacity-100 transition-opacity">
            ⤢ EXPAND
          </span>
        </button>

        {/* Quick Honors Telemetry Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6">
          {summaryStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#0b132990] border border-[#facc1525] px-3 py-2.5 rounded-sm text-center"
            >
              <div className="font-mono text-[9px] text-gray-400 tracking-widest uppercase mb-0.5">
                {stat.label}
              </div>
              <div className={`font-game font-bold text-xs sm:text-sm ${stat.color}`}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Creative 2-Column Hall of Honors Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((item, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden bg-[#0b132985] border border-[#facc1528] hover:border-[#facc15] p-5 rounded-sm flex flex-col justify-between transition-all group hover:shadow-[0_0_22px_rgba(250,204,21,0.14)]"
            >
              {/* Top Gradient Ribbon Accent */}
              <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${item.accent}`} />

              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-11 h-11 shrink-0 rounded-sm bg-[#facc1515] border border-[#facc1540] flex items-center justify-center text-2xl shadow-[0_0_12px_rgba(250,204,21,0.15)] group-hover:scale-105 transition-transform">
                    {item.icon}
                  </div>

                  <div className="flex flex-col items-end gap-1">
                    <span className="font-mono text-[9px] tracking-widest text-gray-400">
                      #{String(idx + 1).padStart(2, '0')} &bull; {item.tier}
                    </span>
                    <span className="font-mono text-[10px] bg-[#facc1520] text-[#fde047] px-2 py-0.5 rounded border border-[#facc1540]">
                      {item.highlight}
                    </span>
                  </div>
                </div>

                <h3 className="font-game font-bold text-base sm:text-lg text-white group-hover:text-[#fde047] transition-colors mb-1 leading-snug">
                  {item.title}
                </h3>

                <div className="font-mono text-[10px] text-amber-300/75 tracking-wider uppercase mb-2.5">
                  {item.category}
                </div>

                <p className="font-sans text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex justify-end pt-6 mt-6 border-t border-gray-800">
          <button
            onClick={() => setActivePanel(null)}
            className="cyber-button text-sm px-6 py-2.5 cursor-pointer"
          >
            RESUME EXPLORATION [ESC]
          </button>
        </div>
      </motion.div>

      {/* Enlarged Photo Lightbox */}
      {showFullPhoto && (
        <div
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setShowFullPhoto(false)}
        >
          <div className="relative max-h-[92vh] max-w-[92vw]" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowFullPhoto(false)}
              className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#0a0f24] border border-[#facc15] text-white font-mono text-sm flex items-center justify-center cursor-pointer"
              title="Close Photo"
            >
              ✕
            </button>
            <img
              src="/trophy-banner.jpg"
              alt="IIT Mandi Himshikhar 2026 Trophy Ceremony Full View"
              className="max-h-[88vh] max-w-full rounded border border-[#facc1560] object-contain shadow-[0_0_40px_rgba(250,204,21,0.3)]"
            />
          </div>
        </div>
      )}
    </div>
  )
}
