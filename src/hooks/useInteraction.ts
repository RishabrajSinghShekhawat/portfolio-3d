import { useEffect, useRef } from 'react'
import { useGameStore } from '../stores/gameStore'

export function useInteraction() {
  const nearbyLocation = useGameStore((s) => s.nearbyLocation)
  const setActivePanel = useGameStore((s) => s.setActivePanel)
  const completeMission = useGameStore((s) => s.completeMission)
  const discoverLocation = useGameStore((s) => s.discoverLocation)
  const mobileInteract = useGameStore((s) => s.mobileInteract)
  const setMobileInteract = useGameStore((s) => s.setMobileInteract)
  const prevInteract = useRef(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.code === 'KeyE' || e.key === 'e' || e.key === 'E') && nearbyLocation) {
        setActivePanel(nearbyLocation.id)
        completeMission(nearbyLocation.id)
        discoverLocation(nearbyLocation.id)
      }
      if (e.code === 'Escape') {
        setActivePanel(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [nearbyLocation, setActivePanel, completeMission, discoverLocation])

  // Mobile interaction
  useEffect(() => {
    if (mobileInteract && !prevInteract.current && nearbyLocation) {
      setActivePanel(nearbyLocation.id)
      completeMission(nearbyLocation.id)
      discoverLocation(nearbyLocation.id)
    }
    prevInteract.current = mobileInteract
    if (mobileInteract) {
      setTimeout(() => setMobileInteract(false), 100)
    }
  }, [mobileInteract, nearbyLocation, setActivePanel, completeMission, discoverLocation, setMobileInteract])
}
