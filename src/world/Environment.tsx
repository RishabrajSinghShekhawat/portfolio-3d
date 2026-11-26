import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useGameStore } from '../stores/gameStore'
import { getTerrainHeight } from './Terrain'
import { createRadialGlowTexture } from './textureEngine'

const TREE_COUNT = 34
const ROCK_COUNT = 22
const CRYSTAL_COUNT = 14

const AVOID_ZONES: [number, number][] = [
  [0, 0],
  [0, -30],
  [35, -10],
  [-35, -15],
  [25, 30],
  [-25, 35],
  [0, 48],
]

function isClearOfRoadsAndPlazas(x: number, z: number): boolean {
  for (const [bx, bz] of AVOID_ZONES) {
    if (Math.hypot(x - bx, z - bz) < 13.5) return false
  }
  // Keep main road corridors unobstructed
  if (Math.abs(x) < 4.5 && z > -32 && z < 50) return false
  return true
}

function generateScatterData() {
  const trees: THREE.Matrix4[] = []
  const rocks: THREE.Matrix4[] = []
  const crystals: THREE.Matrix4[] = []

  const pos = new THREE.Vector3()
  const quat = new THREE.Quaternion()
  const scale = new THREE.Vector3()
  const euler = new THREE.Euler()

  for (let i = 0; i < TREE_COUNT + 16 && trees.length < TREE_COUNT; i++) {
    const angle = (i / 38) * Math.PI * 2 + Math.sin(i * 5.7) * 0.45
    const dist = 19 + ((i * 31) % 52)
    const x = Math.cos(angle) * dist
    const z = Math.sin(angle) * dist
    if (!isClearOfRoadsAndPlazas(x, z)) continue
    const y = getTerrainHeight(x, z)
    if (y < -0.15) continue

    const s = 0.85 + ((i * 13) % 55) / 100
    pos.set(x, y - 0.15, z)
    euler.set(0, ((i * 23) % 628) / 100, 0)
    quat.setFromEuler(euler)
    scale.set(s, s, s)
    const m = new THREE.Matrix4().compose(pos, quat, scale)
    trees.push(m)
  }

  for (let i = 0; i < ROCK_COUNT + 14 && rocks.length < ROCK_COUNT; i++) {
    const angle = (i / 28) * Math.PI * 2 + Math.cos(i * 3.2) * 0.35
    const dist = 16 + ((i * 41) % 58)
    const x = Math.cos(angle) * dist
    const z = Math.sin(angle) * dist
    if (!isClearOfRoadsAndPlazas(x, z)) continue
    const y = getTerrainHeight(x, z)

    const sx = 0.7 + ((i * 11) % 120) / 100
    const sy = 0.45 + ((i * 17) % 85) / 100
    const sz = 0.65 + ((i * 19) % 110) / 100
    pos.set(x, y + sy * 0.25, z)
    euler.set((i % 5) * 0.2, i * 0.7, (i % 3) * 0.15)
    quat.setFromEuler(euler)
    scale.set(sx, sy, sz)
    rocks.push(new THREE.Matrix4().compose(pos, quat, scale))
  }

  for (let i = 0; i < CRYSTAL_COUNT + 10 && crystals.length < CRYSTAL_COUNT; i++) {
    const angle = (i / 18) * Math.PI * 2 + 0.5
    const dist = 22 + ((i * 29) % 44)
    const x = Math.cos(angle) * dist
    const z = Math.sin(angle) * dist
    if (!isClearOfRoadsAndPlazas(x, z)) continue
    const y = getTerrainHeight(x, z)
    if (y < 0) continue

    const s = 0.45 + ((i * 17) % 55) / 100
    pos.set(x, y + s * 0.65, z)
    euler.set((i % 4) * 0.12 - 0.15, i * 1.1, ((i + 1) % 3) * 0.1 - 0.1)
    quat.setFromEuler(euler)
    scale.set(s * 0.65, s * 1.5, s * 0.65)
    crystals.push(new THREE.Matrix4().compose(pos, quat, scale))
  }

  return { trees, rocks, crystals }
}

const ALL_LAMPS: { pos: [number, number, number]; rot: number }[] = [
  { pos: [2.6, 0, -14], rot: Math.PI },
  { pos: [-2.6, 0, -22], rot: 0 },
  { pos: [16, 0, -6], rot: 0.3 },
  { pos: [-16, 0, -8], rot: -0.4 },
  { pos: [12, 0, 16], rot: 0.8 },
  { pos: [-12, 0, 18], rot: -0.8 },
]

