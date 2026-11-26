import { useState } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '../../stores/gameStore'

export interface ProjectData {
  id: string
  title: string
  tagline: string
  description: string
  techStack: string[]
  githubUrl: string
  demoUrl: string
  category: string
  featured: boolean
}

export default function ProjectsPanel() {
  const setActivePanel = useGameStore((s) => s.setActivePanel)
  const [filter, setFilter] = useState<'ALL' | 'AI/ML' | 'WEB/3D' | 'SYSTEMS'>('ALL')

  const projects: ProjectData[] = [
    {
      id: 'how-llms-work',
      title: 'How LLMs Work — Visual Masterclass',
      tagline: 'Interactive Large Language Model Architecture & Mechanics',
      description:
        'Interactive educational platform visualizing tokenization, attention mechanisms, vector embeddings, and transformer internals. Designed to help engineers understand foundational generative AI mechanics intuitively.',
      techStack: ['Python', 'TypeScript', 'React', 'Generative AI', 'Transformers'],
      githubUrl: 'https://github.com/RishabrajSinghShekhawat/how-llms-work',
      demoUrl: 'https://github.com/RishabrajSinghShekhawat/how-llms-work',
      category: 'AI/ML',
      featured: true,
    },
    {
      id: 'perplexity-nexus',
      title: 'Perplexity Nexus — Intelligent Knowledge Engine',
      tagline: 'Contextual Search & Real-Time AI Synthesis',
      description:
        'An AI-powered knowledge discovery and research workspace that synthesizes multi-source data, vector embeddings, and web intelligence for low-latency cognitive analysis.',
      techStack: ['Python', 'FastAPI', 'Vector Search', 'React', 'AI/ML'],
      githubUrl: 'https://github.com/RishabrajSinghShekhawat/perplexity-nexus',
      demoUrl: 'https://github.com/RishabrajSinghShekhawat/perplexity-nexus',
      category: 'AI/ML',
      featured: true,
    },
    {
      id: 'openworld-3d-portfolio',
      title: 'Open-World 3D Portfolio',
      tagline: 'Cinematic Game-Inspired Developer Experience',
      description:
        'A fully playable 3D third-person open-world web application built with Three.js, React Three Fiber, Rapier physics, and Tailwind CSS. Features procedural terrain, dynamic lighting, game HUD, minimap, and smooth mobile touch controls.',
      techStack: ['Three.js', 'React Three Fiber', 'Rapier Physics', 'TypeScript', 'Tailwind CSS'],
      githubUrl: 'https://github.com/RishabrajSinghShekhawat',
      demoUrl: '#',
      category: 'WEB/3D',
      featured: true,
    },
    {
      id: 'amazing-python-scripts',
      title: 'Automation & AI Utility Scripts Suite',
      tagline: 'Curated Python Toolkit from Basics to Advanced Systems',
      description:
        'Curated open-source collection of algorithmic automation tasks, machine learning scripts, data processing utilities, and developer workflow automations.',
      techStack: ['Python', 'Automation', 'Data Structures', 'Algorithms'],
      githubUrl: 'https://github.com/RishabrajSinghShekhawat/Amazing-Python-Scripts',
      demoUrl: 'https://github.com/RishabrajSinghShekhawat/Amazing-Python-Scripts',
      category: 'SYSTEMS',
      featured: false,
    },
  ]

  const filteredProjects =
    filter === 'ALL' ? projects : projects.filter((p) => p.category === filter)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md select-none">
      <motion.div
        className="cyber-panel p-6 sm:p-8 max-w-4xl w-full rounded-sm text-white relative shadow-[0_0_50px_rgba(249,115,22,0.25)] max-h-[90vh] overflow-y-auto scrollbar-cyber"
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
      >
        <button
          onClick={() => setActivePanel(null)}
          className="absolute top-6 right-6 text-gray-400 hover:text-white font-mono text-xl cursor-pointer transition-colors"
        >
          ✕
        </button>

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-800 mb-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-[#f97316] rounded-xs shadow-[0_0_8px_#f97316]" />
            <div>
              <h2 className="font-game font-bold text-2xl sm:text-3xl text-[#fb923c] tracking-wider">
                EXHIBITION HALL & PROJECTS
              </h2>
              <p className="font-mono text-xs text-gray-400 tracking-widest uppercase">
                // LOCATION 03 &bull; EXHIBITION BUILDING
              </p>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {(['ALL', 'AI/ML', 'WEB/3D', 'SYSTEMS'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`font-mono text-xs px-3 py-1 rounded transition-colors cursor-pointer ${
                  filter === cat
                    ? 'bg-[#f97316] text-black font-bold'
                    : 'bg-[#0b1329] text-gray-400 border border-gray-800 hover:border-gray-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProjects.map((p) => (
            <div
              key={p.id}
              className="bg-[#0b132990] border border-[#f9731630] hover:border-[#f97316] p-5 rounded-sm flex flex-col justify-between transition-all group hover:shadow-[0_0_20px_rgba(249,115,22,0.15)]"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] text-[#f97316] uppercase tracking-wider bg-[#f9731620] px-2 py-0.5 rounded border border-[#f9731640]">
                    {p.category}
                  </span>
                  {p.featured && (
                    <span className="font-mono text-[10px] text-[#facc15] tracking-widest">
                      ★ FEATURED
                    </span>
                  )}
                </div>

                <h3 className="font-game font-bold text-xl text-white group-hover:text-[#fb923c] transition-colors mb-1">
                  {p.title}
                </h3>
                <div className="font-sans text-xs text-gray-400 italic mb-3">
                  {p.tagline}
                </div>
                <p className="font-sans text-xs sm:text-sm text-gray-300 mb-4 leading-relaxed">
                  {p.description}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {p.techStack.map((t, idx) => (
                    <span
                      key={idx}
                      className="font-mono text-[10px] bg-[#060a17] text-gray-300 border border-gray-800 px-2 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-3 border-t border-gray-800/80">
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 text-center font-game font-bold text-xs py-2 px-3 bg-[#1e293b] hover:bg-[#334155] text-white rounded border border-gray-700 transition-colors"
                >
                  GITHUB CODE
                </a>
                {p.demoUrl === '#' ? (
                  <button
                    onClick={() => setActivePanel(null)}
                    className="flex-1 text-center font-game font-bold text-xs py-2 px-3 bg-[#f9731620] hover:bg-[#f97316] hover:text-black text-[#fb923c] rounded border border-[#f9731660] transition-colors cursor-pointer"
                  >
                    EXPLORE LIVE 3D WORLD
                  </button>
                ) : (
                  <a
                    href={p.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center font-game font-bold text-xs py-2 px-3 bg-[#f9731620] hover:bg-[#f97316] hover:text-black text-[#fb923c] rounded border border-[#f9731660] transition-colors"
                  >
                    VIEW REPOSITORY ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex justify-end pt-6 mt-6 border-t border-gray-800">
          <button
            onClick={() => setActivePanel(null)}
            className="cyber-button text-sm px-6 py-2.5 cursor-pointer"
          >
            RESUME EXPLORATION [ESC]
          </button>
        </div>
      </motion.div>
    </div>
  )
}
