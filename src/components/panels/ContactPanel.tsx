import { useState } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '../../stores/gameStore'

const LINKEDIN_URL = 'https://www.linkedin.com/in/rishabraj-singh-shekhawat-5a1a43408/'

export default function ContactPanel() {
  const setActivePanel = useGameStore((s) => s.setActivePanel)
  const [submitted, setSubmitted] = useState(false)
  const [copiedField, setCopiedField] = useState<string | null>(null)
  const [photoLoaded, setPhotoLoaded] = useState(true)
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text)
    setCopiedField(fieldName)
    setTimeout(() => setCopiedField(null), 2500)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const mailtoSubject = encodeURIComponent(formData.subject || `Message from ${formData.name}`)
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )
    window.open(`mailto:rishabshekhawat026@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`, '_blank')

    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 4000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md select-none">
      <motion.div
        className="cyber-panel p-6 sm:p-8 max-w-3xl w-full rounded-sm text-white relative shadow-[0_0_50px_rgba(52,211,153,0.25)] max-h-[90vh] overflow-y-auto scrollbar-cyber"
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

        {/* Section Header */}
        <div className="flex items-center gap-3 pb-4 border-b border-gray-800 mb-6">
          <div className="w-3.5 h-3.5 bg-[#34d399] rounded-xs shadow-[0_0_10px_#34d399]" />
          <div>
            <h2 className="font-game font-bold text-2xl sm:text-3xl text-[#34d399] tracking-wider">
              COMMUNICATION TOWER & CONTACT
            </h2>
            <p className="font-mono text-xs text-gray-400 tracking-widest uppercase">
              // LOCATION 05 &bull; DIRECT CONTACT CHANNELS
            </p>
          </div>
        </div>

        {/* LinkedIn Profile Spotlight Card */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0a66c220] via-[#0b1329c0] to-[#34d39912] border border-[#0a66c260] hover:border-[#38bdf8] rounded-sm mb-5 transition-all flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 shrink-0 rounded-full p-[2px] bg-gradient-to-tr from-[#0a66c2] via-[#38bdf8] to-[#34d399] shadow-[0_0_20px_rgba(10,102,194,0.45)]">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#060a17] flex items-center justify-center">
                {photoLoaded ? (
                  <img
                    src="/linkedin-photo.jpg"
                    alt="Rishabraj Singh Shekhawat LinkedIn Profile"
                    className="w-full h-full object-cover"
                    onError={() => setPhotoLoaded(false)}
                  />
                ) : (
                  <span className="font-game font-black text-xl text-[#38bdf8] tracking-wider">
                    RS
                  </span>
                )}
              </div>
              <span
                className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-[#0a66c2] border-2 border-[#060a17] flex items-center justify-center text-[8px] font-bold text-white"
                title="LinkedIn"
              >
                in
              </span>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 mb-0.5">
                <h3 className="font-game font-bold text-base sm:text-lg text-white tracking-wide">
                  Rishabraj Singh Shekhawat
                </h3>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#0a66c230] text-[#38bdf8] border border-[#0a66c260]">
                  LINKEDIN
                </span>
              </div>
              <p className="font-sans text-xs text-gray-300">
                Computer Science &amp; AI/ML Student &bull; Newton School of Technology (NST Pune)
              </p>
              <p className="font-mono text-[11px] text-gray-400 mt-1 truncate max-w-[260px] sm:max-w-md">
                linkedin.com/in/rishabraj-singh-shekhawat-5a1a43408
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => copyToClipboard(LINKEDIN_URL, 'linkedin')}
              className="px-3 py-2 bg-[#0b1329] border border-white/15 hover:border-[#38bdf8] rounded-sm font-mono text-[11px] text-gray-300 hover:text-white cursor-pointer transition-all"
            >
              {copiedField === 'linkedin' ? '✓ COPIED' : 'COPY URL'}
            </button>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 bg-[#0a66c2] hover:bg-[#0077b5] text-white rounded-sm font-game font-bold text-xs tracking-wider transition-all shadow-[0_0_15px_rgba(10,102,194,0.4)] flex items-center gap-1.5"
            >
              <span>CONNECT</span>
              <span>↗</span>
            </a>
          </div>
        </div>

        {/* Contact Information Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {/* Email */}
          <div className="p-3.5 bg-[#0b132990] border border-[#34d39940] hover:border-[#34d399] rounded-sm transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[10px] text-gray-400 tracking-widest uppercase">EMAIL</span>
                <span className="text-xs">✉️</span>
              </div>
              <a
                href="mailto:rishabshekhawat026@gmail.com"
                className="font-game font-bold text-xs text-white hover:text-[#34d399] break-all block"
              >
                rishabshekhawat026@gmail.com
              </a>
            </div>
            <button
              onClick={() => copyToClipboard('rishabshekhawat026@gmail.com', 'email')}
              className="mt-2 text-[10px] font-mono text-[#34d399] hover:underline self-start cursor-pointer"
            >
              {copiedField === 'email' ? '✓ COPIED' : 'COPY EMAIL'}
            </button>
          </div>

          {/* Phone / Mobile */}
          <div className="p-3.5 bg-[#0b132990] border border-[#34d39940] hover:border-[#34d399] rounded-sm transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[10px] text-gray-400 tracking-widest uppercase">PHONE / WA</span>
                <span className="text-xs">📞</span>
              </div>
              <a
                href="tel:+916367808685"
                className="font-game font-bold text-xs sm:text-sm text-white hover:text-[#34d399] block"
              >
                +91 6367808685
              </a>
            </div>
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => copyToClipboard('+916367808685', 'phone')}
                className="text-[10px] font-mono text-[#34d399] hover:underline cursor-pointer"
              >
                {copiedField === 'phone' ? '✓ COPIED' : 'COPY'}
              </button>
              <a
                href="https://wa.me/916367808685"
                target="_blank"
                rel="noreferrer"
                className="text-[10px] font-mono text-emerald-400 hover:underline"
              >
                WHATSAPP
              </a>
            </div>
          </div>

          {/* GitHub */}
          <div className="p-3.5 bg-[#0b132990] border border-[#34d39940] hover:border-[#34d399] rounded-sm transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[10px] text-gray-400 tracking-widest uppercase">GITHUB</span>
                <span className="text-xs">🐙</span>
              </div>
              <a
                href="https://github.com/RishabrajSinghShekhawat"
                target="_blank"
                rel="noreferrer"
                className="font-game font-bold text-xs text-white hover:text-[#34d399] truncate block"
              >
                @RishabrajSinghShekhawat
              </a>
            </div>
            <a
              href="https://github.com/RishabrajSinghShekhawat"
              target="_blank"
              rel="noreferrer"
              className="mt-2 text-[10px] font-mono text-[#34d399] hover:underline self-start"
            >
              VISIT PROFILE ↗
            </a>
          </div>

          {/* LinkedIn / Location */}
          <div className="p-3.5 bg-[#0b132990] border border-[#34d39940] hover:border-[#34d399] rounded-sm transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[10px] text-gray-400 tracking-widest uppercase">LOCATION</span>
                <span className="text-xs">📍</span>
              </div>
              <div className="font-game font-bold text-xs sm:text-sm text-white">
                Pune, India
              </div>
              <div className="text-[11px] font-sans text-gray-400">
                NST Pune
              </div>
            </div>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-2 text-[10px] font-mono text-[#34d399] hover:underline self-start"
            >
              LINKEDIN ↗
            </a>
          </div>
        </div>

        {/* Direct Transmission Form */}
        <div className="bg-[#0b132960] border border-gray-800 p-5 rounded-sm mb-6">
          <div className="font-mono text-xs text-[#34d399] tracking-widest uppercase mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-[#34d399] rounded-full animate-pulse" />
            DIRECT MESSAGE TRANSMISSION
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-5 bg-[#34d39915] border border-[#34d399] text-center rounded-sm text-[#34d399] space-y-1"
            >
              <div className="font-game font-bold text-base">✓ TRANSMISSION PREPARED & CLIENT LAUNCHED</div>
              <div className="font-sans text-xs text-gray-300">
                Direct email draft created for <strong>rishabshekhawat026@gmail.com</strong>.
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[11px] text-gray-400 mb-1">
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full bg-[#060a17] border border-gray-800 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#34d399]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] text-gray-400 mb-1">
                    YOUR EMAIL
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your.email@example.com"
                    className="w-full bg-[#060a17] border border-gray-800 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#34d399]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[11px] text-gray-400 mb-1">
                  SUBJECT
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Collaboration / Project Inquiry / Opportunity"
                  className="w-full bg-[#060a17] border border-gray-800 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#34d399]"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] text-gray-400 mb-1">
                  MESSAGE CONTENT
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Drop a note, project collaboration inquiry, or feedback..."
                  className="w-full bg-[#060a17] border border-gray-800 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#34d399] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full cyber-button text-sm py-2.5 bg-[#34d39920] border-[#34d399] text-[#34d399] hover:bg-[#34d399] hover:text-black cursor-pointer transition-all flex items-center justify-center gap-2"
              >
                <span>SEND MESSAGE DIRECTLY</span>
                <span>↗</span>
              </button>
            </form>
          )}
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-800">
          <div className="font-mono text-xs text-gray-500">
            RESPONSE TIME: WITHIN 24 HOURS
          </div>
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
