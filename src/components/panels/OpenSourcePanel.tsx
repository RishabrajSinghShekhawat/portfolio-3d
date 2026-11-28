import { useState } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '../../stores/gameStore'

interface SAIContribution {
  number: number
  task: string
  title: string
  area: string
  group: 'AI & VISION' | 'TESTING & CONTRACTS' | 'BENCHMARKS & CLI'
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
    group: 'TESTING & CONTRACTS',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/90',
  },
  {
    number: 89,
    task: 'R29-T049',
    title: 'Measure Search File scaling',
    area: 'Benchmarking',
    group: 'BENCHMARKS & CLI',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/89',
  },
  {
    number: 88,
    task: 'R29-T048',
    title: 'Cover TODO CLI empty-list behavior',
    area: 'CLI Testing',
    group: 'BENCHMARKS & CLI',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/88',
  },
  {
    number: 87,
    task: 'R29-T047',
    title: 'Publish NeuralNetwork worked example',
    area: 'AI / Neural Nets',
    group: 'AI & VISION',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/87',
  },
  {
    number: 86,
    task: 'R29-T046',
    title: 'Simplify elapsed-time calculation in Torrent to Drive Downloader',
    area: 'Automation',
    group: 'BENCHMARKS & CLI',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/86',
  },
  {
    number: 85,
    task: 'R29-T045',
    title: 'Make change_wall verification repeatable',
    area: 'Reliability',
    group: 'TESTING & CONTRACTS',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/85',
  },
  {
    number: 84,
    task: 'R29-T044',
    title: 'Test Rock-paper-scissors winner invariant',
    area: 'Invariant Tests',
    group: 'TESTING & CONTRACTS',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/84',
  },
  {
    number: 83,
    task: 'R29-T043',
    title: 'Cross-check Pose Estimation Using OpenCV coordinates',
    area: 'OpenCV / Vision',
    group: 'AI & VISION',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/83',
  },
  {
    number: 82,
    task: 'R29-T042',
    title: 'Define supported boundaries for Real Estate Webscrapper',
    area: 'Web Scraping',
    group: 'BENCHMARKS & CLI',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/82',
  },
  {
    number: 81,
    task: 'R29-T041',
    title: 'Lock down the contract of gen (passowrd_gen.py)',
    area: 'Contract Tests',
    group: 'TESTING & CONTRACTS',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/81',
  },
]

