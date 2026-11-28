import { Suspense, lazy } from 'react'
import { useGameStore } from './stores/gameStore'
import PortfolioView from './components/portfolio/PortfolioView'

const SanctuaryWorldCanvas = lazy(
  () => import('./components/world3d/SanctuaryWorldCanvas'),
)
const World3DView = lazy(() => import('./components/World3DView'))

function InitialSkyBackdrop() {
  return (
    <div
      aria-hidden
      className="fixed inset-0 z-0 pointer-events-none"
      style={{
        background:
          'radial-gradient(ellipse 80% 55% at 72% 24%, rgba(45, 212, 191, 0.14), transparent 65%), radial-gradient(ellipse 65% 45% at 22% 18%, rgba(245, 158, 11, 0.10), transparent 60%), linear-gradient(180deg, #050811 0%, #091326 48%, #070c18 100%)',
      }}
    />
  )
}

function GameEngineLoader({ onCancel }: { onCancel: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050811] text-white px-6">
      <div className="relative w-20 h-20 mb-6 flex items-center justify-center">
        <div className="absolute inset-0 border-2 border-dashed border-teal-300 rounded-full animate-spin" />
        <span className="font-display font-bold text-2xl text-teal-300">3D</span>
      </div>
      <div className="font-display font-bold text-xl tracking-wide mb-2">
        Loading 3D Open-World Game...
      </div>
      <p className="text-sm text-slate-400 mb-6 text-center max-w-md">
        Initializing Three.js terrain, hoverboard controls, and Rapier physics runtime.
      </p>
      <button
        onClick={onCancel}
        className="px-4 py-2 rounded-full border border-white/15 bg-slate-900 text-xs font-mono text-slate-300 hover:text-white hover:border-teal-300 cursor-pointer"
      >
        &larr; Return to Portfolio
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

  return (
    <div className="relative min-h-screen bg-[#050811]">
      <Suspense fallback={<InitialSkyBackdrop />}>
        <SanctuaryWorldCanvas />
      </Suspense>
      <PortfolioView onLaunchGame={handleLaunchGame} />
    </div>
  )
}
