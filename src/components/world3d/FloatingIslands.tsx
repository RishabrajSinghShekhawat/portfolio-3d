import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import AnimatedWaterfall from './AnimatedWaterfall'

function createFloatingIslandRock(radius: number, depth: number, seed: number) {
  const geo = new THREE.CylinderGeometry(radius, radius * 0.12, depth, 9, 4)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const z = pos.getZ(i)
    // Flatten the top plateau cleanly; sculpt jagged organic rock beneath
    if (y < depth * 0.44) {
      const ang = Math.atan2(z, x)
      const wobble =
        1 +
        0.22 * Math.sin(ang * 3 + seed) +
        0.14 * Math.cos(y * 0.9 + seed * 1.7)
      pos.setX(i, x * wobble)
      pos.setZ(i, z * wobble)
    }
  }
  geo.computeVertexNormals()
  return geo
}

function StylizedTree({
  position,
  scale = 1,
  canopyColor = '#2dd4bf',
}: {
  position: [number, number, number]
  scale?: number
  canopyColor?: string
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.2, 1.8, 6]} />
        <meshStandardMaterial color="#1f2937" roughness={0.9} flatShading />
      </mesh>
      <mesh position={[0, 2.15, 0]} castShadow>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshStandardMaterial
          color={canopyColor}
          emissive={canopyColor}
          emissiveIntensity={0.22}
          roughness={0.65}
          flatShading
        />
      </mesh>
      <mesh position={[0.52, 1.72, 0.28]} castShadow>
        <icosahedronGeometry args={[0.54, 1]} />
        <meshStandardMaterial
          color="#5eead4"
          emissive="#14b8a6"
          emissiveIntensity={0.18}
          roughness={0.7}
          flatShading
        />
      </mesh>
    </group>
  )
}

function WindingStonePath() {
  const stones = [
    [-3.6, 0.08, 3.8, 0.2],
    [-2.5, 0.14, 2.7, -0.15],
    [-1.4, 0.2, 1.6, 0.1],
    [-0.2, 0.28, 0.6, -0.2],
    [0.8, 0.36, -0.5, 0.12],
    [1.4, 0.45, -1.7, 0.35],
  ]
  return (
    <group>
      {stones.map(([x, y, z, rot], i) => (
        <mesh
          key={i}
          position={[x, y, z]}
          rotation={[0, rot, 0]}
          receiveShadow
          castShadow
        >
          <cylinderGeometry args={[0.62, 0.7, 0.16, 6]} />
          <meshStandardMaterial color="#475569" roughness={0.85} flatShading />
        </mesh>
      ))}
    </group>
  )
}

function FuturisticArchway({ position }: { position: [number, number, number] }) {
  const ringRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += Math.min(delta, 0.05) * 0.25
    }
  })

  return (
    <group position={position} rotation={[0, -0.35, 0]}>
      <mesh position={[-1.45, 2.1, 0]} castShadow>
        <boxGeometry args={[0.48, 4.2, 0.68]} />
        <meshStandardMaterial color="#1e293b" metalness={0.45} roughness={0.4} />
      </mesh>
      <mesh position={[1.45, 2.1, 0]} castShadow>
        <boxGeometry args={[0.48, 4.2, 0.68]} />
        <meshStandardMaterial color="#1e293b" metalness={0.45} roughness={0.4} />
      </mesh>
      <mesh position={[0, 4.15, 0]} castShadow>
        <boxGeometry args={[3.7, 0.42, 0.78]} />
        <meshStandardMaterial color="#334155" metalness={0.55} roughness={0.35} />
      </mesh>
      {/* Subtle Golden & Teal Energy Core Ring */}
      <mesh ref={ringRef} position={[0, 2.3, 0]}>
        <torusGeometry args={[1.05, 0.045, 10, 40]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#f59e0b"
          emissiveIntensity={1.1}
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0, 2.3, 0]}>
        <torusGeometry args={[0.72, 0.03, 8, 32]} />
        <meshStandardMaterial
          color="#5eead4"
          emissive="#2dd4bf"
          emissiveIntensity={1.2}
        />
      </mesh>
    </group>
  )
}

