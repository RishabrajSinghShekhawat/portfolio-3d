import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ACHIEVEMENTS_DATA,
  ACHIEVEMENTS_SUMMARY,
  PROFILE_INFO,
} from '../../data/portfolioData'
import { SectionHeading } from './PortfolioSections'

interface PortfolioShowcaseRestProps {
  onLaunchGame: () => void
}

const AI_TOPICS = [
  {
    id: 'llm',
    label: 'Transformers & LLMs',
    heading: 'Large Language Model Internals & Attention',
    description:
      'Deep visual and architectural understanding of byte-pair tokenization, self-attention heads (Q, K, V projections), positional encodings, layer normalization, and next-token probability distributions.',
    bullets: [
      'Author of How LLMs Work — interactive transformer explainer repository',
      'Analyzes context-window scaling, temperature/top-p sampling, and KV cache bottlenecks',
      'Evaluates factual grounding using structured prompts and retrieval workflows',
    ],
    linkLabel: 'Open How LLMs Work Repo ↗',
    linkUrl: 'https://github.com/RishabrajSinghShekhawat/how-llms-work',
  },
  {
    id: 'prompts',
    label: 'Prompt & Agents',
    heading: 'Structured Prompt Engineering & AI Tooling',
    description:
      'Designing deterministic system instructions, few-shot specifications, schema-constrained outputs, and ReAct tool-calling pipelines for dependable engineering assistance.',
    bullets: [
      'Applies Chain-of-Thought decomposition and explicit failure-mode constraints',
      'Uses AI-assisted coding and verification loops while enforcing strict unit contracts',
      'Combines rapid synthesis with manual peer-grade code review',
    ],
  },
  {
    id: 'vision',
    label: 'Computer Vision',
    heading: 'OpenCV Coordinate Systems & Neural Nets',
    description:
      'Practical verification across neural network layers and computer vision pipelines, grounded by upstream Python open-source contributions.',
    bullets: [
      'Contributed worked NeuralNetwork examples (PR #87) explaining forward & backward passes',
      'Added deterministic coordinate invariant verification for OpenCV Pose Estimation (PR #83)',
      'Focuses on testable numerical bounds and edge-case frame geometry',
    ],
  },
  {
    id: 'systems',
    label: 'AI Workflows',
    heading: 'Knowledge Search & Practical Engineering',
    description:
      'Building reliable knowledge retrieval systems and benchmarked Python scripts ready for real-world deployment and academic reproducibility.',
    bullets: [
      'Built Perplexity Nexus workspace combining vector search with fast contextual synthesis',
      'Benchmarks algorithmic scaling behavior (PR #89 Search File timing & throughput)',
      'Enforces CLI contract tests (PR #88, PR #81) across open-source utilities',
    ],
  },
]

const GAME_HIGHLIGHTS = [
  { icon: '🏛️', title: '6 Interactive Pavilions', desc: 'Explore physical 3D hubs for About, Skills, Projects, Achievements, AI Lab, and Contact.' },
  { icon: '🛹', title: 'Neon Hoverboard (Press V)', desc: 'Glide across bridges and coastal terrain at high speed with dynamic trail physics.' },
  { icon: '🌅', title: 'Dynamic Sky Lighting', desc: 'Switch live between Sunset, Cyber Night, and Clear Daylight atmospheric shaders.' },
  { icon: '⚡', title: 'Instant Building Teleport', desc: 'Click lightning warp buttons on any HUD tab or enter doors directly via WASD.' },
]

