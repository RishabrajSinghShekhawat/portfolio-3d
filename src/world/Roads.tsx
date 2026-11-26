import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import {
  createPlazaCompassTexture,
  createRadialGlowTexture,
  createRoadAsphaltTexture,
} from './textureEngine'

interface PathDef {
  start: [number, number, number]
  end: [number, number, number]
  color: string
}

const PATH_DEFS: PathDef[] = [
  { start: [0, 0.1, 0], end: [0, 0.1, -28], color: '#00d4ff' },
  { start: [0, 0.1, 0], end: [33, 0.1, -10], color: '#c084fc' },
  { start: [0, 0.1, 0], end: [-33, 0.1, -15], color: '#fb923c' },
  { start: [0, 0.1, 0], end: [23, 0.1, 28], color: '#facc15' },
  { start: [0, 0.1, 0], end: [-23, 0.1, 33], color: '#34d399' },
  { start: [0, 0.1, 0], end: [0, 0.1, 44], color: '#ec4899' },
]

const pulseVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const pulseFragmentShader = `
  uniform float uTime;
  uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    float flow = fract(vUv.y * 5.0 - uTime * 1.4);
    float dash = smoothstep(0.15, 0.5, flow) * (1.0 - smoothstep(0.65, 0.95, flow));
    vec3 col = uColor * (0.65 + dash * 1.15);
    gl_FragColor = vec4(col, 1.0);
  }
`

const BOLLARD_COUNT = 8

export default function Roads() {
  const holoRingRef = useRef<THREE.Mesh>(null)
  const bollardBodyRef = useRef<THREE.InstancedMesh>(null)
  const bollardCapRef = useRef<THREE.InstancedMesh>(null)

  const roadTexture = useMemo(() => createRoadAsphaltTexture(), [])
  const compassTexture = useMemo(() => createPlazaCompassTexture(), [])
  const glowTexture = useMemo(() => createRadialGlowTexture(), [])

  const roadMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: roadTexture,
        roughness: 0.45,
        metalness: 0.35,
      }),
    [roadTexture]
  )
  const curbMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.78, roughness: 0.3 }),
    []
  )

  const bollardBodyGeo = useMemo(() => new THREE.CylinderGeometry(0.1, 0.14, 0.75, 8), [])
  const bollardCapGeo = useMemo(() => new THREE.CylinderGeometry(0.11, 0.11, 0.14, 8), [])
  const bollardCapMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#38bdf8' }), [])

  const roadLayout = useMemo(
    () =>
      PATH_DEFS.map((p) => {
        const dx = p.end[0] - p.start[0]
        const dz = p.end[2] - p.start[2]
        const length = Math.sqrt(dx * dx + dz * dz)
        const angle = Math.atan2(dx, dz)
        const midX = (p.start[0] + p.end[0]) / 2
        const midZ = (p.start[2] + p.end[2]) / 2
        return {
          length,
          angle,
          midX,
          midZ,
          color: p.color,
          pulseMat: new THREE.ShaderMaterial({
            uniforms: {
              uTime: { value: 0 },
              uColor: { value: new THREE.Color(p.color) },
            },
            vertexShader: pulseVertexShader,
            fragmentShader: pulseFragmentShader,
          }),
        }
      }),
    []
  )

  useEffect(() => {
    const pos = new THREE.Vector3()
    const quat = new THREE.Quaternion()
    const scale = new THREE.Vector3(1, 1, 1)
    const mat = new THREE.Matrix4()
    const radius = 8.4

    for (let i = 0; i < BOLLARD_COUNT; i++) {
      const a = (i / BOLLARD_COUNT) * Math.PI * 2 + Math.PI / 8
      const x = Math.cos(a) * radius
      const z = Math.sin(a) * radius

      if (bollardBodyRef.current) {
        pos.set(x, 0.68, z)
        mat.compose(pos, quat, scale)
        bollardBodyRef.current.setMatrixAt(i, mat)
      }
      if (bollardCapRef.current) {
        pos.set(x, 1.12, z)
        mat.compose(pos, quat, scale)
        bollardCapRef.current.setMatrixAt(i, mat)
      }
    }
    if (bollardBodyRef.current) bollardBodyRef.current.instanceMatrix.needsUpdate = true
    if (bollardCapRef.current) bollardCapRef.current.instanceMatrix.needsUpdate = true
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (holoRingRef.current) {
      holoRingRef.current.rotation.z = t * 0.18
    }
    for (let i = 0; i < roadLayout.length; i++) {
      roadLayout[i].pulseMat.uniforms.uTime.value = t
    }
  })

  return (
    <group name="world-walkways">
      {/* Outer Brushed Titanium Plaza Base */}
      <mesh position={[0, 0.15, 0]} receiveShadow>
        <cylinderGeometry args={[9.2, 9.8, 0.3, 32]} />
        <meshStandardMaterial color="#0b1329" roughness={0.28} metalness={0.85} />
      </mesh>

      {/* Obsidian Cyber-Compass Glass Centerpiece */}
      <mesh position={[0, 0.31, 0]} receiveShadow>
        <cylinderGeometry args={[6.4, 6.4, 0.05, 36]} />
        <meshStandardMaterial
          map={compassTexture}
          emissive="#ffffff"
          emissiveMap={compassTexture}
          emissiveIntensity={0.45}
          roughness={0.18}
          metalness={0.85}
        />
      </mesh>

      {/* Crisp Neon Perimeter Ring & Rotating Compass Tick Overlay */}
      <mesh position={[0, 0.32, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[8.75, 9.0, 48]} />
        <meshBasicMaterial color="#00d4ff" side={THREE.DoubleSide} />
      </mesh>

      <mesh ref={holoRingRef} position={[0, 0.33, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[6.55, 6.72, 32, 1, 0, Math.PI * 1.4]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>

      {/* Soft Central Plaza Ground Glow Decal */}
      <mesh position={[0, 0.34, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 18]} />
        <meshBasicMaterial
          map={glowTexture}
          color="#00d4ff"
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Instanced Illuminated Plaza Bollards */}
      <instancedMesh ref={bollardBodyRef} args={[bollardBodyGeo, curbMat, BOLLARD_COUNT]} />
      <instancedMesh ref={bollardCapRef} args={[bollardCapGeo, bollardCapMat, BOLLARD_COUNT]} />

      {/* Solid Highways with Animated Directional Energy Conduits */}
      {roadLayout.map((r, idx) => (
        <group key={idx} position={[r.midX, 0.12, r.midZ]} rotation={[0, r.angle, 0]}>
          <mesh material={roadMat} receiveShadow>
            <boxGeometry args={[3.4, 0.2, r.length]} />
          </mesh>

          <mesh position={[0, 0.105, 0]} rotation={[-Math.PI / 2, 0, 0]} material={r.pulseMat}>
            <planeGeometry args={[0.24, r.length * 0.98]} />
          </mesh>

          <mesh position={[-1.75, 0.06, 0]} material={curbMat}>
            <boxGeometry args={[0.22, 0.28, r.length]} />
          </mesh>
          <mesh position={[1.75, 0.06, 0]} material={curbMat}>
            <boxGeometry args={[0.22, 0.28, r.length]} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
