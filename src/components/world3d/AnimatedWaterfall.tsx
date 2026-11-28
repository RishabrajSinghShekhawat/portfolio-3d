import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const waterfallVertex = `
  varying vec2 vUv;
  uniform float uTime;
  void main() {
    vUv = uv;
    vec3 pos = position;
    // Gentle outward billow along cascade fall
    float curve = sin(uv.y * 3.14159) * 0.45;
    pos.z += curve + sin(uv.y * 12.0 - uTime * 3.8) * 0.08;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const waterfallFragment = `
  varying vec2 vUv;
  uniform float uTime;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = vUv;
    float streamA = noise(vec2(uv.x * 10.0, uv.y * 5.0 + uTime * 1.9));
    float streamB = noise(vec2(uv.x * 20.0 + 3.1, uv.y * 9.0 + uTime * 2.9));
    float flow = streamA * 0.6 + streamB * 0.4;

    // Bright crest foam at plunge edge and mist fade into cloud sea below
    float topCrest = smoothstep(0.84, 1.0, uv.y);
    float edgeSoft = smoothstep(0.0, 0.14, uv.x) * (1.0 - smoothstep(0.86, 1.0, uv.x));
    float bottomFade = smoothstep(0.0, 0.28, uv.y);

    vec3 deepTeal = vec3(0.08, 0.46, 0.56);
    vec3 brightFoam = vec3(0.74, 0.96, 0.98);
    vec3 col = mix(deepTeal, brightFoam, smoothstep(0.45, 0.85, flow) + topCrest * 0.65);

    float alpha = (0.36 + flow * 0.45 + topCrest * 0.25) * edgeSoft * bottomFade;
    gl_FragColor = vec4(col, alpha);
  }
`

export default function AnimatedWaterfall({
  position = [4.9, -4.75, -12.6],
  rotation = [0, -0.45, 0],
  width = 2.6,
  height = 10.4,
  reducedMotion = false,
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
  width?: number
  height?: number
  reducedMotion?: boolean
}) {
  const shaderRef = useRef<THREE.ShaderMaterial>(null)
  const mistRef = useRef<THREE.Group>(null)

  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), [])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    if (shaderRef.current && !reducedMotion) {
      shaderRef.current.uniforms.uTime.value += dt
    }
    if (mistRef.current && !reducedMotion) {
      const t = state.clock.elapsedTime
      mistRef.current.children.forEach((child, idx) => {
        child.position.y = Math.sin(t * 1.1 + idx * 1.4) * 0.25
        child.scale.setScalar(0.92 + Math.sin(t * 0.9 + idx) * 0.14)
      })
    }
  })

  return (
    <group position={position} rotation={rotation}>
      {/* Flowing Waterfall Sheet */}
      <mesh>
        <planeGeometry args={[width, height, 12, 28]} />
        <shaderMaterial
          ref={shaderRef}
          vertexShader={waterfallVertex}
          fragmentShader={waterfallFragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Luminous Splash & Rising Mist Clouds at Cascade Base */}
      <group ref={mistRef} position={[0, -height * 0.46, 0.6]}>
        {[-0.9, 0, 0.9, -0.4, 0.5].map((x, idx) => (
          <mesh key={idx} position={[x, (idx % 2) * 0.35, (idx % 3) * 0.3]}>
            <icosahedronGeometry args={[0.75 + (idx % 2) * 0.28, 1]} />
            <meshBasicMaterial
              color="#99f6e4"
              transparent
              opacity={0.14}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}