export default function FloatingIslands({
  isMobile,
  reducedMotion,
}: {
  isMobile: boolean
  reducedMotion: boolean
}) {
  const heroGroupRef = useRef<THREE.Group>(null)
  const skillsIslandRef = useRef<THREE.Group>(null)
  const valleyIslandRef = useRef<THREE.Group>(null)
  const horizonIslandRef = useRef<THREE.Group>(null)
  const satelliteGroupRef = useRef<THREE.Group>(null)

  const rocks = useMemo(
    () => ({
      hero: createFloatingIslandRock(8.2, 8.6, 1.3),
      skills: createFloatingIslandRock(6.5, 7.2, 3.7),
      valley: createFloatingIslandRock(7.4, 8.0, 6.2),
      horizon: createFloatingIslandRock(6.2, 6.8, 9.1),
      mini: createFloatingIslandRock(1.4, 1.9, 4.4),
    }),
    [],
  )

  useFrame((state) => {
    if (reducedMotion) return
    const t = state.clock.elapsedTime
    if (heroGroupRef.current) {
      heroGroupRef.current.position.y = 0.35 + Math.sin(t * 0.45) * 0.22
    }
    if (skillsIslandRef.current) {
      skillsIslandRef.current.position.y = -8.5 + Math.sin(t * 0.4 + 1.2) * 0.28
    }
    if (valleyIslandRef.current) {
      valleyIslandRef.current.position.y = -15.8 + Math.sin(t * 0.35 + 2.4) * 0.3
    }
    if (horizonIslandRef.current) {
      horizonIslandRef.current.position.y = -22.2 + Math.sin(t * 0.38 + 3.6) * 0.24
    }
    if (satelliteGroupRef.current) {
      satelliteGroupRef.current.children.forEach((child, idx) => {
        child.position.y += Math.sin(t * 0.7 + idx * 1.1) * 0.0025
      })
    }
  })

  return (
    <group>
      {/* 1. PRIMARY HERO SANCTUARY ISLAND (Framed in upper-right sky clear of identity card) */}
      <group ref={heroGroupRef} position={[6.2, 0.35, -16.2]}>
        {/* Sculpted Rock Body */}
        <mesh geometry={rocks.hero} position={[0, -4.3, 0]} receiveShadow castShadow>
          <meshStandardMaterial color="#182235" roughness={0.92} flatShading />
        </mesh>

        {/* Terraced Slate/Moss Top Plateau */}
        <mesh position={[0, 0.02, 0]} receiveShadow>
          <cylinderGeometry args={[8.1, 8.2, 0.38, 12]} />
          <meshStandardMaterial color="#1b303f" roughness={0.85} flatShading />
        </mesh>

        {/* Recessed Luminous Basin Feeding the Waterfall */}
        <mesh position={[2.4, 0.23, 1.9]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[2.55, 24]} />
          <meshStandardMaterial
            color="#2dd4bf"
            emissive="#0f766e"
            emissiveIntensity={0.75}
            roughness={0.18}
            metalness={0.35}
          />
        </mesh>

        {/* Winding Stone Pathway & Futuristic Portal Archway */}
        <WindingStonePath />
        <FuturisticArchway position={[0.4, 0.2, -2.5]} />

        {/* Stylized Luminous Sanctuary Trees */}
        <StylizedTree position={[-4.5, 0.15, -1.2]} scale={1.15} canopyColor="#2dd4bf" />
        <StylizedTree position={[-3.1, 0.15, -4.2]} scale={0.88} canopyColor="#38bdf8" />
        <StylizedTree position={[4.8, 0.15, -2.8]} scale={1.05} canopyColor="#2dd4bf" />
        {!isMobile && (
          <StylizedTree position={[-5.4, 0.15, 2.2]} scale={0.78} canopyColor="#5eead4" />
        )}

        {/* Flowing GLSL Waterfall Pouring Over Cliff Lip */}
        <AnimatedWaterfall
          position={[4.2, -5.0, 4.35]}
          rotation={[0, 0.72, 0]}
          width={2.65}
          height={10.5}
          reducedMotion={reducedMotion}
        />
      </group>

      {/* 2. MID-DESCENT CRYSTAL OBSERVATORY ISLAND (About / Skills Chapter) */}
      <group ref={skillsIslandRef} position={[-11.5, -8.5, -36]}>
        <mesh geometry={rocks.skills} position={[0, -3.6, 0]} receiveShadow castShadow>
          <meshStandardMaterial color="#141e30" roughness={0.9} flatShading />
        </mesh>
        <mesh position={[0, 0.02, 0]} receiveShadow>
          <cylinderGeometry args={[6.4, 6.5, 0.34, 10]} />
          <meshStandardMaterial color="#1a2c3c" roughness={0.84} flatShading />
        </mesh>

        {/* Crystal Monoliths */}
        {[
          [-1.5, 1.9, -0.8, 0.7, 3.8, '#2dd4bf'],
          [0.2, 2.6, -1.8, 0.85, 5.2, '#38bdf8'],
          [1.8, 1.5, 0.6, 0.65, 3.0, '#f59e0b'],
        ].map(([x, y, z, r, h, col], idx) => (
          <mesh
            key={idx}
            position={[x as number, y as number, z as number]}
            scale={[1, (h as number) / 1.5, 1]}
            castShadow
          >
            <octahedronGeometry args={[r as number, 0]} />
            <meshStandardMaterial
              color={col as string}
              emissive={col as string}
              emissiveIntensity={0.65}
              roughness={0.22}
              metalness={0.5}
            />
          </mesh>
        ))}

        <StylizedTree position={[3.2, 0.15, -1.6]} scale={1.0} canopyColor="#5eead4" />
        <StylizedTree position={[-3.4, 0.15, 1.4]} scale={0.9} canopyColor="#38bdf8" />
      </group>

      {/* 3. VALLEY BRIDGE SANCTUARY ISLAND (Projects & S&AI Chapter) */}
      <group ref={valleyIslandRef} position={[10.5, -15.8, -58]}>
        <mesh geometry={rocks.valley} position={[0, -4.0, 0]} receiveShadow castShadow>
          <meshStandardMaterial color="#162133" roughness={0.92} flatShading />
        </mesh>
        <mesh position={[0, 0.02, 0]} receiveShadow>
          <cylinderGeometry args={[7.3, 7.4, 0.36, 12]} />
          <meshStandardMaterial color="#192f3d" roughness={0.85} flatShading />
        </mesh>

        {/* Twin Futuristic Spires & Sky Bridge */}
        <mesh position={[-2.6, 2.8, -0.5]} castShadow>
          <boxGeometry args={[0.9, 5.6, 0.9]} />
          <meshStandardMaterial color="#27364f" metalness={0.5} roughness={0.35} />
        </mesh>
        <mesh position={[2.6, 2.8, 0.5]} castShadow>
          <boxGeometry args={[0.9, 5.6, 0.9]} />
          <meshStandardMaterial color="#27364f" metalness={0.5} roughness={0.35} />
        </mesh>
        <mesh position={[0, 4.9, 0]} rotation={[0, -0.2, 0]}>
          <boxGeometry args={[6.2, 0.26, 0.8]} />
          <meshStandardMaterial
            color="#334155"
            emissive="#2dd4bf"
            emissiveIntensity={0.25}
            metalness={0.6}
          />
        </mesh>
        <AnimatedWaterfall
          position={[-4.5, -4.8, 3.6]}
          rotation={[0, -0.5, 0]}
          width={2.0}
          height={9.2}
          reducedMotion={reducedMotion}
        />
      </group>

      {/* 4. HORIZON OBSERVATORY SUMMIT (Education / Achievements / Contact) */}
      <group ref={horizonIslandRef} position={[-4.5, -22.2, -82]}>
        <mesh geometry={rocks.horizon} position={[0, -3.4, 0]} receiveShadow castShadow>
          <meshStandardMaterial color="#151f30" roughness={0.9} flatShading />
        </mesh>
        <mesh position={[0, 0.02, 0]} receiveShadow>
          <cylinderGeometry args={[6.1, 6.2, 0.34, 12]} />
          <meshStandardMaterial color="#1f2d3d" roughness={0.85} flatShading />
        </mesh>
        <FuturisticArchway position={[0, 0.2, -0.5]} />
        <StylizedTree position={[-3.6, 0.15, 0.8]} scale={1.1} canopyColor="#fbbf24" />
        <StylizedTree position={[3.5, 0.15, -1.2]} scale={0.95} canopyColor="#2dd4bf" />
      </group>

      {/* 5. DRIFTING SATELLITE MINI-ISLANDS */}
      <group ref={satelliteGroupRef}>
        {[
          [-6.5, 2.8, -19, 0.7],
          [16.2, 1.5, -24, 0.95],
          [-2.0, -5.2, -28, 0.65],
          [5.4, -10.5, -44, 0.85],
          [-16.5, -13.2, -52, 0.9],
          [18.0, -19.0, -70, 0.75],
          [-12.0, -24.0, -76, 0.65],
        ].map(([x, y, z, s], idx) => (
          <group key={idx} position={[x, y, z]} scale={s}>
            <mesh geometry={rocks.mini} castShadow>
              <meshStandardMaterial color="#19253a" roughness={0.9} flatShading />
            </mesh>
            <mesh position={[0, 1.2, 0]}>
              <octahedronGeometry args={[0.35, 0]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#5eead4' : '#fbbf24'}
                emissive={idx % 2 === 0 ? '#2dd4bf' : '#f59e0b'}
                emissiveIntensity={0.85}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}
