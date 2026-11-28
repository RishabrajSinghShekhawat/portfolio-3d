import { useRef, useState, useCallback, useEffect } from 'react'
import { useGameStore } from '../stores/gameStore'

export default function MobileControls() {
  const isMobile = useGameStore((s) => s.isMobile)
  const setJoystickInput = useGameStore((s) => s.setJoystickInput)
  const setMobileJump = useGameStore((s) => s.setMobileJump)
  const setMobileInteract = useGameStore((s) => s.setMobileInteract)
  const nearbyLocation = useGameStore((s) => s.nearbyLocation)

  const joystickRef = useRef<HTMLDivElement>(null)
  const [knobPos, setKnobPos] = useState({ x: 0, y: 0 })
  const [touching, setTouching] = useState(false)

  const radius = 50

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!touching || !joystickRef.current) return
      const touch = e.touches[0]
      const rect = joystickRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      let dx = touch.clientX - centerX
      let dy = touch.clientY - centerY
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist > radius) {
        dx = (dx / dist) * radius
        dy = (dy / dist) * radius
      }

      setKnobPos({ x: dx, y: dy })
      setJoystickInput({
        x: dx / radius,
        y: dy / radius,
      })
    },
    [touching, setJoystickInput, radius]
  )

  const handleTouchEnd = useCallback(() => {
    setTouching(false)
    setKnobPos({ x: 0, y: 0 })
    setJoystickInput({ x: 0, y: 0 })
  }, [setJoystickInput])

  useEffect(() => {
    if (touching) {
      window.addEventListener('touchmove', handleTouchMove, { passive: false })
      window.addEventListener('touchend', handleTouchEnd)
      window.addEventListener('touchcancel', handleTouchEnd)
    }
    return () => {
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleTouchEnd)
      window.removeEventListener('touchcancel', handleTouchEnd)
    }
  }, [touching, handleTouchMove, handleTouchEnd])

  if (!isMobile) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-30 select-none">
      {/* Virtual Joystick (Bottom Left) */}
      <div
        ref={joystickRef}
        onTouchStart={() => setTouching(true)}
        className="pointer-events-auto absolute bottom-8 left-8 w-28 h-28 rounded-full border-2 border-[#00d4ff40] bg-[#060814d0] flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.6)]"
      >
        <div
          className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#0284c7] to-[#00d4ff] shadow-[0_0_15px_#00d4ff] transition-transform duration-75"
          style={{
            transform: `translate(${knobPos.x}px, ${knobPos.y}px)`,
          }}
        />
      </div>

      {/* Action Buttons (Bottom Right) */}
      <div className="pointer-events-auto absolute bottom-8 right-8 flex flex-col items-center gap-4">
        {/* Interact Button (Shows when near building) */}
        {nearbyLocation && (
          <button
            onTouchStart={() => setMobileInteract(true)}
            onClick={() => setMobileInteract(true)}
            className="w-16 h-16 rounded-full bg-[#10b981] text-black font-game font-bold text-sm tracking-wider border-2 border-white shadow-[0_0_20px_#10b981] flex flex-col items-center justify-center active:scale-95 transition-transform"
          >
            <span>TAP</span>
            <span className="text-[10px]">ENTER</span>
          </button>
        )}

        {/* Jump Button */}
        <button
          onTouchStart={() => setMobileJump(true)}
          onClick={() => setMobileJump(true)}
          className="w-16 h-16 rounded-full bg-[#0a0f24c0] text-[#00d4ff] font-game font-bold text-xs tracking-wider border-2 border-[#00d4ff80] shadow-[0_0_15px_rgba(0,212,255,0.4)] flex items-center justify-center active:scale-95 transition-transform"
        >
          JUMP
        </button>
      </div>
    </div>
  )
}