export default function OpenSourcePanel() {
  const setActivePanel = useGameStore((s) => s.setActivePanel)
  const [groupFilter, setGroupFilter] = useState<
    'ALL' | 'AI & VISION' | 'TESTING & CONTRACTS' | 'BENCHMARKS & CLI'
  >('ALL')

  const filtered =
    groupFilter === 'ALL'
      ? SAI_CONTRIBUTIONS
      : SAI_CONTRIBUTIONS.filter((pr) => pr.group === groupFilter)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md select-none">
      <motion.div
        className="cyber-panel p-6 sm:p-8 max-w-4xl w-full rounded-sm text-white relative shadow-[0_0_50px_rgba(16,185,129,0.25)] max-h-[90vh] overflow-y-auto scrollbar-cyber"
        initial={{ scale: 0.92, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 20 }}
        transition={{ duration: 0.25 }}
      >
        <button
          onClick={() => setActivePanel(null)}
          className="absolute top-6 right-6 text-gray-400 hover:text-white font-mono text-xl cursor-pointer transition-colors"
          title="Close Panel"
        >
          ✕
        </button>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-800 mb-6 gap-4 pr-8">
          <div className="flex items-center gap-3">
            <div className="w-3.5 h-3.5 bg-[#10b981] rounded-xs shadow-[0_0_10px_#10b981]" />
            <div>
              <h2 className="font-game font-bold text-2xl sm:text-3xl text-[#34d399] tracking-wider">
                S&amp;AI OPEN-SOURCE CONTRIBUTIONS
              </h2>
              <p className="font-mono text-xs text-gray-400 tracking-widest uppercase">
                // S-AI-PROJECTS / AMAZING-PYTHON-SCRIPTS &bull; GITHUB PRs #81–#90
              </p>
            </div>
          </div>

          <a
            href="https://github.com/S-AI-Projects/Amazing-Python-Scripts/pulls?q=is%3Apr+author%3ARishabrajSinghShekhawat"
            target="_blank"
            rel="noreferrer"
            className="self-start sm:self-auto px-4 py-2 rounded-sm bg-emerald-500/15 hover:bg-emerald-500 hover:text-black border border-emerald-500/40 text-emerald-300 font-mono text-xs font-bold transition-all"
          >
            OPEN ON GITHUB ↗
          </a>
        </div>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
          <div className="p-3 bg-[#0b132980] border border-emerald-500/25 rounded-sm text-center">
            <div className="font-mono text-[10px] text-gray-400 uppercase mb-0.5">ORGANIZATION</div>
            <div className="font-game font-bold text-sm text-emerald-300">S-AI-Projects</div>
          </div>
          <div className="p-3 bg-[#0b132980] border border-emerald-500/25 rounded-sm text-center">
            <div className="font-mono text-[10px] text-gray-400 uppercase mb-0.5">PULL REQUESTS</div>
            <div className="font-game font-bold text-sm text-cyan-300">10 (#81–#90)</div>
          </div>
          <div className="p-3 bg-[#0b132980] border border-emerald-500/25 rounded-sm text-center">
            <div className="font-mono text-[10px] text-gray-400 uppercase mb-0.5">CORE STACK</div>
            <div className="font-game font-bold text-sm text-purple-300">Python &bull; OpenCV</div>
          </div>
          <div className="p-3 bg-[#0b132980] border border-emerald-500/25 rounded-sm text-center">
            <div className="font-mono text-[10px] text-gray-400 uppercase mb-0.5">CONTRIBUTOR</div>
            <div className="font-game font-bold text-xs sm:text-sm text-white truncate">
              @RishabrajSinghShekhawat
            </div>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap gap-2 mb-5">
          {(['ALL', 'AI & VISION', 'TESTING & CONTRACTS', 'BENCHMARKS & CLI'] as const).map(
            (cat) => (
              <button
                key={cat}
                onClick={() => setGroupFilter(cat)}
                className={`font-mono text-xs px-3 py-1.5 rounded transition-colors cursor-pointer ${
                  groupFilter === cat
                    ? 'bg-[#10b981] text-black font-bold'
                    : 'bg-[#0b1329] text-gray-400 border border-gray-800 hover:border-gray-600'
                }`}
              >
                {cat}
              </button>
            )
          )}
        </div>

        {/* PR Contributions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
          {filtered.map((pr) => (
            <a
              key={pr.number}
              href={pr.url}
              target="_blank"
              rel="noreferrer"
              className="p-4 bg-[#0b132990] hover:bg-[#111c3a] border border-emerald-500/25 hover:border-emerald-400 rounded-sm transition-all flex items-start justify-between gap-3 group"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5 font-mono text-[10px]">
                  <span className="text-emerald-400 font-bold">PR #{pr.number}</span>
                  <span className="text-gray-600">&bull;</span>
                  <span className="text-cyan-300">{pr.task}</span>
                  <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-gray-300">
                    {pr.area}
                  </span>
                </div>
                <div className="font-game font-semibold text-sm sm:text-base text-white group-hover:text-emerald-300 transition-colors leading-snug mb-1">
                  {pr.title}
                </div>
                <div className="font-mono text-[10px] text-gray-500">
                  S-AI-Projects/Amazing-Python-Scripts &bull; {pr.date}
                </div>
              </div>

              <div className="shrink-0 flex flex-col items-end gap-1.5 font-mono text-[10px]">
                <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  {pr.status}
                </span>
                <span className="text-gray-400 group-hover:text-emerald-300">VIEW ↗</span>
              </div>
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap justify-between items-center gap-3 pt-4 border-t border-gray-800">
          <a
            href="https://github.com/RishabrajSinghShekhawat/Amazing-Python-Scripts"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 bg-[#0b1329] border border-gray-700 hover:border-emerald-400 text-gray-200 hover:text-emerald-300 rounded-sm font-mono text-xs transition-colors"
          >
            VIEW FORKED REPOSITORY ↗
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
