import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import { RigidBody, CuboidCollider } from '@react-three/rapier'
import * as THREE from 'three'
import { createRadialGlowTexture } from '../textureEngine'

const NODE_COUNT = 22

export default function NeuralDome() {
  const brainRef = useRef<THREE.Group>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const nodesRef = useRef<THREE.InstancedMesh>(null)

  const glowTex = useMemo(() => createRadialGlowTexture(), [])
  const nodeGeo = useMemo(() => new THREE.SphereGeometry(1, 8, 8), [])
  const nodeMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffffff' }), [])
  const stanchionGeo = useMemo(() => new THREE.CylinderGeometry(0.25, 0.35, 4.5, 8), [])
  const stanchionMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#1e1b4b', metalness: 0.9, roughness: 0.2 }),
    []
  )

  // Deterministic neural network positions & synaptic web edges (1 lineSegments draw call!)
  const { nodeData, lineGeometry } = useMemo(() => {
    const palette = [
      new THREE.Color('#ec4899'),
      new THREE.Color('#f43f5e'),
      new THREE.Color('#a855f7'),
      new THREE.Color('#38bdf8'),
    ]
    const list: { pos: THREE.Vector3; scale: number; color: THREE.Color }[] = []

    for (let i = 0; i < NODE_COUNT; i++) {
      const u = (i * 0.6180339887) % 1
      const v = (i + 0.5) / NODE_COUNT
      const theta = u * 2.0 * Math.PI
      const phi = Math.acos(2.0 * v - 1.0)
      const r = 2.0 + (i % 3) * 0.45
      list.push({
        pos: new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi)
        ),
        scale: 0.13 + (i % 3) * 0.035,
        color: palette[i % palette.length],
      })
    }

    const edgeVertices: number[] = []
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        if (list[i].pos.distanceTo(list[j].pos) < 2.2) {
          edgeVertices.push(
            list[i].pos.x,
            list[i].pos.y,
            list[i].pos.z,
            list[j].pos.x,
            list[j].pos.y,
            list[j].pos.z
          )
        }
      }
      // Connect inner neurons directly to nucleus center
      if (i % 3 === 0) {
        edgeVertices.push(0, 0, 0, list[i].pos.x, list[i].pos.y, list[i].pos.z)
      }
    }

    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgeVertices, 3))
    return { nodeData: list, lineGeometry: lineGeo }
  }, [])

  useEffect(() => {
    const mesh = nodesRef.current
    if (!mesh) return

    const quat = new THREE.Quaternion()
    const scaleVec = new THREE.Vector3()
    const matrix = new THREE.Matrix4()

    nodeData.forEach((n, i) => {
      scaleVec.set(n.scale, n.scale, n.scale)
      matrix.compose(n.pos, quat, scaleVec)
      mesh.setMatrixAt(i, matrix)
      mesh.setColorAt(i, n.color)
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [nodeData])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (brainRef.current) {
      brainRef.current.rotation.y = t * 0.28
      brainRef.current.rotation.x = Math.sin(t * 0.5) * 0.12
      brainRef.current.position.y = 5.6 + Math.sin(t * 1.5) * 0.22
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.35
    }
  })

  return (
    <group position={[0, 0, 48]}>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[9.5, 5, 9.5]} position={[0, 5, 0]} />

        <mesh position={[0, 0.4, 0]} receiveShadow>
          <cylinderGeometry args={[11.2, 12.2, 0.8, 28]} />
          <meshStandardMaterial color="#0b1329" roughness={0.3} metalness={0.85} />
        </mesh>

        <mesh position={[0, 1.0, 0]} receiveShadow>
          <cylinderGeometry args={[9.6, 9.9, 0.4, 28]} />
          <meshStandardMaterial color="#111d38" roughness={0.35} metalness={0.75} />
        </mesh>

        {[0, 60, 120, 180, 240, 300].map((deg, i) => {
          const rad = (deg * Math.PI) / 180
          return (
            <mesh
              key={i}
              position={[Math.cos(rad) * 9.2, 3.2, Math.sin(rad) * 9.2]}
              geometry={stanchionGeo}
              material={stanchionMat}
              castShadow
            />
          )
        })}
      </RigidBody>

      {/* Geodesic Glass Dome + Outer Luminous Wireframe Lattice */}
      <mesh position={[0, 1.2, 0]}>
        <sphereGeometry args={[9.4, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#7e22ce"
          emissiveIntensity={0.35}
          roughness={0.08}
          metalness={0.92}
          transparent
          opacity={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, 1.2, 0]}>
        <sphereGeometry args={[9.45, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshBasicMaterial color="#ec4899" wireframe transparent opacity={0.28} />
      </mesh>

      <mesh ref={ringRef} position={[0, 4.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[8.2, 0.06, 8, 36]} />
        <meshBasicMaterial color="#ec4899" />
      </mesh>

      {/* 3D Animated Neural Synaptic Brain Web */}
      <group ref={brainRef} position={[0, 5.6, 0]}>
        <mesh>
          <sphereGeometry args={[0.95, 16, 16]} />
          <meshStandardMaterial
            color="#f472b6"
            emissive="#ec4899"
            emissiveIntensity={1.6}
            roughness={0.15}
          />
        </mesh>

        <mesh>
          <icosahedronGeometry args={[2.55, 1]} />
          <meshBasicMaterial color="#ec4899" wireframe transparent opacity={0.25} />
        </mesh>

        <lineSegments geometry={lineGeometry}>
          <lineBasicMaterial color="#38bdf8" transparent opacity={0.55} />
        </lineSegments>

        <instancedMesh ref={nodesRef} args={[nodeGeo, nodeMat, NODE_COUNT]} />
      </group>

      {/* Grand Entrance Threshold + Magenta Floor Halo */}
      <group position={[0, 1.2, -9.4]}>
        <mesh position={[0, 1.2, 0]}>
          <boxGeometry args={[4.4, 0.25, 1.6]} />
          <meshStandardMaterial color="#1e1b4b" metalness={0.9} />
        </mesh>
        <mesh position={[0, 0, 0.2]}>
          <planeGeometry args={[3.4, 2.4]} />
          <meshBasicMaterial color="#ec4899" transparent opacity={0.55} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <mesh position={[0, 1.25, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[16, 16]} />
        <meshBasicMaterial
          map={glowTex}
          color="#ec4899"
          transparent
          opacity={0.28}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <group position={[0, 4.3, -10.6]}>
        <Text
          fontSize={0.62}
          color="#ec4899"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.04}
          outlineColor="#3b0764"
        >
          AI NEURAL DOME
        </Text>
        <Text position={[0, -0.6, 0]} fontSize={0.28} color="#e0e7ff" anchorX="center" anchorY="middle">
          RESEARCH &bull; GENERATIVE MODELS &bull; ARCHITECTURES
        </Text>
      </group>
    </group>
  )
}
