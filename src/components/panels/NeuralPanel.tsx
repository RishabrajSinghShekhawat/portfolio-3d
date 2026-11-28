import { useState } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '../../stores/gameStore'

export default function NeuralPanel() {
  const setActivePanel = useGameStore((s) => s.setActivePanel)
  const [activeTab, setActiveTab] = useState<'LLM' | 'PROMPTS' | 'VISION' | 'SYSTEMS'>('LLM')

  const tabs = [
    { id: 'LLM', label: 'TRANSFORMERS & LLMS', icon: '🧠' },
    { id: 'PROMPTS', label: 'PROMPT & AGENTS', icon: '⚡' },
    { id: 'VISION', label: 'COMPUTER VISION', icon: '👁️' },
    { id: 'SYSTEMS', label: 'AI WORKFLOWS', icon: '⚙️' },
  ] as const

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md select-none">
      <motion.div
        className="cyber-panel p-6 sm:p-8 max-w-3xl w-full rounded-sm text-white relative shadow-[0_0_50px_rgba(236,72,153,0.25)] max-h-[90vh] overflow-y-auto scrollbar-cyber"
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
          <div className="w-3.5 h-3.5 bg-[#ec4899] rounded-xs shadow-[0_0_10px_#ec4899]" />
          <div>
            <h2 className="font-game font-bold text-2xl sm:text-3xl text-[#ec4899] tracking-wider">
              AI INNOVATION HUB & NEURAL DOME
            </h2>
            <p className="font-mono text-xs text-gray-400 tracking-widest uppercase">
              // LOCATION 06 &bull; MACHINE LEARNING & GENERATIVE AI RESEARCH
            </p>
          </div>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-800/80 pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`font-game text-xs tracking-wider uppercase px-4 py-2 rounded-sm transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === tab.id
                  ? 'bg-[#ec4899] text-black font-bold shadow-[0_0_15px_rgba(236,72,153,0.4)]'
                  : 'bg-[#0b132980] border border-gray-800 text-gray-300 hover:border-[#ec489950]'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content Display */}
        {activeTab === 'LLM' && (
          <div className="space-y-4">
            <div className="p-4 bg-[#0b132980] border border-[#ec489930] rounded-sm">
              <h3 className="font-game font-bold text-lg text-white mb-2 flex items-center gap-2">
                <span className="text-[#ec4899]">⚡</span>
                Transformer Architecture Deep-Dive
              </h3>
              <p className="font-sans text-sm text-gray-300 leading-relaxed mb-3">
                Exploring foundational mechanics of modern Large Language Models: Multi-Head Scaled Dot-Product Attention, causal mask autoregression, rotary positional embeddings (RoPE), and Key-Value (KV) caching for low-latency generation.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono text-center">
                <div className="p-2 bg-black/40 rounded border border-gray-800 text-pink-400">Token Embeddings</div>
                <div className="p-2 bg-black/40 rounded border border-gray-800 text-cyan-400">Self-Attention</div>
                <div className="p-2 bg-black/40 rounded border border-gray-800 text-purple-400">LayerNorm & FFN</div>
                <div className="p-2 bg-black/40 rounded border border-gray-800 text-amber-400">Softmax Sampling</div>
              </div>
            </div>

            <div className="p-4 bg-[#0b132950] border border-gray-800 rounded-sm flex items-center justify-between">
              <div>
                <div className="font-game font-bold text-sm text-white">How LLMs Work Visual Masterclass</div>
                <div className="font-mono text-xs text-gray-400">Interactive transformer visualizer repository</div>
              </div>
              <a
                href="https://github.com/RishabrajSinghShekhawat/how-llms-work"
                target="_blank"
                rel="noreferrer"
                className="cyber-button text-xs px-3 py-1.5"
              >
                OPEN REPO ↗
              </a>
            </div>
          </div>
        )}

        {activeTab === 'PROMPTS' && (
          <div className="space-y-4">
            <div className="p-4 bg-[#0b132980] border border-[#ec489930] rounded-sm">
              <h3 className="font-game font-bold text-lg text-white mb-2 flex items-center gap-2">
                <span className="text-[#ec4899]">⚡</span>
                Prompt Engineering & Autonomous Agents
              </h3>
              <p className="font-sans text-sm text-gray-300 leading-relaxed mb-3">
                Designing resilient cognitive loops with Chain-of-Thought (CoT), few-shot in-context steering, structured schema enforcement, tool use / function calling, and multi-agent coordination.
              </p>
              <div className="space-y-2 text-xs font-mono">
                <div className="p-2.5 bg-black/40 rounded border border-gray-800 flex justify-between items-center">
                  <span className="text-gray-300">ReAct (Reason + Act) Autonomous Tool Loops</span>
                  <span className="text-emerald-400">Production Ready</span>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-gray-800 flex justify-between items-center">
                  <span className="text-gray-300">Structured JSON Schema / Tool Calling</span>
                  <span className="text-cyan-400">Deterministic Outputs</span>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-gray-800 flex justify-between items-center">
                  <span className="text-gray-300">Context Window & Retrieval Augmentation (RAG)</span>
                  <span className="text-purple-400">High Precision</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'VISION' && (
          <div className="space-y-4">
            <div className="p-4 bg-[#0b132980] border border-[#ec489930] rounded-sm">
              <h3 className="font-game font-bold text-lg text-white mb-2 flex items-center gap-2">
                <span className="text-[#ec4899]">👁️</span>
                Computer Vision & Feature Learning
              </h3>
              <p className="font-sans text-sm text-gray-300 leading-relaxed mb-3">
                Convolutional neural networks (CNNs), feature map extraction, object detection bounds, spatial pooling, and vector embedding similarity search using OpenCV, PyTorch, and NumPy.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans text-gray-300">
                <div className="p-3 bg-black/40 rounded border border-gray-800">
                  <strong className="text-pink-400 font-mono block mb-1">Feature Extraction</strong>
                  Multi-scale convolution kernels for edge, texture, and spatial geometry classification.
                </div>
                <div className="p-3 bg-black/40 rounded border border-gray-800">
                  <strong className="text-cyan-400 font-mono block mb-1">Latent Space Projections</strong>
                  Vector representations mapping visual semantics into queryable multi-dimensional spaces.
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'SYSTEMS' && (
          <div className="space-y-4">
            <div className="p-4 bg-[#0b132980] border border-[#ec489930] rounded-sm">
              <h3 className="font-game font-bold text-lg text-white mb-2 flex items-center gap-2">
                <span className="text-[#ec4899]">⚙️</span>
                Applied AI Systems Architecture
              </h3>
              <p className="font-sans text-sm text-gray-300 leading-relaxed mb-3">
                Engineering full-stack architectures that bridge AI model APIs with real-time responsive frontends, streaming WebSockets, caching layers, and high-performance WebGL 3D graphics.
              </p>
              <div className="p-3 bg-[#060a17] border border-gray-800 rounded font-mono text-xs text-gray-400 space-y-1">
                <div>&bull; Streaming responses via Server-Sent Events (SSE) & WebSockets</div>
                <div>&bull; Low-latency vector database indexing (Pinecone, Chroma, pgvector)</div>
                <div>&bull; Hybrid edge-runtime inference with distributed fallback caching</div>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-between items-center pt-6 mt-6 border-t border-gray-800">
          <div className="text-xs font-mono text-gray-400">
            LOCATION 06 &bull; NEWTON SCHOOL OF TECHNOLOGY (PUNE)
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
