import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  KEY_STRENGTHS,
  PROFILE_INFO,
  PROJECTS_DATA,
  SAI_CONTRIBUTIONS,
  SKILL_CATEGORIES,
} from '../../data/portfolioData'

interface PortfolioSectionsProps {
  onLaunchGame: () => void
}

const PR_FILTERS = ['ALL', 'AI & VISION', 'TESTING & CONTRACTS', 'BENCHMARKS & CLI'] as const
const PROJECT_FILTERS = ['ALL', 'AI/ML', 'WEB/3D'] as const

const REPO_URL = 'https://github.com/S-AI-Projects/Amazing-Python-Scripts'
const PR_AUTHOR_URL = `${REPO_URL}/pulls/RishabrajSinghShekhawat`
const FORK_URL = 'https://github.com/RishabrajSinghShekhawat/Amazing-Python-Scripts'

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  accentClass = 'text-cyan-400',
}: {
  eyebrow: string
  title: string
  subtitle?: string
  accentClass?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 max-w-3xl"
    >
      <div className={`font-mono text-xs tracking-widest uppercase mb-2 ${accentClass}`}>
        {eyebrow}
      </div>
      <h2 className="font-game font-bold text-3xl sm:text-4xl text-white tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-[15px] sm:text-base text-slate-300 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}

export default function PortfolioSections({ onLaunchGame }: PortfolioSectionsProps) {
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
      {/* ── ABOUT & ACADEMIC BACKGROUND ── */}
      <section id="about" className="py-16 sm:py-20 border-b border-slate-800/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="01 • Academic & Leadership Overview"
            title="About & Educational Path"
            subtitle="Grounded in Computer Science fundamentals, practical AI exploration, and disciplined student leadership."
            accentClass="text-sky-400"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl bg-[#0b1329]/85 border border-slate-800 p-6 sm:p-7 space-y-5"
            >
              <div className="font-mono text-xs uppercase tracking-wider text-sky-400">
                Education &amp; Global Selection
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-900/75 border border-slate-800/80">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-game font-bold text-lg text-white">
                      {PROFILE_INFO.institution}
                    </h3>
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                      Current Undergraduate
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 mt-1">
                    {PROFILE_INFO.year} &bull; {PROFILE_INFO.role}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/75 border border-slate-800/80">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-game font-bold text-lg text-white">
                      {PROFILE_INFO.highSchool}
                    </h3>
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300">
                      High School
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 mt-1">
                    {PROFILE_INFO.highSchoolDetail} &bull; House Captain &amp; Senate Responsibilities
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-amber-300">
                    International AI Selection
                  </div>
                  <p className="text-sm text-slate-100 font-medium mt-1">
                    {PROFILE_INFO.internshipHighlight}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="rounded-2xl bg-[#0b1329]/85 border border-slate-800 p-6 sm:p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                  Academic Disposition &amp; Key Strengths
                </div>
                <p className="text-[15px] text-slate-300 leading-relaxed">
                  Focused on bridging strong theoretical CS foundations with clean engineering habits: deterministic unit tests, reproducible benchmarks, well-structured Python tooling, and approachable AI education interfaces.
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {KEY_STRENGTHS.map((strength, idx) => (
                    <motion.span
                      key={strength}
                      initial={{ opacity: 0, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.25, delay: idx * 0.04 }}
                      className="px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-700 text-xs font-medium text-slate-200"
                    >
                      {strength}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="font-mono text-[11px] text-slate-400 uppercase">Email</div>
                  <a
                    href={`mailto:${PROFILE_INFO.email}`}
                    className="text-sky-300 hover:text-sky-200 break-all text-xs sm:text-sm"
                  >
                    {PROFILE_INFO.email}
                  </a>
                </div>
                <div>
                  <div className="font-mono text-[11px] text-slate-400 uppercase">Phone</div>
                  <a
                    href={`tel:${PROFILE_INFO.phoneHref}`}
                    className="text-emerald-300 hover:text-emerald-200 text-xs sm:text-sm"
                  >
                    {PROFILE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SKILLS MATRIX (3 FOCUSED CATEGORIES ONLY) ── */}
      <section id="skills" className="py-16 sm:py-20 border-b border-slate-800/60 bg-[#070b18]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="02 • Core Capabilities"
            title="AI, Computer Science & Leadership Skills"
            subtitle="Focused competencies across Generative AI workflows, foundational programming, and English communication."
            accentClass="text-violet-400"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((group, catIdx) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: catIdx * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl bg-[#0b1329]/90 border border-slate-800 hover:border-slate-700 p-6 flex flex-col justify-between transition-colors shadow-[0_12px_32px_rgba(0,0,0,0.3)]"
              >
                <div>
                  <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-slate-800">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: group.accent }}
                    />
                    <h3 className="font-game font-bold text-lg text-white leading-snug">
                      {group.category}
                    </h3>
                  </div>

                  <div className="space-y-5">
                    {group.skills.map((skill, idx) => (
                      <div key={skill.name}>
                        <div className="flex items-baseline justify-between gap-2 mb-1">
                          <span className="font-medium text-sm text-slate-100">{skill.name}</span>
                          <span
                            className="font-mono text-xs font-bold shrink-0"
                            style={{ color: group.accent }}
                          >
                            {skill.level}%
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed mb-2">
                          {skill.desc}
                        </p>
                        <div className="h-2 rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundColor: group.accent }}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{
                              duration: 0.8,
                              delay: idx * 0.07,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED ENGINEERING PROJECTS (SEPARATE FROM S&AI) ── */}
      <section id="projects" className="py-16 sm:py-20 border-b border-slate-800/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="03 • Engineering Portfolio"
              title="Featured AI & Software Projects"
              subtitle="Personal repositories built to explain AI architectures, synthesize knowledge, and explore interactive 3D graphics."
              accentClass="text-orange-400"
            />

            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-900 border border-slate-800 self-start md:self-auto mb-2 md:mb-10">
              {PROJECT_FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setProjectFilter(f)}
                  className={`relative px-3.5 py-1.5 rounded-lg font-mono text-xs font-semibold cursor-pointer transition-colors ${
                    projectFilter === f ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {projectFilter === f && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-orange-500/20 border border-orange-500/40 -z-10"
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
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl bg-[#0b1329]/90 border border-slate-800 hover:border-orange-400/50 p-6 flex flex-col justify-between transition-colors shadow-[0_12px_32px_rgba(0,0,0,0.3)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-orange-500/15 text-orange-300 border border-orange-500/30 uppercase">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="font-mono text-[11px] text-amber-300">★ Featured</span>
                    )}
                  </div>

                  <h3 className="font-game font-bold text-xl text-white leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs text-sky-300/90 mt-1 mb-3 font-medium">
                    {project.tagline}
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed mb-5">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs transition-colors"
                  >
                    GitHub Code &#8599;
                  </a>
                  {project.demoUrl === '#' ? (
                    <button
                      onClick={onLaunchGame}
                      className="flex-1 text-center py-2.5 px-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:brightness-110 text-white font-semibold text-xs cursor-pointer transition-all"
                    >
                      🎮 Launch 3D Game
                    </button>
                  ) : (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 text-center py-2.5 px-3 rounded-xl bg-orange-500/15 border border-orange-500/35 hover:bg-orange-500 hover:text-slate-950 text-orange-300 font-semibold text-xs transition-colors"
                    >
                      Repository &#8599;
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ── DEDICATED CENTERPIECE SECTION: S&AI OPEN-SOURCE CONTRIBUTIONS ── */}
      <section
        id="opensource"
        className="py-16 sm:py-20 border-b border-slate-800/60 bg-gradient-to-b from-[#07131c] to-[#060914]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="04 • Verified GitHub Open Source"
            title="🌿 S&AI Open-Source Contributions"
            subtitle="Dedicated 10-Pull-Request engineering series (#81–#90) submitted to S-AI-Projects/Amazing-Python-Scripts covering neural networks, OpenCV pose verification, contract tests, and CLI benchmarks."
            accentClass="text-emerald-400"
          />

          {/* Repository Summary & GitHub Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            className="rounded-2xl bg-[#071d22]/85 border border-emerald-500/30 p-6 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-semibold">
                  S-AI-Projects / Amazing-Python-Scripts
                </span>
                <span className="font-mono text-xs text-slate-300">
                  10 Pull Requests (#81–#90) &bull; Series R29-T041 – R29-T050
                </span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                Direct engineering contributions verified on GitHub with reproducible test suites, invariant contracts, OpenCV pose verification, worked Neural Network examples, and performance scaling benchmarks.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={PR_AUTHOR_URL}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs transition-colors"
              >
                Open All PRs on GitHub &#8599;
              </a>
              <a
                href={FORK_URL}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-slate-900 border border-emerald-500/35 hover:border-emerald-400 text-emerald-300 font-medium text-xs transition-colors"
              >
                View Forked Repo &#8599;
              </a>
            </div>
          </motion.div>

          {/* Animated Category Filters */}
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
                  className={`relative px-4 py-2 rounded-xl font-mono text-xs font-semibold cursor-pointer transition-colors ${
                    prFilter === tab ? 'text-slate-950' : 'text-slate-300 hover:text-white bg-slate-900/70 border border-slate-800'
                  }`}
                >
                  {prFilter === tab && (
                    <motion.span
                      layoutId="saiFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-emerald-400 -z-10"
                    />
                  )}
                  {tab} ({count})
                </button>
              )
            })}
          </div>

          {/* 2-Column Scannable PR Grid */}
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
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                whileHover={{ y: -3 }}
                className="group rounded-xl bg-[#0b1329]/85 border border-slate-800 hover:border-emerald-400/60 p-4 sm:p-5 flex flex-col justify-between gap-3 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/35">
                      PR #{pr.number}
                    </span>
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-900 text-sky-300 border border-slate-700">
                      {pr.task}
                    </span>
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-800/80 text-slate-300">
                      {pr.area}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-emerald-400 shrink-0 font-semibold">
                    {pr.status}
                  </span>
                </div>

                <h3 className="text-[15px] font-semibold text-slate-100 group-hover:text-emerald-300 transition-colors leading-snug">
                  {pr.title}
                </h3>

                <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/70">
                  <span className="font-mono">{pr.date}</span>
                  <span className="font-mono text-emerald-400 group-hover:translate-x-0.5 transition-transform">
                    Inspect Pull Request &#8599;
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
