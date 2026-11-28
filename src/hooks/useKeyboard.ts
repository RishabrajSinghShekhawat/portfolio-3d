import { useEffect, useRef } from 'react'

const keyMap: Record<string, boolean> = {}

export function useKeyboard() {
  const keys = useRef(keyMap)

  useEffect(() => {
    const handleDown = (e: KeyboardEvent) => {
      keys.current[e.code] = true
      if (e.key) keys.current[e.key.toLowerCase()] = true
    }
    const handleUp = (e: KeyboardEvent) => {
      keys.current[e.code] = false
      if (e.key) keys.current[e.key.toLowerCase()] = false
    }
    const handleBlur = () => {
      for (const k in keys.current) {
        keys.current[k] = false
      }
    }

    window.addEventListener('keydown', handleDown)
    window.addEventListener('keyup', handleUp)
    window.addEventListener('blur', handleBlur)

    return () => {
      window.removeEventListener('keydown', handleDown)
      window.removeEventListener('keyup', handleUp)
      window.removeEventListener('blur', handleBlur)
    }
  }, [])

  return keys
}

export function getMovementInput(keys: React.MutableRefObject<Record<string, boolean>>) {
  let x = 0
  let z = 0

  if (keys.current['KeyW'] || keys.current['ArrowUp'] || keys.current['w']) z -= 1
  if (keys.current['KeyS'] || keys.current['ArrowDown'] || keys.current['s']) z += 1
  if (keys.current['KeyA'] || keys.current['ArrowLeft'] || keys.current['a']) x -= 1
  if (keys.current['KeyD'] || keys.current['ArrowRight'] || keys.current['d']) x += 1

  const len = Math.sqrt(x * x + z * z)
  if (len > 0) {
    x /= len
    z /= len
  }

  return {
    x,
    z,
    jump: keys.current['Space'] || keys.current[' '] || false,
    run: keys.current['ShiftLeft'] || keys.current['ShiftRight'] || keys.current['shift'] || false,
    interact: keys.current['KeyE'] || keys.current['e'] || false,
  }
}
