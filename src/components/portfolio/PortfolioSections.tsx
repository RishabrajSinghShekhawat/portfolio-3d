import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  KEY_STRENGTHS,
  PROFILE_INFO,
  PROJECTS_DATA,
  ProjectData,
  SAI_CONTRIBUTIONS,
  SKILL_CATEGORIES,
  SkillItem,
} from '../../data/portfolioData'
import { SectionHeading, TiltCard } from './MotionPrimitives'

const PR_FILTERS = ['ALL', 'AI & VISION', 'TESTING & CONTRACTS', 'BENCHMARKS & CLI'] as const
const PROJECT_FILTERS = ['ALL', 'AI / ML', 'CREATIVE WEB'] as const

const REPO_URL = 'https://github.com/S-AI-Projects/Amazing-Python-Scripts'
const PR_AUTHOR_URL = `${REPO_URL}/pulls/RishabrajSinghShekhawat`
const FORK_URL = 'https://github.com/RishabrajSinghShekhawat/Amazing-Python-Scripts'

function SkillIcon({ type }: { type: SkillItem['iconKey'] }) {
  const paths: Record<SkillItem['iconKey'], string> = {
    ai: 'M12 2L15 8.5L22 9.5L17 14.5L18.2 21.5L12 18L5.8 21.5L7 14.5L2 9.5L9 8.5L12 2Z',
    ml: 'M4 18V6M4 18H20M8 14L11 9L14 12L19 6',
    prompt: 'M8 9H16M8 13H13M5 4H19C20.1 4 21 4.9 21 6V16C21 17.1 20.1 18 19 18H9L4 21V6C4 4.9 4.9 4 5 4Z',
    python: 'M9 4H15V9H9V4ZM9 15H15V20H9V15ZM4 9H9V15H4V9ZM15 9H20V15H15V9Z',
    js: 'M7 8L3 12L7 16M17 8L21 12L17 16M13 6L11 18',
    web: 'M3 5H21V19H3V5ZM3 9H21M9 9V19',
    dsa: 'M12 4V8M6 16V12H18V16M6 16A2 2 0 106 20A2 2 0 106 16ZM18 16A2 2 0 1018 20A2 2 0 1018 16ZM12 4A2 2 0 1012 8A2 2 0 1012 4Z',
    git: 'M6 5V19M18 9V15M6 15C6 12 18 12 18 9M6 5A2 2 0 106 9A2 2 0 106 5ZM18 15A2 2 0 1018 19A2 2 0 1018 15Z',
    comms: 'M12 3C7 3 3 6.5 3 10.8C3 13.4 4.5 15.7 6.8 17.1L5.8 21L9.8 18.8C10.5 18.9 11.2 19 12 19C17 19 21 15.5 21 11.2C21 6.5 17 3 12 3Z',
    lead: 'M12 3L14.5 8L20 8.8L16 12.6L17 18L12 15.4L7 18L8 12.6L4 8.8L9.5 8L12 3Z',
  }

  return (
    <svg
      className="w-4 h-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[type]} />
    </svg>
  )
}

