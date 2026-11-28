import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore } from '../stores/gameStore'

const vertexShader = `
  uniform float uTime;
  uniform float uSize;
  attribute float aSpeed;
  attribute float aPhase;
  attribute float aHue;
  varying float vHue;
  varying float vPulse;

  void main() {
    vHue = aHue;
    vec3 pos = position;
    pos.y = mod(pos.y + uTime * aSpeed, 21.0) + 0.4;
    pos.x += sin(uTime * 0.65 + aPhase) * 1.4;
    pos.z += cos(uTime * 0.55 + aPhase) * 1.4;
    vPulse = 0.6 + 0.4 * sin(uTime * 2.4 + aPhase);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = uSize * (340.0 / max(1.0, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
  }
`

const fragmentShader = `
  uniform float uOpacity;
  varying float vHue;
  varying float vPulse;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float halo = pow(1.0 - dist * 2.0, 2.0);
    vec3 cCyan = vec3(0.22, 0.78, 0.99);
    vec3 cGold = vec3(0.98, 0.80, 0.25);
    vec3 col = mix(cCyan, cGold, vHue);
    gl_FragColor = vec4(col, halo * uOpacity * vPulse);
  }
`

export default function Particles() {
  const quality = useGameStore((s) => s.quality)
  const matRef = useRef<THREE.ShaderMaterial>(null)

  const count = quality === 'medium' ? 90 : 180

  const { positions, speeds, phases, hues } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const spd = new Float32Array(count)
    const ph = new Float32Array(count)
    const h = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 135
      pos[i * 3 + 1] = Math.random() * 20
      pos[i * 3 + 2] = (Math.random() - 0.5) * 135
      spd[i] = 0.18 + Math.random() * 0.42
      ph[i] = Math.random() * Math.PI * 2
      h[i] = Math.random() > 0.72 ? 1.0 : 0.0
    }
    return { positions: pos, speeds: spd, phases: ph, hues: h }
  }, [count])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 0.22 },
      uOpacity: { value: 0.85 },
    }),
    []
  )

  useFrame((state) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.getElapsedTime()
    }
  })

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSpeed" args={[speeds, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
        <bufferAttribute attach="attributes-aHue" args={[hues, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}
