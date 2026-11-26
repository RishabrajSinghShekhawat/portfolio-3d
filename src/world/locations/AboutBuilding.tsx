import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import { RigidBody, CuboidCollider } from '@react-three/rapier'
import * as THREE from 'three'
import { createBuildingFacadeTextures, createRadialGlowTexture } from '../textureEngine'

export default function AboutBuilding() {
  const holoRing1Ref = useRef<THREE.Mesh>(null)
  const holoRing2Ref = useRef<THREE.Mesh>(null)

  const facade = useMemo(() => createBuildingFacadeTextures('#00d4ff'), [])
  const glowTex = useMemo(() => createRadialGlowTexture(), [])
  const pillarGeo = useMemo(() => new THREE.BoxGeometry(0.18, 9.6, 0.18), [])
  const pillarMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#38bdf8' }), [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (holoRing1Ref.current) holoRing1Ref.current.rotation.z = t * 0.35
    if (holoRing2Ref.current) holoRing2Ref.current.rotation.z = -t * 0.25
  })

  return (
    <group position={[0, 0, -30]}>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[7.5, 6.5, 7.5]} position={[0, 6.5, 0]} />

        {/* Stepped Architectural Plaza Base */}
        <mesh position={[0, 0.4, 0]} receiveShadow>
          <boxGeometry args={[16.5, 0.8, 16.5]} />
          <meshStandardMaterial color="#0b1329" roughness={0.28} metalness={0.82} />
        </mesh>
        <mesh position={[0, 1.0, 0]} receiveShadow>
          <boxGeometry args={[14.2, 0.4, 14.2]} />
          <meshStandardMaterial color="#111d38" roughness={0.35} metalness={0.75} />
        </mesh>

        {/* Level 1 Glass Curtain Tower */}
        <mesh position={[0, 3.6, 0]} castShadow receiveShadow>
          <boxGeometry args={[12, 4.8, 12]} />
          <meshStandardMaterial
            map={facade.map}
            emissive="#00d4ff"
            emissiveMap={facade.emissiveMap}
            emissiveIntensity={0.8}
            roughness={0.18}
            metalness={0.85}
          />
        </mesh>

        {/* Level 2 Cantilevered Glass Section */}
        <mesh position={[0, 8.0, 0]} castShadow>
          <boxGeometry args={[9.2, 4.0, 9.2]} />
          <meshStandardMaterial
            map={facade.map}
            emissive="#00d4ff"
            emissiveMap={facade.emissiveMap}
            emissiveIntensity={0.85}
            roughness={0.15}
            metalness={0.88}
          />
        </mesh>

        {/* Level 3 Crown Penthouse & Glowing Band */}
        <mesh position={[0, 11.4, 0]} castShadow>
          <boxGeometry args={[6.4, 2.8, 6.4]} />
          <meshStandardMaterial color="#0b1329" roughness={0.2} metalness={0.92} />
        </mesh>
        <mesh position={[0, 10.1, 0]}>
          <boxGeometry args={[9.4, 0.14, 9.4]} />
          <meshBasicMaterial color="#00d4ff" />
        </mesh>

        {/* Rooftop Spire */}
        <mesh position={[0, 13.8, 0]}>
          <cylinderGeometry args={[0.22, 1.1, 2.6, 8]} />
          <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={1.1} metalness={0.7} />
        </mesh>
      </RigidBody>

      {/* Reflective Front Curtain Atrium */}
      <mesh position={[0, 3.6, 6.06]}>
        <planeGeometry args={[9.8, 3.8]} />
        <meshStandardMaterial
          color="#0284c7"
          emissive="#00d4ff"
          emissiveIntensity={0.45}
          roughness={0.08}
          metalness={0.92}
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* 4 Architectural Corner Neon Fins */}
      {[
        [-6.02, 5.8, 6.02],
        [6.02, 5.8, 6.02],
        [-6.02, 5.8, -6.02],
        [6.02, 5.8, -6.02],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]} geometry={pillarGeo} material={pillarMat} />
      ))}

      {/* Grand Entrance Canopy & Soft Ground Glow */}
      <group position={[0, 1.6, 6.8]}>
        <mesh position={[0, 1.25, 0]}>
          <boxGeometry args={[5.2, 0.22, 2.0]} />
          <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 1.25, 1.02]}>
          <boxGeometry args={[5.2, 0.06, 0.04]} />
          <meshBasicMaterial color="#00d4ff" />
        </mesh>
        <mesh position={[0, 0.1, -0.5]}>
          <planeGeometry args={[3.4, 2.4]} />
          <meshBasicMaterial color="#00d4ff" transparent opacity={0.58} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -1.25, 1.5]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[11, 11]} />
          <meshBasicMaterial
            map={glowTex}
            color="#00d4ff"
            transparent
            opacity={0.38}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Double Counter-Rotating Rooftop Holographic Compass */}
      <mesh ref={holoRing1Ref} position={[0, 15.2, 0]} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2.5, 0.06, 10, 36]} />
        <meshBasicMaterial color="#00d4ff" />
      </mesh>
      <mesh ref={holoRing2Ref} position={[0, 15.2, 0]} rotation={[-Math.PI / 4, 0.4, 0]}>
        <torusGeometry args={[1.9, 0.05, 8, 32]} />
        <meshBasicMaterial color="#818cf8" />
      </mesh>

      {/* Floating Header */}
      <group position={[0, 17.6, 0]}>
        <Text
          fontSize={1.3}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.08}
          outlineColor="#0284c7"
        >
          HEADQUARTERS
        </Text>
        <Text position={[0, -0.95, 0]} fontSize={0.58} color="#94a3b8" anchorX="center" anchorY="middle">
          ABOUT RISHAB SHEKHAWAT
        </Text>
      </group>
    </group>
  )
}
