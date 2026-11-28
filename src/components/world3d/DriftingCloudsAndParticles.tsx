import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { worldMotion } from './worldState'

const particleVertex = `
  attribute float aScale;
  attribute float aPhase;
  uniform float uTime;
  varying float vAlpha;
  varying float vPhase;
  void main() {
    vPhase = aPhase;
    vec3 pos = position;
    pos.y += mod(uTime * 0.42 + aPhase * 8.0, 18.0) - 9.0;
    pos.x += sin(uTime * 0.35 + aPhase * 6.28) * 0.65;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * (220.0 / max(-mvPos.z, 1.0));
    vAlpha = 0.42 + 0.38 * sin(uTime * 1.4 + aPhase * 12.0);
    gl_Position = projectionMatrix * mvPos;
  }
`

const particleFragment = `
  varying float vAlpha;
  varying float vPhase;
  void main() {
    float d = distance(gl_PointCoord, vec2(0.5));
    if (d > 0.5) discard;
    float soft = pow(1.0 - d * 2.0, 2.0);
    vec3 teal = vec3(0.37, 0.92, 0.83);
    vec3 gold = vec3(0.98, 0.78, 0.36);
    vec3 col = mix(teal, gold, step(0.68, fract(vPhase * 7.3)));
    gl_FragColor = vec4(col, soft * vAlpha);
  }
`

export default function DriftingCloudsAndParticles({
  isMobile,
  reducedMotion,
}: {
  isMobile: boolean
  reducedMotion: boolean
}) {
  const cloudGroupRef = useRef<THREE.Group>(null)
  const particleMatRef = useRef<THREE.ShaderMaterial>(null)
  const mountainRef = useRef<THREE.InstancedMesh>(null)

  const cloudData = useMemo(() => {
    const count = isMobile ? 8 : 16
    return Array.from({ length: count }, (_, i) => ({
      x: ((i % 4) - 1.5) * 24 + Math.sin(i * 2.1) * 6,
      y: -7 - Math.floor(i / 4) * 6.2 + (i % 2) * 1.5,
      z: -20 - i * 5.2,
      scale: 2.2 + (i % 3) * 0.95,
      speed: 0.45 + (i % 4) * 0.16,
    }))
  }, [isMobile])

  // Populate Distant Horizon Mountain Silhouettes
  const mountainGeo = useMemo(() => new THREE.ConeGeometry(1, 1, 5), [])
  const mountainMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0a1628',
        roughness: 0.95,
        metalness: 0.08,
        flatShading: true,
      }),
    [],
  )

  useEffect(() => {
    const mesh = mountainRef.current
    if (!mesh) return
    const dummy = new THREE.Object3D()
    for (let i = 0; i < 24; i++) {
      const spread = (i - 12) * 14
      const h = 36 + ((i * 19) % 34)
      const w = 22 + ((i * 13) % 18)
      dummy.position.set(spread, -24 + h * 0.35, -125 - (i % 4) * 14)
      dummy.rotation.set(0, i * 0.55, 0)
      dummy.scale.set(w, h, w * 0.8)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  }, [])

  // Atmospheric Dust & Luminous Firefly Geometry
  const particleGeo = useMemo(() => {
    const count = isMobile ? 60 : 170
    const positions = new Float32Array(count * 3)
    const scales = new Float32Array(count)
    const phases = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 46
      positions[i * 3 + 1] = -Math.random() * 28 + 5
      positions[i * 3 + 2] = -6 - Math.random() * 88
      scales[i] = 0.6 + Math.random() * 1.5
      phases[i] = Math.random()
    }

    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    g.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))
    g.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))
    return g
  }, [isMobile])

  const particleUniforms = useMemo(() => ({ uTime: { value: 0 } }), [])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    if (reducedMotion) return

    if (particleMatRef.current) {
      particleMatRef.current.uniforms.uTime.value += dt
    }

    if (cloudGroupRef.current) {
      cloudGroupRef.current.children.forEach((cloud, idx) => {
        const cfg = cloudData[idx]
        if (!cfg) return
        cloud.position.x += cfg.speed * dt
        if (cloud.position.x > 52) {
          cloud.position.x = -52
        }
        cloud.position.x += worldMotion.pointerX * 0.004
      })
    }
  })

  return (
    <group>
      {/* Distant Architectural & Alpine Horizon Ridges */}
      <instancedMesh ref={mountainRef} args={[mountainGeo, mountainMat, 24]} />

      {/* Layered Translucent Drifting Clouds */}
      <group ref={cloudGroupRef}>
        {cloudData.map((c, idx) => (
          <group key={idx} position={[c.x, c.y, c.z]} scale={c.scale}>
            <mesh position={[0, 0, 0]}>
              <icosahedronGeometry args={[1.6, 1]} />
              <meshStandardMaterial
                color="#94a3b8"
                emissive="#132a3c"
                emissiveIntensity={0.35}
                transparent
                opacity={0.22}
                roughness={0.95}
                depthWrite={false}
              />
            </mesh>
            <mesh position={[1.45, -0.22, 0.25]}>
              <icosahedronGeometry args={[1.15, 1]} />
              <meshStandardMaterial
                color="#cbd5e1"
                emissive="#0f2537"
                emissiveIntensity={0.3}
                transparent
                opacity={0.18}
                roughness={0.95}
                depthWrite={false}
              />
            </mesh>
            <mesh position={[-1.35, -0.26, -0.2]}>
              <icosahedronGeometry args={[1.25, 1]} />
              <meshStandardMaterial
                color="#64748b"
                emissive="#112233"
                emissiveIntensity={0.3}
                transparent
                opacity={0.2}
                roughness={0.95}
                depthWrite={false}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Luminous Floating Dust & Atmospheric Fireflies */}
      <points geometry={particleGeo}>
        <shaderMaterial
          ref={particleMatRef}
          vertexShader={particleVertex}
          fragmentShader={particleFragment}
          uniforms={particleUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}
