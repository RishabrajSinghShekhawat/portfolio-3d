import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'
import { worldMotion } from './worldState'

const skyVertex = `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const skyFragment = `
  uniform float uTime;
  uniform float uScroll;
  uniform vec3 uZenithA;
  uniform vec3 uHorizonA;
  uniform vec3 uZenithB;
  uniform vec3 uHorizonB;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  varying vec3 vDir;

  void main() {
    vec3 dir = normalize(vDir);
    float h = clamp(dir.y * 0.85 + 0.18, 0.0, 1.0);

    vec3 zenith = mix(uZenithA, uZenithB, smoothstep(0.0, 1.0, uScroll));
    vec3 horizon = mix(uHorizonA, uHorizonB, smoothstep(0.0, 1.0, uScroll));

    vec3 col = mix(horizon, zenith, smoothstep(0.05, 0.82, h));

    // Warm golden solar / twilight atmospheric scatter
    float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
    col += uSunColor * pow(sunDot, 10.0) * 0.28;
    col += uSunColor * pow(sunDot, 90.0) * 0.52;

    // Subtle upper-sky aurora ribbons
    if (dir.y > 0.02) {
      float wave = sin(dir.x * 4.5 + uTime * 0.16 + sin(dir.z * 3.0) * 1.1);
      float ribbon = smoothstep(0.1, 0.95, wave * 0.5 + 0.5);
      float mask = smoothstep(0.02, 0.35, dir.y) * (1.0 - smoothstep(0.45, 0.9, dir.y));
      vec3 tealMist = vec3(0.08, 0.55, 0.58);
      vec3 goldVeil = vec3(0.75, 0.52, 0.22);
      vec3 auroraCol = mix(tealMist, goldVeil, uScroll * 0.65);
      col += auroraCol * ribbon * mask * 0.18;
    }

    gl_FragColor = vec4(col, 1.0);
  }
`

export default function IslandAtmosphere({
  isMobile,
  reducedMotion,
}: {
  isMobile: boolean
  reducedMotion: boolean
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null)
  const fogRef = useRef<THREE.FogExp2>(null)
  const rayGroupRef = useRef<THREE.Group>(null)

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uZenithA: { value: new THREE.Color('#040814') },
      uHorizonA: { value: new THREE.Color('#132d40') },
      uZenithB: { value: new THREE.Color('#070d1f') },
      uHorizonB: { value: new THREE.Color('#26283e') },
      uSunDir: { value: new THREE.Vector3(0.58, 0.24, -0.78) },
      uSunColor: { value: new THREE.Color('#fbbf6a') },
    }),
    [],
  )

  const fogColorA = useMemo(() => new THREE.Color('#0c1e2e'), [])
  const fogColorB = useMemo(() => new THREE.Color('#141c30'), [])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    if (matRef.current) {
      if (!reducedMotion) {
        matRef.current.uniforms.uTime.value += dt
      }
      matRef.current.uniforms.uScroll.value = THREE.MathUtils.lerp(
        matRef.current.uniforms.uScroll.value,
        worldMotion.scrollProgress,
        0.06,
      )
    }
    if (fogRef.current) {
      fogRef.current.color.lerpColors(fogColorA, fogColorB, worldMotion.scrollProgress)
    }
    if (rayGroupRef.current && !reducedMotion) {
      rayGroupRef.current.rotation.z =
        -0.36 + Math.sin(performance.now() * 0.00025) * 0.025
    }
  })

  return (
    <>
      <fogExp2 ref={fogRef} attach="fog" args={['#0c1e2e', 0.0115]} />

      {/* Atmospheric Twilight Sky Dome */}
      <mesh scale={[240, 240, 240]}>
        <sphereGeometry args={[1, 32, 20]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={skyVertex}
          fragmentShader={skyFragment}
          uniforms={uniforms}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Soft Upper Sky Stars */}
      <Stars
        radius={130}
        depth={45}
        count={isMobile ? 420 : 1200}
        factor={2.6}
        saturation={0.2}
        fade
        speed={reducedMotion ? 0 : 0.22}
      />

      {/* Ambient, Hemisphere & Warm Key Sunlight */}
      <ambientLight intensity={0.48} color="#9ec5e6" />
      <hemisphereLight args={['#a5f3fc', '#0d1526', 0.65]} />
      <directionalLight
        position={[32, 34, -22]}
        intensity={1.95}
        color="#ffdba8"
        castShadow={!isMobile}
        shadow-mapSize={isMobile ? [512, 512] : [1024, 1024]}
        shadow-camera-near={2}
        shadow-camera-far={130}
        shadow-camera-left={-35}
        shadow-camera-right={35}
        shadow-camera-top={35}
        shadow-camera-bottom={-35}
        shadow-bias={-0.0006}
      />
      {/* Muted Teal Bounce Fill from Cloud Sea Below */}
      <directionalLight position={[-28, -14, 18]} intensity={0.72} color="#2dd4bf" />

      {/* Volumetric-Style Light Rays Streaming Across the Archipelago */}
      <group ref={rayGroupRef} position={[14, 18, -32]} rotation={[0.15, -0.25, -0.36]}>
        {[
          { x: -10, s: 12, o: 0.05 },
          { x: 2, s: 18, o: 0.065 },
          { x: 14, s: 10, o: 0.04 },
        ].map((ray, idx) => (
          <mesh key={idx} position={[ray.x, 0, idx * -5]}>
            <cylinderGeometry args={[ray.s * 0.25, ray.s, 72, 16, 1, true]} />
            <meshBasicMaterial
              color="#fcd38d"
              transparent
              opacity={ray.o}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </>
  )
}
