import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import { RigidBody, CuboidCollider } from '@react-three/rapier'
import * as THREE from 'three'
import { createBuildingFacadeTextures, createRadialGlowTexture } from '../textureEngine'

export default function SkillsLab() {
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)
  const coreRef = useRef<THREE.Mesh>(null)

  const facade = useMemo(() => createBuildingFacadeTextures('#c084fc'), [])
  const glowTex = useMemo(() => createRadialGlowTexture(), [])
  const finGeo = useMemo(() => new THREE.BoxGeometry(0.3, 4.6, 1.4), [])
  const finMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#1e1b4b', metalness: 0.9, roughness: 0.2 }),
    []
  )

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.75
      ring1Ref.current.rotation.y = t * 0.5
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.65
      ring2Ref.current.rotation.z = t * 0.55
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = -t * 0.45
      ring3Ref.current.rotation.z = -t * 0.4
    }
    if (coreRef.current) {
      const s = 1 + Math.sin(t * 3) * 0.1
      coreRef.current.scale.set(s, s, s)
      coreRef.current.rotation.y = t * 0.9
    }
  })

  return (
    <group position={[35, 0, -10]}>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[7.2, 5, 7.2]} position={[0, 5, 0]} />

        <mesh position={[0, 0.4, 0]} receiveShadow>
          <cylinderGeometry args={[8.5, 9.5, 0.8, 28]} />
          <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.85} />
        </mesh>

        {/* Illuminated Lab Rotunda Wall */}
        <mesh position={[0, 3, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[6.6, 7.1, 5, 24]} />
          <meshStandardMaterial
            map={facade.map}
            emissive="#a855f7"
            emissiveMap={facade.emissiveMap}
            emissiveIntensity={0.85}
            roughness={0.22}
            metalness={0.85}
          />
        </mesh>

        {/* Observatory Dome + Wireframe Geodesic Cage */}
        <mesh position={[0, 5.5, 0]}>
          <sphereGeometry args={[5.9, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial
            color="#9333ea"
            roughness={0.12}
            metalness={0.9}
            emissive="#7e22ce"
            emissiveIntensity={0.45}
            transparent
            opacity={0.78}
          />
        </mesh>
        <mesh position={[0, 5.5, 0]}>
          <sphereGeometry args={[5.96, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshBasicMaterial color="#e879f9" wireframe transparent opacity={0.35} />
        </mesh>
      </RigidBody>

      {/* 6 Structural Exterior Buttress Ribs */}
      {[0, 60, 120, 180, 240, 300].map((deg, i) => {
        const rad = (deg * Math.PI) / 180
        return (
          <mesh
            key={i}
            position={[Math.cos(rad) * 7.2, 3.0, Math.sin(rad) * 7.2]}
            rotation={[0, -rad + Math.PI / 2, 0]}
            geometry={finGeo}
            material={finMat}
          />
        )
      })}

      {/* Floating Quantum Core & Triple Gyroscope Rings */}
      <group position={[0, 10.2, 0]}>
        <mesh ref={coreRef}>
          <octahedronGeometry args={[1.25, 0]} />
          <meshStandardMaterial
            color="#e9d5ff"
            emissive="#c084fc"
            emissiveIntensity={1.6}
            roughness={0.1}
          />
        </mesh>

        <mesh ref={ring1Ref}>
          <torusGeometry args={[2.3, 0.07, 10, 36]} />
          <meshBasicMaterial color="#c084fc" />
        </mesh>
        <mesh ref={ring2Ref}>
          <torusGeometry args={[2.9, 0.06, 10, 36]} />
          <meshBasicMaterial color="#ec4899" />
        </mesh>
        <mesh ref={ring3Ref}>
          <torusGeometry args={[3.5, 0.05, 8, 36]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
      </group>

      {/* Illuminated Entrance Portal + Ground Glow */}
      <group position={[-6.7, 1.6, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh>
          <boxGeometry args={[3.4, 2.8, 0.35]} />
          <meshStandardMaterial color="#2e1065" emissive="#c084fc" emissiveIntensity={0.8} />
        </mesh>
      </group>
      <mesh position={[-8.5, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshBasicMaterial
          map={glowTex}
          color="#c084fc"
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <group position={[0, 15.6, 0]}>
        <Text
          fontSize={1.2}
          color="#c084fc"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.06}
          outlineColor="#6b21a8"
        >
          TECH LABORATORY
        </Text>
        <Text position={[0, -1, 0]} fontSize={0.62} color="#cbd5e1" anchorX="center" anchorY="middle">
          SKILLS &amp; ARSENAL
        </Text>
      </group>
    </group>
  )
}
