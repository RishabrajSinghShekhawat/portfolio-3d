import { MotionConfig } from 'framer-motion'
import PortfolioNavbar from './PortfolioNavbar'
import PortfolioHero from './PortfolioHero'
import PortfolioSections from './PortfolioSections'
import PortfolioShowcaseRest from './PortfolioShowcaseRest'
import { CinematicLoader, SubtleCursorHalo } from './MotionPrimitives'

export default function PortfolioView({ onLaunchGame }: { onLaunchGame: () => void }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative z-10 min-h-screen text-slate-100 font-sans antialiased selection:bg-teal-400/25 selection:text-white">
        <CinematicLoader />
        <SubtleCursorHalo />
        <PortfolioNavbar onLaunchGame={onLaunchGame} />
        <main>
          <PortfolioHero onLaunchGame={onLaunchGame} />
          <PortfolioSections onLaunchGame={onLaunchGame} />
          <PortfolioShowcaseRest />
        </main>
      </div>
    </MotionConfig>
  )
}
