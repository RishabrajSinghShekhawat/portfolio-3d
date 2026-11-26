import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import { RigidBody, CuboidCollider } from '@react-three/rapier'
import * as THREE from 'three'
import { createBuildingFacadeTextures, createRadialGlowTexture } from '../textureEngine'

export default function ProjectsExhibit() {
  const outerCubeRef = useRef<THREE.Mesh>(null)
  const innerCoreRef = useRef<THREE.Mesh>(null)

  const facade = useMemo(() => createBuildingFacadeTextures('#fb923c'), [])
  const glowTex = useMemo(() => createRadialGlowTexture(), [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (outerCubeRef.current) {
      outerCubeRef.current.rotation.y = t * 0.55
      outerCubeRef.current.rotation.x = t * 0.25
      outerCubeRef.current.position.y = 8.4 + Math.sin(t * 1.5) * 0.3
    }
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y = -t * 0.9
      innerCoreRef.current.rotation.z = t * 0.4
      innerCoreRef.current.position.y = 8.4 + Math.sin(t * 1.5) * 0.3
    }
  })

  return (
    <group position={[-35, 0, -15]}>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[7.8, 4.6, 6.8]} position={[0, 4.6, 0]} />

        <mesh position={[0, 0.4, 0]} receiveShadow>
          <boxGeometry args={[16.8, 0.8, 14.5]} />
          <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.85} />
        </mesh>

        {/* Twin Angular Architectural Wings clad with Window Facade */}
        <mesh position={[-4.6, 4.1, 0]} rotation={[0, 0, 0.06]} castShadow receiveShadow>
          <boxGeometry args={[6.2, 7.2, 11.2]} />
          <meshStandardMaterial
            map={facade.map}
            emissive="#fb923c"
            emissiveMap={facade.emissiveMap}
            emissiveIntensity={0.75}
            roughness={0.22}
            metalness={0.88}
          />
        </mesh>

        <mesh position={[4.6, 4.6, 0]} rotation={[0, 0, -0.06]} castShadow receiveShadow>
          <boxGeometry args={[6.2, 8.2, 11.2]} />
          <meshStandardMaterial
            map={facade.map}
            emissive="#fb923c"
            emissiveMap={facade.emissiveMap}
            emissiveIntensity={0.75}
            roughness={0.22}
            metalness={0.88}
          />
        </mesh>

        {/* Glowing Wing Roof Accents */}
        <mesh position={[-4.8, 7.75, 0]} rotation={[0, 0, 0.06]}>
          <boxGeometry args={[6.3, 0.14, 11.3]} />
          <meshBasicMaterial color="#fb923c" />
        </mesh>
        <mesh position={[4.8, 8.75, 0]} rotation={[0, 0, -0.06]}>
          <boxGeometry args={[6.3, 0.14, 11.3]} />
          <meshBasicMaterial color="#fb923c" />
        </mesh>

        {/* Central Glass Atrium */}
        <mesh position={[0, 4.5, 0]}>
          <boxGeometry args={[4.2, 7.5, 10.6]} />
          <meshStandardMaterial
            color="#f97316"
            emissive="#ea580c"
            emissiveIntensity={0.42}
            roughness={0.1}
            metalness={0.9}
            transparent
            opacity={0.68}
          />
        </mesh>
      </RigidBody>

      {/* Nested Floating Holographic Showcase Prism */}
      <mesh ref={outerCubeRef} position={[0, 8.4, 0]}>
        <boxGeometry args={[2.3, 2.3, 2.3]} />
        <meshBasicMaterial color="#fb923c" wireframe />
      </mesh>
      <mesh ref={innerCoreRef} position={[0, 8.4, 0]}>
        <octahedronGeometry args={[0.95, 0]} />
        <meshStandardMaterial color="#fed7aa" emissive="#f97316" emissiveIntensity={1.6} />
      </mesh>

      {/* Entrance Glass Portal & Ground Glow */}
      <mesh position={[0, 2.1, 5.5]}>
        <planeGeometry args={[3.6, 3.1]} />
        <meshBasicMaterial color="#f97316" transparent opacity={0.58} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.08, 7.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshBasicMaterial
          map={glowTex}
          color="#fb923c"
          transparent
          opacity={0.36}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <group position={[0, 13.4, 0]}>
        <Text
          fontSize={1.2}
          color="#fb923c"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.06}
          outlineColor="#c2410c"
        >
          EXHIBITION HALL
        </Text>
        <Text position={[0, -1, 0]} fontSize={0.62} color="#cbd5e1" anchorX="center" anchorY="middle">
          FEATURED PROJECTS
        </Text>
      </group>
    </group>
  )
}
