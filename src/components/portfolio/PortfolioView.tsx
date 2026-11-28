import { MotionConfig } from 'framer-motion'
import PortfolioNavbar from './PortfolioNavbar'
import PortfolioHero from './PortfolioHero'
import PortfolioSections from './PortfolioSections'
import PortfolioShowcaseRest from './PortfolioShowcaseRest'

interface PortfolioViewProps {
  onLaunchGame: () => void
}

export default function PortfolioView({ onLaunchGame }: PortfolioViewProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#060914] text-slate-100 font-sans antialiased selection:bg-cyan-500/30 selection:text-white">
        <PortfolioNavbar onLaunchGame={onLaunchGame} />
        <main>
          <PortfolioHero onLaunchGame={onLaunchGame} />
          <PortfolioSections onLaunchGame={onLaunchGame} />
          <PortfolioShowcaseRest onLaunchGame={onLaunchGame} />
        </main>
      </div>
    </MotionConfig>
  )
}
