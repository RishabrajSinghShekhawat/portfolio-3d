import { motion } from 'framer-motion'
import { useGameStore } from '../../stores/gameStore'

export default function SkillsPanel() {
  const setActivePanel = useGameStore((s) => s.setActivePanel)

  const skillCategories = [
    {
      category: 'AI, GENERATIVE AI & PROMPT WORKFLOWS',
      color: '#00d4ff',
      skills: [
        { name: 'Artificial Intelligence & Generative AI', level: 90, desc: 'AI & GenAI fundamentals, LLM concepts, practical AI applications' },
        { name: 'Prompt Engineering & AI Tools', level: 92, desc: 'Structured prompting, context design, effective utilization of AI tools' },
        { name: 'ChatGPT & AI-Assisted Workflows', level: 94, desc: 'Rapid prototyping, research synthesis & productivity automation' },
        { name: 'Transformers & Neural Architectures', level: 85, desc: 'Tokenization, attention mechanics, embeddings & evaluation pipelines' },
      ],
    },
    {
      category: 'PROGRAMMING & COMPUTER SCIENCE',
      color: '#c084fc',
      skills: [
        { name: 'Python', level: 90, desc: 'Foundational CS scripting, automation utilities & AI tooling' },
        { name: 'CS & Programming Fundamentals', level: 88, desc: 'Problem solving, basic programming logic, data structures & algorithms' },
        { name: 'TypeScript / JavaScript', level: 86, desc: 'Modern web applications & interactive UI architecture' },
        { name: 'Git & GitHub', level: 88, desc: 'Version control, open-source repositories & collaboration' },
      ],
    },
    {
      category: 'COMMUNICATION & LEADERSHIP',
      color: '#10b981',
      skills: [
        { name: 'English Communication & Presentation', level: 95, desc: 'Advanced English fluency, clarity & professional presentations' },
        { name: 'Leadership & Team Coordination', level: 93, desc: 'House Captain, Senate/Hostel responsibilities & team initiatives' },
      ],
    },
    {
      category: 'FRONTEND & 3D INTERACTIVE WEB',
      color: '#ec4899',
      skills: [
        { name: 'React & Tailwind CSS', level: 88, desc: 'Responsive UI interfaces, component systems & dark-mode styling' },
        { name: 'Three.js / WebGL', level: 84, desc: 'Real-time 3D worlds, lighting, shaders & interactive cameras' },
      ],
    },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md select-none">
      <motion.div
        className="cyber-panel p-6 sm:p-8 max-w-3xl w-full rounded-sm text-white relative shadow-[0_0_50px_rgba(192,132,252,0.25)] max-h-[90vh] overflow-y-auto scrollbar-cyber"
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
        <div className="flex items-center gap-3 pb-4 border-b border-gray-800 mb-6">
          <div className="w-3 h-3 bg-[#c084fc] rounded-xs shadow-[0_0_8px_#c084fc]" />
          <div>
            <h2 className="font-game font-bold text-2xl sm:text-3xl text-[#c084fc] tracking-wider">
              TECH ARSENAL &amp; SKILLS
            </h2>
            <p className="font-mono text-xs text-gray-400 tracking-widest uppercase">
              // LOCATION 02 &bull; AI, CS &amp; LEADERSHIP SKILLS
            </p>
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-6">
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="bg-[#0b132960] border border-[#c084fc25] p-4 rounded-sm">
              <div className="font-mono text-xs font-bold text-[#c084fc] tracking-widest uppercase mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#c084fc] rounded-full" />
                {cat.category}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {cat.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-3 bg-[#060a1780] border border-gray-800 rounded-sm hover:border-[#c084fc50] transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-game font-bold text-sm text-gray-200">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs text-[#c084fc] font-bold">
                        {skill.level}%
                      </span>
                    </div>

                    <div className="w-full h-1.5 bg-gray-900 rounded-full overflow-hidden mb-2">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[#8b5cf6] to-[#c084fc]"
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.8, delay: 0.1 * sIdx }}
                      />
                    </div>

                    <div className="font-sans text-[11px] text-gray-400">
                      {skill.desc}
                    </div>
                  </div>
                ))}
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
    </div>
  )
}