export default function Environment() {
  const quality = useGameStore((s) => s.quality)
  const scatter = useMemo(() => generateScatterData(), [])
  const glowTex = useMemo(() => createRadialGlowTexture(), [])

  const trunkGeo = useMemo(() => new THREE.CylinderGeometry(0.18, 0.42, 2.6, 7), [])
  const crown1Geo = useMemo(() => new THREE.ConeGeometry(2.1, 2.4, 7), [])
  const crown2Geo = useMemo(() => new THREE.ConeGeometry(1.6, 2.1, 7), [])
  const crown3Geo = useMemo(() => new THREE.ConeGeometry(1.05, 1.7, 7), [])
  const rockGeo = useMemo(() => new THREE.DodecahedronGeometry(1, 0), [])
  const crystalGeo = useMemo(() => new THREE.OctahedronGeometry(0.65, 0), [])

  const trunkMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#1c1917', roughness: 0.85, metalness: 0.15 }),
    []
  )
  const crown1Mat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#064e3b', roughness: 0.65, metalness: 0.1 }),
    []
  )
  const crown2Mat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#047857', roughness: 0.55, metalness: 0.15 }),
    []
  )
  const crown3Mat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#0f766e', roughness: 0.5, metalness: 0.2 }),
    []
  )
  const rockMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1e293b',
        roughness: 0.82,
        metalness: 0.25,
        flatShading: true,
      }),
    []
  )
  const crystalMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#38bdf8',
        emissive: '#00d4ff',
        emissiveIntensity: 0.9,
        roughness: 0.15,
        metalness: 0.8,
      }),
    []
  )

  const lampPostMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.25, metalness: 0.9 }),
    []
  )
  const ledMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#38bdf8' }), [])
  const baseGeo = useMemo(() => new THREE.CylinderGeometry(0.28, 0.38, 0.4, 8), [])
  const poleGeo = useMemo(() => new THREE.CylinderGeometry(0.08, 0.12, 4.6, 8), [])
  const armGeo = useMemo(() => new THREE.BoxGeometry(1.3, 0.08, 0.12), [])
  const ledGeo = useMemo(() => new THREE.BoxGeometry(0.55, 0.06, 0.2), [])

  const trunkRef = useRef<THREE.InstancedMesh>(null)
  const crown1Ref = useRef<THREE.InstancedMesh>(null)
  const crown2Ref = useRef<THREE.InstancedMesh>(null)
  const crown3Ref = useRef<THREE.InstancedMesh>(null)
  const rockRef = useRef<THREE.InstancedMesh>(null)
  const crystalRef = useRef<THREE.InstancedMesh>(null)

  useEffect(() => {
    const tmp = new THREE.Matrix4()
    const offTrunk = new THREE.Matrix4().makeTranslation(0, 1.3, 0)
    const offC1 = new THREE.Matrix4().makeTranslation(0, 2.9, 0)
    const offC2 = new THREE.Matrix4().makeTranslation(0, 4.1, 0)
    const offC3 = new THREE.Matrix4().makeTranslation(0, 5.15, 0)

    scatter.trees.forEach((m, i) => {
      if (trunkRef.current) trunkRef.current.setMatrixAt(i, tmp.copy(m).multiply(offTrunk))
      if (crown1Ref.current) crown1Ref.current.setMatrixAt(i, tmp.copy(m).multiply(offC1))
      if (crown2Ref.current) crown2Ref.current.setMatrixAt(i, tmp.copy(m).multiply(offC2))
      if (crown3Ref.current) crown3Ref.current.setMatrixAt(i, tmp.copy(m).multiply(offC3))
    })
    ;[trunkRef, crown1Ref, crown2Ref, crown3Ref].forEach((r) => {
      if (r.current) r.current.instanceMatrix.needsUpdate = true
    })

    scatter.rocks.forEach((m, i) => {
      if (rockRef.current) rockRef.current.setMatrixAt(i, m)
    })
    if (rockRef.current) rockRef.current.instanceMatrix.needsUpdate = true

    scatter.crystals.forEach((m, i) => {
      if (crystalRef.current) crystalRef.current.setMatrixAt(i, m)
    })
    if (crystalRef.current) crystalRef.current.instanceMatrix.needsUpdate = true
  }, [scatter])

  const lampCount = quality === 'low' ? 2 : quality === 'medium' ? 4 : 6
  const lamps = useMemo(
    () =>
      ALL_LAMPS.slice(0, lampCount).map((l) => ({
        ...l,
        pos: [l.pos[0], getTerrainHeight(l.pos[0], l.pos[2]), l.pos[2]] as [number, number, number],
      })),
    [lampCount]
  )

  return (
    <group name="world-foliage-and-props">
      {/* Instanced 3-Tier Stylized Pine Trees */}
      <instancedMesh ref={trunkRef} args={[trunkGeo, trunkMat, scatter.trees.length]} />
      <instancedMesh ref={crown1Ref} args={[crown1Geo, crown1Mat, scatter.trees.length]} />
      <instancedMesh ref={crown2Ref} args={[crown2Geo, crown2Mat, scatter.trees.length]} />
      <instancedMesh ref={crown3Ref} args={[crown3Geo, crown3Mat, scatter.trees.length]} />

      {/* Instanced Basalt Boulders & Glowing Cyber Crystals */}
      <instancedMesh ref={rockRef} args={[rockGeo, rockMat, scatter.rocks.length]} />
      {quality !== 'low' && (
        <instancedMesh ref={crystalRef} args={[crystalGeo, crystalMat, scatter.crystals.length]} />
      )}

      {/* Futuristic Streetlight Masts with Soft Radial Light Pools */}
      {lamps.map((lamp, idx) => (
        <group key={`lamp-${idx}`} position={lamp.pos} rotation={[0, lamp.rot, 0]}>
          <mesh position={[0, 0.2, 0]} geometry={baseGeo} material={lampPostMat} />
          <mesh position={[0, 2.5, 0]} geometry={poleGeo} material={lampPostMat} />
          <group position={[0, 4.7, 0]} rotation={[0, 0, 0.4]}>
            <mesh position={[0.6, 0, 0]} geometry={armGeo} material={lampPostMat} />
            <mesh position={[1.1, -0.06, 0]} geometry={ledGeo} material={ledMat} />
          </group>
          <mesh position={[1.0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7.5, 7.5]} />
            <meshBasicMaterial
              map={glowTex}
              color="#00d4ff"
              transparent
              opacity={0.28}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  )
}
