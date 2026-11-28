import { useEffect } from 'react'
import { useGameStore } from '../stores/gameStore'

export function useMobile() {
  const setIsMobile = useGameStore((s) => s.setIsMobile)

  useEffect(() => {
    const check = () => {
      const mobile =
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.innerWidth < 768
      setIsMobile(mobile)

      const state = useGameStore.getState()
      if (mobile && !state.qualityManuallySet && state.quality === 'high') {
        state.setQuality('medium', false)
      }
    }

    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [setIsMobile])
}
