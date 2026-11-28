import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const beamVertexShader = `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`

const beamFragmentShader = `
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uOffset;
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    // Soft vertical fade-out toward sky + soft Fresnel edge falloff
    float vFade = smoothstep(0.0, 0.14, vUv.y) * pow(1.0 - vUv.y, 1.7);
    float edge = pow(abs(dot(normalize(vNormalView), normalize(vViewDir))), 1.5);
    float pulse = 0.78 + 0.22 * sin(uTime * 1.8 + uOffset);
    float alpha = vFade * edge * 0.42 * pulse;
    gl_FragColor = vec4(uColor, alpha);
  }
`

const BEAM_DEFS = [
  { pos: [0, 0, -30] as [number, number, number], color: '#00d4ff', radius: 1.5, height: 115, offset: 0 },
  { pos: [35, 0, -10] as [number, number, number], color: '#c084fc', radius: 1.3, height: 105, offset: 1.2 },
  { pos: [-35, 0, -15] as [number, number, number], color: '#fb923c', radius: 1.3, height: 105, offset: 2.4 },
  { pos: [25, 0, 30] as [number, number, number], color: '#facc15', radius: 1.3, height: 100, offset: 3.6 },
  { pos: [-25, 0, 35] as [number, number, number], color: '#34d399', radius: 1.4, height: 120, offset: 4.8 },
  { pos: [0, 0, 48] as [number, number, number], color: '#ec4899', radius: 1.5, height: 118, offset: 6.0 },
]

export default function LandmarkBeams() {
  const sharedGeo = useMemo(() => new THREE.CylinderGeometry(0.45, 1.0, 1, 14, 1, true), [])

  const materials = useMemo(
    () =>
      BEAM_DEFS.map(
        (b) =>
          new THREE.ShaderMaterial({
            uniforms: {
              uTime: { value: 0 },
              uColor: { value: new THREE.Color(b.color) },
              uOffset: { value: b.offset },
            },
            vertexShader: beamVertexShader,
            fragmentShader: beamFragmentShader,
            transparent: true,
            side: THREE.DoubleSide,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
      ),
    []
  )

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    for (let i = 0; i < materials.length; i++) {
      materials[i].uniforms.uTime.value = t
    }
  })

  return (
    <group name="landmark-sky-beams">
      {BEAM_DEFS.map((b, idx) => (
        <mesh
          key={idx}
          geometry={sharedGeo}
          material={materials[idx]}
          position={[b.pos[0], b.height / 2 + 2, b.pos[2]]}
          scale={[b.radius, b.height, b.radius]}
        />
      ))}
    </group>
  )
}
