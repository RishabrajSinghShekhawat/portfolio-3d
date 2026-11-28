import { useEffect, useRef } from 'react'
import { livePlayerState, useGameStore } from '../stores/gameStore'
import { sound } from '../systems/soundSystem'

const ENTRANCE_COORDS: Record<string, [number, number, number]> = {
  about: [0, 0, -22],
  skills: [28, 0, -10],
  projects: [-28, 0, -15],
  achievements: [20, 0, 24],
  contact: [-20, 0, 28],
  neural: [0, 0, 38],
}

function getMarkerColor(type: string) {
  switch (type) {
    case 'about': return '#00d4ff'
    case 'skills': return '#c084fc'
    case 'projects': return '#fb923c'
    case 'achievements': return '#facc15'
    case 'contact': return '#34d399'
    case 'neural': return '#ec4899'
    default: return '#ffffff'
  }
}

export default function MiniMap() {
  const locations = useGameStore((s) => s.locations)
  const isMobile = useGameStore((s) => s.isMobile)
  const setTeleportTarget = useGameStore((s) => s.setTeleportTarget)

  const mapRadius = isMobile ? 46 : 60
  const mapScale = (mapRadius - 10) / 60

  const markerRefs = useRef<(HTMLButtonElement | null)[]>([])
  const playerArrowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateRadar = () => {
      const px0 = livePlayerState.x
      const pz0 = livePlayerState.z
      const maxDist = mapRadius - 10

      locations.forEach((loc, idx) => {
        const el = markerRefs.current[idx]
        if (!el) return
        const dx = (loc.position[0] - px0) * mapScale
        const dz = (loc.position[2] - pz0) * mapScale
        const dist = Math.sqrt(dx * dx + dz * dz)
        const factor = dist > maxDist ? maxDist / dist : 1
        const x = mapRadius + dx * factor
        const y = mapRadius + dz * factor
        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      })

      if (playerArrowRef.current) {
        playerArrowRef.current.style.transform = `translate3d(${mapRadius}px, ${mapRadius}px, 0) translate(-50%, -50%) rotate(${-livePlayerState.rotY}rad)`
      }
    }

    updateRadar()
    const timer = window.setInterval(updateRadar, 100)
    return () => window.clearInterval(timer)
  }, [locations, mapRadius, mapScale])

  const handleMarkerClick = (id: string) => {
    sound.playInteract()
    const coords = ENTRANCE_COORDS[id]
    if (coords) {
      setTeleportTarget(coords)
    }
  }

  return (
    <div
      className={`fixed z-30 select-none ${
        isMobile ? 'top-16 right-4' : 'top-4 right-4 sm:top-5 sm:right-6'
      }`}
    >
      <div
        className="relative rounded-full border border-white/15 bg-[#060814e8] shadow-[0_4px_24px_rgba(0,0,0,0.6)] overflow-hidden"
        style={{ width: mapRadius * 2, height: mapRadius * 2 }}
        title="Interactive 3D Radar (Click any landmark marker to fast-travel)"
      >
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-3/4 h-3/4 rounded-full border border-white/5" />
          <div className="w-1/2 h-1/2 rounded-full border border-white/5" />
          <div className="w-full h-[1px] bg-white/5 absolute" />
          <div className="h-full w-[1px] bg-white/5 absolute" />
        </div>

        {locations.map((loc, idx) => (
          <button
            key={loc.id}
            ref={(el) => {
              markerRefs.current[idx] = el
            }}
            onClick={() => handleMarkerClick(loc.id)}
            className="group absolute top-0 left-0 w-4 h-4 cursor-pointer"
            style={{
              transform: `translate3d(${mapRadius}px, ${mapRadius}px, 0) translate(-50%, -50%)`,
            }}
            title={`Fast Travel to ${loc.name}`}
          >
            <span
              className="block w-full h-full rounded-full border border-white/50 shadow-[0_0_8px_currentColor] transition-transform duration-150 group-hover:scale-125"
              style={{
                backgroundColor: getMarkerColor(loc.type),
                color: getMarkerColor(loc.type),
              }}
            />
          </button>
        ))}

        <div
          ref={playerArrowRef}
          className="absolute top-0 left-0 pointer-events-none"
          style={{
            transform: `translate3d(${mapRadius}px, ${mapRadius}px, 0) translate(-50%, -50%)`,
          }}
        >
          <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[9px] border-b-cyan-400" />
        </div>

        <div className="absolute top-1 left-1/2 transform -translate-x-1/2 font-mono text-[8px] font-semibold text-gray-400">
          N
        </div>
      </div>
    </div>
  )
}
