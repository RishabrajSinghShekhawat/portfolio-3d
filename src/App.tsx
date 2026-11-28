import { Suspense, lazy } from 'react'
import PortfolioView from './components/portfolio/PortfolioView'

const SanctuaryWorldCanvas = lazy(
  () => import('./components/world3d/SanctuaryWorldCanvas'),
)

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

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#050811]">
      <Suspense fallback={<InitialSkyBackdrop />}>
        <SanctuaryWorldCanvas />
      </Suspense>
      <PortfolioView />
    </div>
  )
}
