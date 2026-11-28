import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import { RigidBody, CuboidCollider } from '@react-three/rapier'
import * as THREE from 'three'
import { createRadialGlowTexture } from '../textureEngine'

export default function AchievementsGallery() {
  const trophiesGroupRef = useRef<THREE.Group>(null)
  const haloRef = useRef<THREE.Mesh>(null)

  const glowTex = useMemo(() => createRadialGlowTexture(), [])
  const pillarGeo = useMemo(() => new THREE.CylinderGeometry(0.38, 0.46, 6.2, 12), [])
  const pillarMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.25, metalness: 0.85 }),
    []
  )
  const trophyGeo = useMemo(() => new THREE.OctahedronGeometry(0.55, 0), [])
  const trophyMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#fef08a',
        emissive: '#eab308',
        emissiveIntensity: 1.4,
        roughness: 0.1,
        metalness: 0.9,
      }),
    []
  )

  const pillars = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2
        return [Math.cos(angle) * 6.5, Math.sin(angle) * 6.5] as [number, number]
      }),
    []
  )

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (trophiesGroupRef.current) trophiesGroupRef.current.rotation.y = t * 0.55
    if (haloRef.current) haloRef.current.rotation.z = -t * 0.35
  })

  return (
    <group position={[25, 0, 30]}>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[7.8, 4.2, 7.8]} position={[0, 4.2, 0]} />

        <mesh position={[0, 0.4, 0]} receiveShadow>
          <cylinderGeometry args={[8.8, 9.8, 0.8, 28]} />
          <meshStandardMaterial color="#0b1329" roughness={0.28} metalness={0.85} />
        </mesh>

        <mesh position={[0, 1.2, 0]} receiveShadow>
          <cylinderGeometry args={[7.4, 8.2, 0.8, 28]} />
          <meshStandardMaterial color="#1e293b" roughness={0.35} metalness={0.78} />
        </mesh>

        <mesh position={[0, 2.4, 0]} receiveShadow>
          <cylinderGeometry args={[3.1, 3.6, 1.6, 20]} />
          <meshStandardMaterial color="#334155" roughness={0.2} metalness={0.9} />
        </mesh>

        {pillars.map(([px, pz], i) => (
          <mesh key={`col-${i}`} position={[px, 4.6, pz]} geometry={pillarGeo} material={pillarMat} castShadow />
        ))}

        {/* Golden Crown Ring & Glowing Trim */}
        <mesh position={[0, 7.9, 0]}>
          <torusGeometry args={[6.5, 0.38, 12, 32]} />
          <meshStandardMaterial color="#eab308" emissive="#ca8a04" emissiveIntensity={0.35} metalness={0.92} roughness={0.2} />
        </mesh>
      </RigidBody>

      {/* Inner Rotating Golden Halo */}
      <mesh ref={haloRef} position={[0, 8.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[4.4, 0.08, 8, 36]} />
        <meshBasicMaterial color="#fde047" />
      </mesh>

      {/* 6 Orbiting Golden Trophy Gems */}
      <group ref={trophiesGroupRef} position={[0, 5.2, 0]}>
        {[0, 1, 2, 3, 4, 5].map((idx) => {
          const a = (idx / 6) * Math.PI * 2
          const d = 3.4
          return (
            <mesh
              key={`trophy-${idx}`}
              position={[Math.cos(a) * d, Math.sin(idx) * 0.4, Math.sin(a) * d]}
              rotation={[0.5, a, 0]}
              geometry={trophyGeo}
              material={trophyMat}
            />
          )
        })}
      </group>

      {/* Warm Golden Ground Illumination */}
      <mesh position={[0, 1.65, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[14, 14]} />
        <meshBasicMaterial
          map={glowTex}
          color="#facc15"
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <group position={[0, 12.2, 0]}>
        <Text
          fontSize={1.2}
          color="#facc15"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.06}
          outlineColor="#a16207"
        >
          TROPHY GALLERY
        </Text>
        <Text position={[0, -1, 0]} fontSize={0.62} color="#cbd5e1" anchorX="center" anchorY="middle">
          ACHIEVEMENTS &amp; HONORS
        </Text>
      </group>
    </group>
  )
}
