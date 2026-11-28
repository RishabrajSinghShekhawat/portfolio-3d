import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { worldMotion } from './worldState'

// Choreographed multi-altitude camera descent through the floating sanctuary world
const CAMERA_KEYFRAMES = [
  { p: 0.0, pos: [0, 1.4, 2.5], look: [3.2, -0.6, -15.5] },
  { p: 0.25, pos: [-4.2, -3.5, -14.0], look: [-6.5, -6.8, -36.0] },
  { p: 0.55, pos: [3.8, -10.5, -34.0], look: [6.8, -13.5, -56.0] },
  { p: 0.82, pos: [-2.0, -16.8, -56.0], look: [-4.0, -20.0, -80.0] },
  { p: 1.0, pos: [0.5, -19.2, -62.0], look: [-3.5, -21.2, -84.0] },
]

function sampleKeyframes(progress: number, outPos: THREE.Vector3, outLook: THREE.Vector3) {
  const clamped = Math.max(0, Math.min(1, progress))
  for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i++) {
    const a = CAMERA_KEYFRAMES[i]
    const b = CAMERA_KEYFRAMES[i + 1]
    if (clamped >= a.p && clamped <= b.p) {
      const span = b.p - a.p || 1
      const alpha = THREE.MathUtils.smoothstep((clamped - a.p) / span, 0, 1)
      outPos.set(
        THREE.MathUtils.lerp(a.pos[0], b.pos[0], alpha),
        THREE.MathUtils.lerp(a.pos[1], b.pos[1], alpha),
        THREE.MathUtils.lerp(a.pos[2], b.pos[2], alpha),
      )
      outLook.set(
        THREE.MathUtils.lerp(a.look[0], b.look[0], alpha),
        THREE.MathUtils.lerp(a.look[1], b.look[1], alpha),
        THREE.MathUtils.lerp(a.look[2], b.look[2], alpha),
      )
      return
    }
  }
}

export default function ScrollCameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  const { camera } = useThree()
  const desiredPos = useRef(new THREE.Vector3(0, 1.4, 2.5))
  const desiredLook = useRef(new THREE.Vector3(3.2, -0.6, -15.5))
  const smoothLook = useRef(new THREE.Vector3(3.2, -0.6, -15.5))

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    sampleKeyframes(worldMotion.scrollProgress, desiredPos.current, desiredLook.current)

    const parallaxX = reducedMotion ? 0 : worldMotion.pointerX * 1.15
    const parallaxY = reducedMotion ? 0 : worldMotion.pointerY * 0.65
    const breathY = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 0.4) * 0.16

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      desiredPos.current.x + parallaxX,
      3.4,
      dt,
    )
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      desiredPos.current.y + parallaxY + breathY,
      3.4,
      dt,
    )
    camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredPos.current.z, 3.4, dt)

    smoothLook.current.x = THREE.MathUtils.damp(
      smoothLook.current.x,
      desiredLook.current.x + parallaxX * 0.35,
      3.6,
      dt,
    )
    smoothLook.current.y = THREE.MathUtils.damp(
      smoothLook.current.y,
      desiredLook.current.y + parallaxY * 0.2,
      3.6,
      dt,
    )
    smoothLook.current.z = THREE.MathUtils.damp(
      smoothLook.current.z,
      desiredLook.current.z,
      3.6,
      dt,
    )

    camera.lookAt(smoothLook.current)
  })

  return null
}