function ProjectThumbnail({ theme }: { theme: ProjectData['visualTheme'] }) {
  if (theme === 'llm') {
    return (
      <div className="relative h-40 w-full rounded-xl overflow-hidden bg-gradient-to-br from-[#0c192b] via-[#07111e] to-[#0a1a24] border border-white/[0.07] mb-5 flex items-center justify-center">
        <svg viewBox="0 0 320 140" className="w-full h-full opacity-90">
          <defs>
            <linearGradient id="llmGlow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          {[45, 95, 145, 195, 245, 275].map((x, idx) => (
            <g key={x}>
              <line x1={x} y1="30" x2={320 - x} y2="110" stroke="url(#llmGlow)" strokeWidth="1" strokeOpacity="0.45" />
              <circle cx={x} cy="30" r="4.5" fill={idx % 2 === 0 ? '#5eead4' : '#cbd5e1'} />
              <circle cx={x} cy="110" r="4" fill={idx % 2 === 1 ? '#fbbf24' : '#2dd4bf'} />
            </g>
          ))}
          <rect x="108" y="54" width="104" height="32" rx="8" fill="#07111f" stroke="#2dd4bf" strokeOpacity="0.55" />
          <text x="160" y="74" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="monospace">
            ATTENTION Q·Kᵀ
          </text>
        </svg>
      </div>
    )
  }

  if (theme === 'nexus') {
    return (
      <div className="relative h-40 w-full rounded-xl overflow-hidden bg-gradient-to-br from-[#0e1526] via-[#080f1e] to-[#17162b] border border-white/[0.07] mb-5 flex items-center justify-center">
        <svg viewBox="0 0 320 140" className="w-full h-full opacity-90">
          <circle cx="160" cy="70" r="46" fill="none" stroke="#94a3b8" strokeOpacity="0.2" strokeDasharray="4 4" />
          <circle cx="160" cy="70" r="24" fill="none" stroke="#fbbf24" strokeOpacity="0.55" />
          {[
            [68, 42],
            [252, 40],
            [74, 102],
            [248, 104],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <line x1="160" y1="70" x2={cx} y2={cy} stroke="#5eead4" strokeOpacity="0.35" strokeWidth="1.2" />
              <circle cx={cx} cy={cy} r="5" fill="#94a3b8" />
            </g>
          ))}
          <circle cx="160" cy="70" r="9" fill="#fbbf24" fillOpacity="0.85" />
        </svg>
      </div>
    )
  }

  return (
    <div className="relative h-40 w-full rounded-xl overflow-hidden bg-gradient-to-br from-[#071522] via-[#070e1c] to-[#122436] border border-white/[0.07] mb-5 flex items-center justify-center">
      <svg viewBox="0 0 320 140" className="w-full h-full">
        <ellipse cx="160" cy="72" rx="86" ry="18" fill="#182b3b" stroke="#2dd4bf" strokeOpacity="0.45" />
        <polygon points="88,76 232,76 168,124 146,120" fill="#101c2e" />
        <rect x="190" y="72" width="18" height="58" fill="#2dd4bf" fillOpacity="0.38" />
        <circle cx="240" cy="36" r="14" fill="#fbbf24" fillOpacity="0.22" />
        <circle cx="132" cy="48" r="14" fill="#2dd4bf" fillOpacity="0.35" />
      </svg>
    </div>
  )
}

