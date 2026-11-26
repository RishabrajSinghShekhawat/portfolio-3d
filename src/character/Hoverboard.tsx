import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { livePlayerState, useGameStore } from '../stores/gameStore'

export default function Hoverboard() {
  const isHoverboardActive = useGameStore((s) => s.isHoverboardActive)
  const boardRef = useRef<THREE.Group>(null)
  const jet1Ref = useRef<THREE.Mesh>(null)
  const jet2Ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!isHoverboardActive || !boardRef.current) return
    const t = state.clock.getElapsedTime()

    boardRef.current.position.y = 0.15 + Math.sin(t * 4) * 0.04

    // Pulse emissive repulsor jets via scale (zero expensive PointLights)
    const pulse = livePlayerState.isMoving
      ? 1 + Math.sin(t * 20) * 0.18
      : 1 + Math.sin(t * 6) * 0.08
    if (jet1Ref.current) jet1Ref.current.scale.set(pulse, pulse, 1)
    if (jet2Ref.current) jet2Ref.current.scale.set(pulse, pulse, 1)
  })

  if (!isHoverboardActive) return null

  return (
    <group ref={boardRef} position={[0, 0.15, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.55, 0.08, 1.6]} />
        <meshStandardMaterial color="#0b1329" roughness={0.3} metalness={0.8} />
      </mesh>

      <mesh position={[0, 0.02, -0.85]} rotation={[-0.2, 0, 0]}>
        <boxGeometry args={[0.45, 0.06, 0.3]} />
        <meshStandardMaterial color="#0284c7" roughness={0.2} metalness={0.9} />
      </mesh>

      <mesh position={[0, 0.03, 0.82]} rotation={[0.25, 0, 0]}>
        <boxGeometry args={[0.48, 0.06, 0.25]} />
        <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.8} />
      </mesh>

      {[-0.27, 0.27].map((x, i) => (
        <mesh key={i} position={[x, 0.01, 0]}>
          <boxGeometry args={[0.04, 0.082, 1.5]} />
          <meshBasicMaterial color="#00d4ff" />
        </mesh>
      ))}

      <mesh position={[0, 0.045, -0.35]}>
        <boxGeometry args={[0.42, 0.01, 0.35]} />
        <meshStandardMaterial color="#18181b" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.045, 0.35]}>
        <boxGeometry args={[0.42, 0.01, 0.35]} />
        <meshStandardMaterial color="#18181b" roughness={0.9} />
      </mesh>

      <mesh ref={jet1Ref} position={[0, -0.06, -0.45]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.16, 0.18, 0.08, 12]} />
        <meshBasicMaterial color="#00d4ff" />
      </mesh>
      <mesh ref={jet2Ref} position={[0, -0.06, 0.45]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.16, 0.18, 0.08, 12]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>
    </group>
  )
}
