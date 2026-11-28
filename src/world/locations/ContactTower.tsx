import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import { RigidBody, CuboidCollider } from '@react-three/rapier'
import * as THREE from 'three'
import { createRadialGlowTexture } from '../textureEngine'

export default function ContactTower() {
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)

  const signalGeo = useMemo(() => new THREE.TorusGeometry(2.0, 0.055, 8, 28), [])
  const glowTex = useMemo(() => createRadialGlowTexture(), [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    const updateRing = (mesh: THREE.Mesh | null, offset: number) => {
      if (!mesh) return
      const phase = (t * 0.65 + offset) % 1
      const scale = 0.8 + phase * 2.6
      mesh.scale.set(scale, scale, scale)
      mesh.position.y = 20.2 + phase * 3.5
      ;(mesh.material as THREE.MeshBasicMaterial).opacity = (1 - phase) * 0.85
    }
    updateRing(ring1Ref.current, 0)
    updateRing(ring2Ref.current, 0.33)
    updateRing(ring3Ref.current, 0.66)
  })

  return (
    <group position={[-25, 0, 35]}>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[5, 10, 5]} position={[0, 10, 0]} />

        <mesh position={[0, 0.4, 0]} receiveShadow>
          <cylinderGeometry args={[6.4, 7.4, 0.8, 20]} />
          <meshStandardMaterial color="#0b1329" roughness={0.28} metalness={0.85} />
        </mesh>

        {/* Lower Spire */}
        <mesh position={[0, 4, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.6, 3.1, 7, 14]} />
          <meshStandardMaterial color="#064e3b" roughness={0.22} metalness={0.9} />
        </mesh>

        {/* Illuminated Fiber-Optic Conduit Strips on Lower Spire */}
        {[0, 90, 180, 270].map((deg, idx) => {
          const rad = (deg * Math.PI) / 180
          return (
            <mesh
              key={idx}
              position={[Math.cos(rad) * 2.25, 4, Math.sin(rad) * 2.25]}
              rotation={[0, -rad, 0.21]}
            >
              <boxGeometry args={[0.1, 6.8, 0.14]} />
              <meshBasicMaterial color="#34d399" />
            </mesh>
          )
        })}

        {/* Control Deck Ring + Structural Truss Collars */}
        <mesh position={[0, 7.6, 0]}>
          <cylinderGeometry args={[3.4, 3.4, 0.8, 16]} />
          <meshStandardMaterial color="#10b981" emissive="#059669" emissiveIntensity={0.65} metalness={0.82} />
        </mesh>
        <mesh position={[0, 12.2, 0]}>
          <torusGeometry args={[1.25, 0.12, 8, 24]} />
          <meshBasicMaterial color="#34d399" />
        </mesh>

        {/* Upper Needle Mast */}
        <mesh position={[0, 14, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.82, 12, 12]} />
          <meshStandardMaterial color="#022c22" roughness={0.2} metalness={0.95} />
        </mesh>

        {/* Emitter Orb */}
        <mesh position={[0, 20.2, 0]}>
          <sphereGeometry args={[0.55, 14, 14]} />
          <meshBasicMaterial color="#6ee7b7" />
        </mesh>
      </RigidBody>

      {/* 3 Expanding Upward Signal Waves */}
      <mesh ref={ring1Ref} geometry={signalGeo} position={[0, 20.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color="#34d399" transparent opacity={0.8} />
      </mesh>
      <mesh ref={ring2Ref} geometry={signalGeo} position={[0, 20.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color="#34d399" transparent opacity={0.8} />
      </mesh>
      <mesh ref={ring3Ref} geometry={signalGeo} position={[0, 20.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color="#6ee7b7" transparent opacity={0.8} />
      </mesh>

      {/* Emerald Ground Glow */}
      <mesh position={[0, 0.85, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[15, 15]} />
        <meshBasicMaterial
          map={glowTex}
          color="#34d399"
          transparent
          opacity={0.32}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <group position={[0, 23.2, 0]}>
        <Text
          fontSize={1.2}
          color="#34d399"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.06}
          outlineColor="#047857"
        >
          COMM TOWER
        </Text>
        <Text position={[0, -1, 0]} fontSize={0.62} color="#cbd5e1" anchorX="center" anchorY="middle">
          GET IN TOUCH
        </Text>
      </group>
    </group>
  )
}
