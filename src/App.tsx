import { Suspense, lazy } from 'react'
import { useGameStore } from './stores/gameStore'
import PortfolioView from './components/portfolio/PortfolioView'

const World3DView = lazy(() => import('./components/World3DView'))

function GameEngineLoader({ onCancel }: { onCancel: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060914] text-white px-6">
      <div className="relative w-20 h-20 mb-6 flex items-center justify-center">
        <div className="absolute inset-0 border-2 border-dashed border-cyan-400 rounded-full animate-spin" />
        <span className="font-game font-bold text-2xl text-cyan-400">3D</span>
      </div>
      <div className="font-game font-bold text-xl tracking-wide mb-2">
        Loading 3D Open-World Engine...
      </div>
      <p className="text-sm text-slate-400 mb-6 text-center max-w-md">
        Initializing Three.js scene, WebGL shaders, and Rapier physics runtime.
      </p>
      <button
        onClick={onCancel}
        className="px-4 py-2 rounded-lg border border-slate-700 bg-slate-900 text-xs font-mono text-slate-300 hover:text-white hover:border-cyan-400 cursor-pointer"
      >
        &larr; Return to Readable Portfolio
      </button>
    </div>
  )
}

export default function App() {
  const viewMode = useGameStore((s) => s.viewMode)
  const setViewMode = useGameStore((s) => s.setViewMode)
  const setPhase = useGameStore((s) => s.setPhase)
  const setActivePanel = useGameStore((s) => s.setActivePanel)

  const handleLaunchGame = () => {
    setActivePanel(null)
    setPhase('playing')
    setViewMode('game')
  }

  const handleCancelLoad = () => {
    setActivePanel(null)
    setViewMode('portfolio')
  }

  if (viewMode === 'game') {
    return (
      <Suspense fallback={<GameEngineLoader onCancel={handleCancelLoad} />}>
        <World3DView />
      </Suspense>
    )
  }

  return <PortfolioView onLaunchGame={handleLaunchGame} />
}
