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
  category: 'AI/ML' | 'WEB/3D' | 'OPEN SOURCE' | 'SYSTEMS'
  featured: boolean
}

interface SAIContribution {
  number: number
  task: string
  title: string
  area: string
  status: 'OPEN' | 'MERGED'
  date: string
  url: string
}

const SAI_CONTRIBUTIONS: SAIContribution[] = [
  {
    number: 90,
    task: 'R29-T050',
    title: 'Strengthen showCal tests',
    area: 'Unit Testing',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/90',
  },
  {
    number: 89,
    task: 'R29-T049',
    title: 'Measure Search File scaling',
    area: 'Benchmarking',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/89',
  },
  {
    number: 88,
    task: 'R29-T048',
    title: 'Cover TODO CLI empty-list behavior',
    area: 'CLI Testing',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/88',
  },
  {
    number: 87,
    task: 'R29-T047',
    title: 'Publish NeuralNetwork worked example',
    area: 'AI / Neural Nets',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/87',
  },
  {
    number: 86,
    task: 'R29-T046',
    title: 'Simplify elapsed-time calculation in Torrent to Drive Downloader',
    area: 'Automation',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/86',
  },
  {
    number: 85,
    task: 'R29-T045',
    title: 'Make change_wall verification repeatable',
    area: 'Reliability',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/85',
  },
  {
    number: 84,
    task: 'R29-T044',
    title: 'Test Rock-paper-scissors winner invariant',
    area: 'Invariant Tests',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/84',
  },
  {
    number: 83,
    task: 'R29-T043',
    title: 'Cross-check Pose Estimation Using OpenCV coordinates',
    area: 'OpenCV / Vision',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/83',
  },
  {
    number: 82,
    task: 'R29-T042',
    title: 'Define supported boundaries for Real Estate Webscrapper',
    area: 'Web Scraping',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/82',
  },
  {
    number: 81,
    task: 'R29-T041',
    title: 'Lock down the contract of gen (passowrd_gen.py)',
    area: 'Contract Tests',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/81',
  },
]

export default function ProjectsPanel() {
  const setActivePanel = useGameStore((s) => s.setActivePanel)
  const [filter, setFilter] = useState<'ALL' | 'OPEN SOURCE' | 'AI/ML' | 'WEB/3D' | 'SYSTEMS'>('ALL')
  const [showAllPRs, setShowAllPRs] = useState(false)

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
        'A fully playable 3D third-person open-world web application built with Three.js, React Three Fiber, Rapier physics, custom GLSL ocean/sky shaders, and procedural PBR facades.',
      techStack: ['Three.js', 'React Three Fiber', 'Rapier Physics', 'TypeScript', 'Tailwind CSS'],
      githubUrl: 'https://github.com/RishabrajSinghShekhawat/portfolio-3d',
      demoUrl: '#',
      category: 'WEB/3D',
      featured: true,
    },
    {
      id: 'sai-amazing-python-scripts',
      title: 'S&AI — Amazing-Python-Scripts (10 PRs)',
      tagline: 'Open-Source Contributions to S-AI-Projects/Amazing-Python-Scripts',
      description:
        'Submitted 10 engineering pull requests (#81–#90) to S-AI-Projects covering Neural Network worked examples, OpenCV Pose Estimation coordinate cross-checks, scaling benchmarks, contract validation, and automated test suites.',
      techStack: ['Python', 'OpenCV', 'Neural Networks', 'PyTest / Contracts', 'Git'],
      githubUrl: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pulls?q=is%3Apr+author%3ARishabrajSinghShekhawat',
      demoUrl: 'https://github.com/RishabrajSinghShekhawat/Amazing-Python-Scripts',
      category: 'OPEN SOURCE',
      featured: true,
    },
  ]

  const filteredProjects =
    filter === 'ALL' ? projects : projects.filter((p) => p.category === filter)
  const visiblePRs = showAllPRs ? SAI_CONTRIBUTIONS : SAI_CONTRIBUTIONS.slice(0, 4)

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
                EXHIBITION HALL &amp; PROJECTS
              </h2>
              <p className="font-mono text-xs text-gray-400 tracking-widest uppercase">
                // LOCATION 03 &bull; FEATURED BUILDS &amp; S&amp;AI OPEN SOURCE
              </p>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {(['ALL', 'OPEN SOURCE', 'AI/ML', 'WEB/3D', 'SYSTEMS'] as const).map((cat) => (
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

        {/* Verified S&AI Open-Source Contributions Log */}
        {(filter === 'ALL' || filter === 'OPEN SOURCE') && (
          <div className="mb-6 bg-gradient-to-br from-[#0b1329c0] via-[#12162e] to-[#0b1329c0] border border-[#10b98145] rounded-sm p-5 shadow-[0_0_24px_rgba(16,185,129,0.1)]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-gray-800/80">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 uppercase tracking-widest">
                    S&amp;AI OPEN SOURCE
                  </span>
                  <span className="font-mono text-[10px] text-cyan-300">
                    10 Pull Requests (#81–#90)
                  </span>
                </div>
                <h3 className="font-game font-bold text-lg sm:text-xl text-white">
                  S-AI-Projects / Amazing-Python-Scripts
                </h3>
                <p className="font-sans text-xs text-gray-400">
                  Verified GitHub contributions spanning Neural Network worked examples, OpenCV Pose Estimation, scaling benchmarks, and automated test suites.
                </p>
              </div>

              <a
                href="https://github.com/S-AI-Projects/Amazing-Python-Scripts/pulls?q=is%3Apr+author%3ARishabrajSinghShekhawat"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded bg-emerald-500/15 hover:bg-emerald-500 hover:text-black border border-emerald-500/40 text-emerald-300 font-mono text-xs font-semibold transition-all"
              >
                VIEW ALL PRs ON GITHUB ↗
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {visiblePRs.map((pr) => (
                <a
                  key={pr.number}
                  href={pr.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-[#060a17b0] hover:bg-[#0b1329] border border-gray-800 hover:border-emerald-400/60 rounded-sm transition-all flex items-start justify-between gap-2.5 group"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 mb-1 font-mono text-[10px]">
                      <span className="text-emerald-400 font-bold">#{pr.number}</span>
                      <span className="text-gray-500">&bull;</span>
                      <span className="text-cyan-300">{pr.task}</span>
                      <span className="px-1.5 py-0.2 bg-white/5 border border-white/10 rounded text-gray-300">
                        {pr.area}
                      </span>
                    </div>
                    <div className="font-sans font-semibold text-xs sm:text-sm text-gray-100 group-hover:text-emerald-300 transition-colors leading-snug">
                      {pr.title}
                    </div>
                  </div>
                  <div className="shrink-0 flex flex-col items-end gap-1 font-mono text-[9px]">
                    <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      {pr.status}
                    </span>
                    <span className="text-gray-500 group-hover:text-emerald-300">PR ↗</span>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-3 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllPRs((v) => !v)}
                className="font-mono text-xs px-4 py-1.5 rounded bg-[#060a17] border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/15 cursor-pointer transition-colors"
              >
                {showAllPRs
                  ? 'SHOW FEWER PRs ▲'
                  : `SHOW ALL ${SAI_CONTRIBUTIONS.length} S&AI PULL REQUESTS ▼`}
              </button>
            </div>
          </div>
        )}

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
                    VIEW REPO / FORK ↗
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