export default function PortfolioShowcaseRest({ onLaunchGame }: PortfolioShowcaseRestProps) {
  const [bannerZoomed, setBannerZoomed] = useState(false)
  const [activeAiTab, setActiveAiTab] = useState(AI_TOPICS[0].id)
  const [copiedField, setCopiedField] = useState<string | null>(null)
  const [avatarMissing, setAvatarMissing] = useState(false)
  const [senderName, setSenderName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [messageText, setMessageText] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const currentTopic = AI_TOPICS.find((t) => t.id === activeAiTab) ?? AI_TOPICS[0]

  const copyValue = (key: string, value: string) => {
    navigator.clipboard.writeText(value)
    setCopiedField(key)
    setTimeout(() => setCopiedField(null), 2000)
  }

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim() || 'Academic / Hiring Reviewer'}`,
    )
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${messageText}`,
    )
    window.open(`mailto:${PROFILE_INFO.email}?subject=${subject}&body=${body}`, '_blank')
    setSubmitted(true)
    setSenderName('')
    setSenderEmail('')
    setMessageText('')
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <>
      {/* ── ACHIEVEMENTS & CENTERED TROPHY GALLERY ── */}
      <section id="achievements" className="py-16 sm:py-20 border-b border-slate-800/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="05 • Honors, Championships & Athletics"
            title="Hall of Achievements & Trophy Gallery"
            subtitle="Recognized across IIT Mandi campus competition, national martial arts championship, international AIESEC AI internship selection, and student governance."
            accentClass="text-amber-400"
          />

          {/* Centered Full-Width Trophy Banner — ZERO text placed beside the photo */}
          <motion.button
            type="button"
            onClick={() => setBannerZoomed(true)}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            whileHover={{ scale: 1.008 }}
            className="w-full relative rounded-2xl overflow-hidden border border-amber-400/35 bg-[#090e1c] mb-8 group cursor-pointer block focus:outline-none focus:ring-2 focus:ring-amber-400"
            title="Click to inspect full-resolution photo"
          >
            <img
              src="/trophy-banner.jpg"
              alt=""
              aria-hidden
              className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-30 scale-110 pointer-events-none"
            />
            <div className="relative z-10 w-full flex items-center justify-center py-3 sm:py-5 px-3 bg-gradient-to-b from-black/25 via-transparent to-black/35">
              <img
                src="/trophy-banner.jpg"
                alt="Rishabraj Singh Shekhawat IIT Mandi Himshikhar 2026 & Open National Karate Awards"
                className="max-h-[380px] sm:max-h-[480px] w-auto object-contain rounded-xl shadow-[0_14px_40px_rgba(0,0,0,0.7)] border border-white/10"
              />
            </div>
            <div className="absolute bottom-3 right-3 z-20 font-mono text-xs px-3 py-1 rounded-full bg-black/75 border border-amber-400/40 text-amber-300 opacity-90 group-hover:opacity-100 transition-opacity">
              🔍 Click to enlarge photo
            </div>
          </motion.button>

          {/* Summary Highlight Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-8">
            {ACHIEVEMENTS_SUMMARY.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: idx * 0.06 }}
                className="rounded-xl bg-[#0b1329]/85 border border-slate-800 p-4 text-center"
              >
                <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {item.label}
                </div>
                <div className={`font-game font-bold text-lg sm:text-xl mt-1 ${item.color}`}>
                  {item.value}
                </div>
              </motion.div>
            ))}
          </div>

          {/* 6 Detailed Honors Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ACHIEVEMENTS_DATA.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.06, 0.25) }}
                whileHover={{ y: -4 }}
                className="rounded-2xl bg-[#0b1329]/90 border border-slate-800 hover:border-amber-400/45 p-5 sm:p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="text-3xl leading-none">{item.icon}</span>
                    <span
                      className={`font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-gradient-to-r ${item.accent} text-slate-950 uppercase`}
                    >
                      {item.tier}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-amber-300/90 mb-1">
                    {item.category}
                  </div>
                  <h3 className="font-game font-bold text-lg text-white leading-snug mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Milestone</span>
                  <span className="text-amber-300 font-semibold">{item.highlight}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTERACTIVE 3D OPEN-WORLD GAME FEATURE SHOWCASE ── */}
      <section
        id="game-feature"
        className="py-16 sm:py-20 border-b border-slate-800/60 bg-gradient-to-r from-[#071128] via-[#09142f] to-[#0b0f26]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl border border-cyan-500/35 bg-[#0a1228]/90 p-6 sm:p-10 shadow-[0_24px_60px_rgba(6,182,212,0.12)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/35 font-mono text-xs text-cyan-300 uppercase tracking-wider">
                  <span>🎮</span>
                  <span>Interactive Portfolio Feature</span>
                </div>
                <h2 className="font-game font-bold text-3xl sm:text-4xl text-white tracking-tight">
                  Explore My 3D Open-World Portfolio Game
                </h2>
                <p className="text-[15px] sm:text-base text-slate-300 leading-relaxed">
                  Alongside this clean academic reader view, you can launch a full WebGL Three.js &amp; Rapier physics island directly inside the browser. Walk or glide on a hoverboard across interactive portfolio monuments, inspect sky shaders, and return here with one click.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <motion.button
                    onClick={onLaunchGame}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-600 text-slate-950 font-game font-bold text-base tracking-wide shadow-[0_8px_28px_rgba(34,211,238,0.35)] hover:brightness-110 cursor-pointer transition-all"
                  >
                    🎮 PLAY 3D OPEN-WORLD FEATURE
                  </motion.button>
                  <span className="font-mono text-xs text-slate-400">
                    Loads WebGL engine on demand &bull; Return to Reader anytime
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {GAME_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl bg-slate-900/80 border border-slate-800 p-4 space-y-1.5"
                  >
                    <div className="text-xl">{item.icon}</div>
                    <h3 className="font-game font-bold text-sm text-white">{item.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── AI RESEARCH & SYSTEMS LAB ── */}
      <section id="neural" className="py-16 sm:py-20 border-b border-slate-800/60 bg-[#070b18]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="06 • Technical Study & Exploration"
            title="AI Research & Systems Lab"
            subtitle="Interactive breakdown of my primary focus areas across LLM internals, prompt tooling, OpenCV computer vision, and applied workflows."
            accentClass="text-fuchsia-400"
          />

          <div className="flex flex-wrap gap-2 mb-6">
            {AI_TOPICS.map((topic) => (
              <button
                key={topic.id}
                onClick={() => setActiveAiTab(topic.id)}
                className={`relative px-4 py-2 rounded-xl font-mono text-xs font-semibold cursor-pointer transition-colors ${
                  activeAiTab === topic.id
                    ? 'text-white'
                    : 'text-slate-300 bg-slate-900/70 border border-slate-800 hover:text-white'
                }`}
              >
                {activeAiTab === topic.id && (
                  <motion.span
                    layoutId="aiLabTabPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-fuchsia-500/25 border border-fuchsia-400/50 -z-10"
                  />
                )}
                {topic.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentTopic.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl bg-[#0b1329]/90 border border-slate-800 p-6 sm:p-8 space-y-4"
            >
              <h3 className="font-game font-bold text-2xl text-white">{currentTopic.heading}</h3>
              <p className="text-[15px] text-slate-300 leading-relaxed max-w-3xl">
                {currentTopic.description}
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                {currentTopic.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-sm text-slate-200 leading-relaxed"
                  >
                    <span className="text-fuchsia-400 font-mono mr-1.5">&rarr;</span>
                    {bullet}
                  </li>
                ))}
              </ul>
              {currentTopic.linkUrl && (
                <div className="pt-2">
                  <a
                    href={currentTopic.linkUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-fuchsia-500/15 border border-fuchsia-400/40 text-fuchsia-300 hover:bg-fuchsia-500/25 text-xs font-mono font-semibold"
                  >
                    {currentTopic.linkLabel}
                  </a>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── FACULTY & RECRUITER CONTACT + FOOTER ── */}
      <section id="contact" className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="07 • Direct Correspondence"
            title="Academic, Internship & Project Contact"
            subtitle="Open to faculty mentorship, AI engineering research, AIESEC global tech collaboration, and software opportunities."
            accentClass="text-cyan-400"
          />

          {/* LinkedIn Spotlight Card */}
          <div className="rounded-2xl bg-gradient-to-r from-[#0c1d38] via-[#0c152d] to-[#121633] border border-sky-500/35 p-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              {!avatarMissing ? (
                <img
                  src="/linkedin-photo.jpg"
                  alt={PROFILE_INFO.fullName}
                  onError={() => setAvatarMissing(true)}
                  className="w-14 h-14 rounded-full object-cover border-2 border-sky-400 shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#0a66c2] to-[#38bdf8] flex items-center justify-center font-game font-bold text-xl text-white shrink-0">
                  {PROFILE_INFO.monogram}
                </div>
              )}
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
                  LinkedIn Profile
                </div>
                <div className="font-game font-bold text-xl text-white">
                  {PROFILE_INFO.fullName}
                </div>
                <div className="font-mono text-xs text-slate-300 break-all">
                  {PROFILE_INFO.linkedinSlug}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => copyValue('linkedin', PROFILE_INFO.linkedinUrl)}
                className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-sky-400 text-xs font-mono text-slate-200 cursor-pointer"
              >
                {copiedField === 'linkedin' ? '✓ URL Copied' : 'Copy Profile URL'}
              </button>
              <a
                href={PROFILE_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-[#0a66c2] hover:bg-[#004182] text-white text-xs font-semibold transition-colors"
              >
                Connect on LinkedIn &#8599;
              </a>
            </div>
          </div>

          {/* 4-Card Contact Details + Direct Composer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="rounded-xl bg-[#0b1329]/85 border border-slate-800 p-4 flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-[11px] text-slate-400 uppercase">Email</div>
                  <div className="text-sm font-medium text-white break-all">{PROFILE_INFO.email}</div>
                </div>
                <button
                  onClick={() => copyValue('email', PROFILE_INFO.email)}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-sky-300 cursor-pointer shrink-0"
                >
                  {copiedField === 'email' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="rounded-xl bg-[#0b1329]/85 border border-slate-800 p-4 flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-[11px] text-slate-400 uppercase">Phone / WhatsApp</div>
                  <a
                    href={`tel:${PROFILE_INFO.phoneHref}`}
                    className="text-sm font-medium text-emerald-300 hover:text-emerald-200"
                  >
                    {PROFILE_INFO.phoneDisplay}
                  </a>
                </div>
                <button
                  onClick={() => copyValue('phone', PROFILE_INFO.phoneDisplay)}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-emerald-300 cursor-pointer shrink-0"
                >
                  {copiedField === 'phone' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <a
                href={PROFILE_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-[#0b1329]/85 border border-slate-800 hover:border-violet-400/50 p-4 block transition-colors"
              >
                <div className="font-mono text-[11px] text-slate-400 uppercase">GitHub</div>
                <div className="text-sm font-medium text-violet-300">
                  @{PROFILE_INFO.githubHandle} &#8599;
                </div>
              </a>

              <div className="rounded-xl bg-[#0b1329]/85 border border-slate-800 p-4">
                <div className="font-mono text-[11px] text-slate-400 uppercase">Campus Location</div>
                <div className="text-sm font-medium text-white">
                  {PROFILE_INFO.institution} &bull; {PROFILE_INFO.location}
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmitForm}
              className="lg:col-span-7 rounded-2xl bg-[#0b1329]/85 border border-slate-800 p-6 space-y-4"
            >
              <div className="font-game font-bold text-xl text-white">Send Direct Email Note</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[11px] text-slate-400 uppercase mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Prof. Name / Reviewer"
                    className="w-full rounded-xl bg-slate-900 border border-slate-700 focus:border-cyan-400 px-3.5 py-2.5 text-sm text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] text-slate-400 uppercase mb-1">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="faculty@university.edu"
                    className="w-full rounded-xl bg-slate-900 border border-slate-700 focus:border-cyan-400 px-3.5 py-2.5 text-sm text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[11px] text-slate-400 uppercase mb-1">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Write your feedback, research inquiry, or academic note..."
                  className="w-full rounded-xl bg-slate-900 border border-slate-700 focus:border-cyan-400 px-3.5 py-2.5 text-sm text-white outline-none resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-emerald-400 font-mono">
                  {submitted ? '✓ Email client opened for direct dispatch.' : 'Opens default mail client to rishabshekhawat026@gmail.com'}
                </span>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm cursor-pointer transition-colors"
                >
                  Send Message &rarr;
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* ── CLEAN ACADEMIC FOOTER ── */}
      <footer className="border-t border-slate-800/80 bg-[#050812] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} {PROFILE_INFO.fullName} &bull; {PROFILE_INFO.institution}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href="/resume.pdf" download="Rishab_Shekhawat_Resume.pdf" className="hover:text-white">
              Resume PDF
            </a>
            <button onClick={onLaunchGame} className="text-cyan-400 hover:text-cyan-300 cursor-pointer">
              🎮 3D Open-World Game
            </button>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-white cursor-pointer"
            >
              Back to Top &uarr;
            </button>
          </div>
        </div>
      </footer>

      {/* ── LIGHTBOX MODAL FOR FULL-RESOLUTION TROPHY BANNER ── */}
      <AnimatePresence>
        {bannerZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBannerZoomed(false)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-full flex flex-col items-center gap-3"
            >
              <button
                onClick={() => setBannerZoomed(false)}
                className="self-end px-4 py-1.5 rounded-full bg-slate-900 border border-amber-400/50 text-amber-300 font-mono text-xs cursor-pointer hover:bg-amber-400 hover:text-slate-950 transition-colors"
              >
                ✕ Close Photo
              </button>
              <img
                src="/trophy-banner.jpg"
                alt="Full Resolution IIT Mandi Himshikhar & Open National Karate Trophy Banner"
                className="max-h-[82vh] w-auto object-contain rounded-xl border border-amber-400/40 shadow-[0_20px_60px_rgba(0,0,0,0.85)]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
