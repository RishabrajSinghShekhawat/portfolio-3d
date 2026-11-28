import { useMemo } from 'react'
import { RigidBody } from '@react-three/rapier'
import * as THREE from 'three'

const BLOCK_DEFS: { pos: [number, number, number]; color: string }[] = [
  { pos: [7.0, 0.45, 7.0], color: '#00d4ff' },
  { pos: [7.85, 0.45, 7.0], color: '#c084fc' },
  { pos: [7.0, 0.45, 7.85], color: '#fb923c' },
  { pos: [7.85, 0.45, 7.85], color: '#34d399' },
  { pos: [7.42, 1.25, 7.42], color: '#ec4899' },
]

export default function PhysicsPlayground() {
  const blockGeo = useMemo(() => new THREE.BoxGeometry(0.75, 0.75, 0.75), [])

  return (
    <group name="interactive-physics-props">
      {BLOCK_DEFS.map((b, idx) => (
        <RigidBody
          key={idx}
          position={b.pos}
          colliders="cuboid"
          restitution={0.4}
          friction={0.6}
          mass={0.3}
        >
          <mesh geometry={blockGeo}>
            <meshStandardMaterial
              color="#0f172a"
              emissive={b.color}
              emissiveIntensity={0.45}
              roughness={0.2}
              metalness={0.8}
            />
          </mesh>
        </RigidBody>
      ))}

      {/* Kinetic Launch Pad / Energy Booster Ring (no pointLight) */}
      <group position={[-8, 0.2, -8]}>
        <mesh>
          <cylinderGeometry args={[2.0, 2.2, 0.25, 16]} />
          <meshStandardMaterial color="#0b1329" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.14, 0]}>
          <cylinderGeometry args={[1.6, 1.6, 0.05, 16]} />
          <meshBasicMaterial color="#00d4ff" />
        </mesh>
      </group>
    </group>
  )
}