export default function PortfolioSections({ onLaunchGame }: { onLaunchGame: () => void }) {
  const [projectFilter, setProjectFilter] = useState<(typeof PROJECT_FILTERS)[number]>('ALL')
  const [prFilter, setPrFilter] = useState<(typeof PR_FILTERS)[number]>('ALL')

  const visibleProjects =
    projectFilter === 'ALL'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === projectFilter)

  const visiblePRs =
    prFilter === 'ALL'
      ? SAI_CONTRIBUTIONS
      : SAI_CONTRIBUTIONS.filter((pr) => pr.group === prFilter)

  return (
    <>
      {/* ── CHAPTER 01: ABOUT & ACADEMIC IDENTITY ── */}
      <section id="about" className="py-20 sm:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            chapter="Chapter 01 — Identity"
            title="Engineering Curiosity Guided by Discipline"
            subtitle="First-year Computer Science student bridging core software fundamentals, Artificial Intelligence studies, open-source Python contributions, and leadership."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 sanctuary-card rounded-3xl p-7 sm:p-9 space-y-5"
            >
              <div className="font-mono text-xs uppercase tracking-widest text-teal-300">
                Career Objective &amp; Perspective
              </div>
              <p className="text-base sm:text-[17px] text-slate-200 leading-relaxed">
                {PROFILE_INFO.summary}
              </p>
              <p className="text-[15px] text-slate-300/90 leading-relaxed">
                {PROFILE_INFO.secondarySummary} Whether dissecting transformer attention heads, authoring pytest contract suites for open-source Python repositories, or mentoring house cohorts, my focus remains clarity, rigor, and steady growth.
              </p>

              <div className="pt-3 flex flex-wrap gap-2">
                {KEY_STRENGTHS.map((strength) => (
                  <span
                    key={strength}
                    className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] text-xs font-medium text-slate-200"
                  >
                    {strength}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-5 sanctuary-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="font-mono text-xs uppercase tracking-widest text-amber-300">
                  Core Coordinates
                </div>
                <div className="space-y-3.5 text-sm">
                  <div className="pb-3 border-b border-white/[0.07]">
                    <div className="font-mono text-[11px] text-slate-400 uppercase">Current Study</div>
                    <div className="text-slate-100 font-medium mt-0.5">{PROFILE_INFO.institution}</div>
                  </div>
                  <div className="pb-3 border-b border-white/[0.07]">
                    <div className="font-mono text-[11px] text-slate-400 uppercase">Global Track</div>
                    <div className="text-amber-200 font-medium mt-0.5">
                      AIESEC AI Internship @ AAST, Cairo (June 2027)
                    </div>
                  </div>
                  <div className="pb-3 border-b border-white/[0.07]">
                    <div className="font-mono text-[11px] text-slate-400 uppercase">High School</div>
                    <div className="text-slate-100 font-medium mt-0.5">{PROFILE_INFO.highSchool}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] text-slate-400 uppercase">Direct Contact</div>
                    <a
                      href={`mailto:${PROFILE_INFO.email}`}
                      className="text-teal-300 hover:text-teal-200 break-all font-medium"
                    >
                      {PROFILE_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="sanctuary-divider max-w-6xl mx-auto" />

      {/* ── CHAPTER 02: SKILLS & TECHNOLOGIES ── */}
      <section id="skills" className="py-20 sm:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            chapter="Chapter 02 — Capabilities"
            title="Technologies &amp; Verified Skills"
            subtitle="Interactive skill architecture grounded exclusively in verified academic study, Python open-source pull requests, and shipped web repositories."
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((category, catIdx) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: catIdx * 0.08 }}
              >
                <TiltCard className="sanctuary-card rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between hover:border-teal-300/35 transition-colors">
                  <div>
                    <div className="pb-4 mb-5 border-b border-white/[0.08]">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: category.accent }}
                        />
                        <h3 className="font-display font-bold text-lg text-white leading-snug">
                          {category.category}
                        </h3>
                      </div>
                      <p className="text-xs text-slate-400 mt-1.5">{category.subtitle}</p>
                    </div>

                    <div className="space-y-5">
                      {category.skills.map((skill, idx) => (
                        <div key={skill.name} className="group">
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <div className="flex items-center gap-2 text-slate-100 font-medium text-sm">
                              <span style={{ color: category.accent }}>
                                <SkillIcon type={skill.iconKey} />
                              </span>
                              <span>{skill.name}</span>
                            </div>
                            <span
                              className="font-mono text-[11px] font-semibold shrink-0"
                              style={{ color: category.accent }}
                            >
                              {skill.level}%
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed mb-2">
                            {skill.desc}
                          </p>
                          <div className="h-1.5 rounded-full bg-slate-900/90 border border-white/[0.06] overflow-hidden">
                            <motion.div
                              className="h-full rounded-full"
                              style={{ backgroundColor: category.accent }}
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true, amount: 0.1 }}
                              transition={{
                                duration: 0.85,
                                delay: idx * 0.06,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="sanctuary-divider max-w-6xl mx-auto" />

      {/* ── CHAPTER 03: FEATURED ENGINEERING PROJECTS ── */}
      <section id="projects" className="py-20 sm:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              chapter="Chapter 03 — Selected Works"
              title="Featured AI &amp; Software Builds"
              subtitle="Personal repositories built to demystify transformer architectures, accelerate research synthesis, and craft interactive 3D web experiences."
            />

            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#09101f]/80 border border-white/[0.09] self-start md:self-auto mb-2 md:mb-10">
              {PROJECT_FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setProjectFilter(f)}
                  className={`relative px-3.5 py-1.5 rounded-full font-mono text-[11px] font-semibold cursor-pointer transition-colors ${
                    projectFilter === f ? 'text-slate-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {projectFilter === f && (
                    <motion.span
                      layoutId="projectTabActive"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-teal-300 -z-10"
                    />
                  )}
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <TiltCard className="sanctuary-card rounded-3xl p-6 h-full flex flex-col justify-between hover:border-teal-300/40 transition-colors">
                  <div>
                    <ProjectThumbnail theme={project.visualTheme} />

                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-mono text-[10px] tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-teal-400/10 text-teal-200 border border-teal-300/25">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="font-mono text-[10px] text-amber-300/90 uppercase tracking-wider">
                          Featured
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-bold text-xl text-white leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs text-teal-200/85 mt-1 mb-3 font-medium">
                      {project.tagline}
                    </p>
                    <p className="text-sm text-slate-300/90 leading-relaxed mb-5">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[10px] px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] flex items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 text-center py-2.5 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] text-white font-medium text-xs transition-colors"
                    >
                      GitHub Repo &#8599;
                    </a>
                    {project.id === 'portfolio-3d' ? (
                      <button
                        type="button"
                        onClick={onLaunchGame}
                        className="flex-1 text-center py-2.5 px-3 rounded-xl bg-teal-300/15 border border-teal-300/35 hover:bg-teal-300 hover:text-slate-950 text-teal-200 font-semibold text-xs cursor-pointer transition-colors"
                      >
                        🎮 Play 3D Game
                      </button>
                    ) : (
                      project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 text-center py-2.5 px-3 rounded-xl bg-teal-300/15 border border-teal-300/35 hover:bg-teal-300 hover:text-slate-950 text-teal-200 font-semibold text-xs transition-colors"
                        >
                          Live View &#8599;
                        </a>
                      )
                    )}
                  </div>
                </TiltCard>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <div className="sanctuary-divider max-w-6xl mx-auto" />

      {/* ── CHAPTER 04 (CENTERPIECE): DEDICATED S&AI OPEN-SOURCE CONTRIBUTIONS ── */}
      <section id="opensource" className="py-20 sm:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            chapter="Chapter 04 — Open Source"
            title="🌿 S&amp;AI Open-Source Contributions"
            subtitle="Separate dedicated 10-Pull-Request series (#81–#90) submitted to S-AI-Projects/Amazing-Python-Scripts covering neural networks, OpenCV pose verification, unit contracts, and benchmarks."
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            className="sanctuary-card rounded-3xl p-6 sm:p-7 mb-8 border-teal-300/25 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-teal-400/15 text-teal-200 border border-teal-300/35 font-semibold">
                  S-AI-Projects / Amazing-Python-Scripts
                </span>
                <span className="font-mono text-xs text-slate-300">
                  PRs #81–#90 &bull; Series R29-T041 – R29-T050
                </span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                Verified upstream pull requests improving worked neural network examples, deterministic OpenCV coordinate validation, unit contracts, and algorithmic scaling measurement.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={PR_AUTHOR_URL}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-full bg-teal-300 hover:bg-teal-200 text-slate-950 font-semibold text-xs transition-colors"
              >
                Open PRs on GitHub &#8599;
              </a>
              <a
                href={FORK_URL}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-full bg-white/[0.04] border border-teal-300/30 hover:border-teal-300/60 text-teal-200 font-medium text-xs transition-colors"
              >
                View Forked Repo &#8599;
              </a>
            </div>
          </motion.div>

          <div className="flex flex-wrap items-center gap-2 mb-6">
            {PR_FILTERS.map((tab) => {
              const count =
                tab === 'ALL'
                  ? SAI_CONTRIBUTIONS.length
                  : SAI_CONTRIBUTIONS.filter((c) => c.group === tab).length
              return (
                <button
                  key={tab}
                  onClick={() => setPrFilter(tab)}
                  className={`relative px-4 py-2 rounded-full font-mono text-xs font-semibold cursor-pointer transition-colors ${
                    prFilter === tab
                      ? 'text-slate-950'
                      : 'text-slate-300 hover:text-white bg-white/[0.03] border border-white/[0.08]'
                  }`}
                >
                  {prFilter === tab && (
                    <motion.span
                      layoutId="saiFilterActive"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-teal-300 -z-10"
                    />
                  )}
                  {tab} ({count})
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visiblePRs.map((pr, idx) => (
              <motion.a
                key={pr.number}
                href={pr.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.24) }}
                whileHover={{ y: -3 }}
                className="group sanctuary-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 hover:border-teal-300/45 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-teal-400/15 text-teal-200 border border-teal-300/35">
                      PR #{pr.number}
                    </span>
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-white/[0.05] text-slate-200 border border-white/[0.08]">
                      {pr.task}
                    </span>
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-white/[0.03] text-slate-300">
                      {pr.area}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-amber-300 shrink-0 font-semibold">
                    {pr.status}
                  </span>
                </div>

                <h3 className="text-[15px] font-semibold text-slate-100 group-hover:text-teal-200 transition-colors leading-snug">
                  {pr.title}
                </h3>

                <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-white/[0.07]">
                  <span className="font-mono">{pr.date}</span>
                  <span className="font-mono text-teal-300 group-hover:translate-x-0.5 transition-transform">
                    Inspect Pull Request &#8599;
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <div className="sanctuary-divider max-w-6xl mx-auto" />
    </>
  )
}
