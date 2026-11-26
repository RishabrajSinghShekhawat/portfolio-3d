import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Stars, Environment as DreiEnvironment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { useGameStore } from '../stores/gameStore'

const skyVertexShader = `
  varying vec3 vLocalDir;
  void main() {
    vLocalDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const skyFragmentShader = `
  uniform float uTime;
  uniform vec3 uZenithColor;
  uniform vec3 uMidColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uSunDir;
  uniform vec3 uSunGlowColor;
  uniform float uAuroraStrength;

  varying vec3 vLocalDir;

  void main() {
    vec3 dir = normalize(vLocalDir);
    float h = clamp(dir.y, -0.2, 1.0);

    // Rich 3-stop atmospheric sky gradient
    vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.28, h));
    col = mix(col, uZenithColor, smoothstep(0.24, 0.88, h));

    // Horizon atmospheric haze band
    float horizonBand = exp(-abs(dir.y) * 9.0);
    col += uHorizonColor * horizonBand * 0.25;

    // Solar / Lunar atmospheric halo scatter
    float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
    col += uSunGlowColor * pow(sunDot, 12.0) * 0.45;
    col += uSunGlowColor * pow(sunDot, 140.0) * 0.9;

    // Subtle animated aurora curtains during night mode
    if (uAuroraStrength > 0.01 && dir.y > 0.04) {
      float wave1 = sin(dir.x * 5.0 + uTime * 0.25 + sin(dir.z * 3.0) * 1.4);
      float wave2 = cos(dir.z * 6.0 - uTime * 0.2 + dir.x * 2.5);
      float curtain = smoothstep(0.15, 0.95, (wave1 + wave2) * 0.5);
      float elevMask = smoothstep(0.05, 0.35, dir.y) * (1.0 - smoothstep(0.45, 0.85, dir.y));
      vec3 auroraCol = mix(vec3(0.06, 0.82, 0.65), vec3(0.42, 0.35, 0.96), sin(dir.x * 3.0 + uTime * 0.15) * 0.5 + 0.5);
      col += auroraCol * curtain * elevMask * uAuroraStrength * 0.38;
    }

    gl_FragColor = vec4(col, 1.0);
  }
`

const SKY_PRESETS = {
  sunset: {
    zenith: new THREE.Color('#09102e'),
    mid: new THREE.Color('#3b2454'),
    horizon: new THREE.Color('#f97352'),
    sunDir: new THREE.Vector3(80, 16, -60),
    lightPos: [80, 40, -60] as [number, number, number],
    sunGlow: new THREE.Color('#ffbe7b'),
    sunColor: '#ffd9b3',
    sunIntensity: 2.1,
    ambientColor: '#a5b4fc',
    ambientIntensity: 0.72,
    fogColor: '#24193d',
    fogNear: 55,
    fogFar: 235,
    hemiSky: '#c7d2fe',
    hemiGround: '#1e293b',
    iblTop: '#fb923c',
    iblHorizon: '#38bdf8',
    aurora: 0.15,
    discColor: '#ffd79a',
    discRadius: 9,
  },
  night: {
    zenith: new THREE.Color('#02040d'),
    mid: new THREE.Color('#071029'),
    horizon: new THREE.Color('#0f2045'),
    sunDir: new THREE.Vector3(-40, 52, 50),
    lightPos: [-40, 70, 50] as [number, number, number],
    sunGlow: new THREE.Color('#93c5fd'),
    sunColor: '#a5b4fc',
    sunIntensity: 1.3,
    ambientColor: '#4f46e5',
    ambientIntensity: 0.68,
    fogColor: '#04091a',
    fogNear: 45,
    fogFar: 220,
    hemiSky: '#818cf8',
    hemiGround: '#0f172a',
    iblTop: '#4f46e5',
    iblHorizon: '#06b6d4',
    aurora: 1.0,
    discColor: '#dbeafe',
    discRadius: 6,
  },
  day: {
    zenith: new THREE.Color('#0c4a8a'),
    mid: new THREE.Color('#3886c9'),
    horizon: new THREE.Color('#9bd3f5'),
    sunDir: new THREE.Vector3(50, 75, 30),
    lightPos: [50, 95, 30] as [number, number, number],
    sunGlow: new THREE.Color('#fffbeb'),
    sunColor: '#fffcf0',
    sunIntensity: 2.3,
    ambientColor: '#bae6fd',
    ambientIntensity: 0.8,
    fogColor: '#1a4a78',
    fogNear: 65,
    fogFar: 255,
    hemiSky: '#e0f2fe',
    hemiGround: '#1e293b',
    iblTop: '#e0f2fe',
    iblHorizon: '#38bdf8',
    aurora: 0.0,
    discColor: '#fff8db',
    discRadius: 7.5,
  },
}

export default function SkyEnvironment() {
  const quality = useGameStore((s) => s.quality)
  const timeOfDay = useGameStore((s) => s.timeOfDay)
  const matRef = useRef<THREE.ShaderMaterial>(null)

  const isLow = quality === 'low'
  const starCount = isLow ? 450 : quality === 'medium' ? 1200 : 2200
  const cfg = SKY_PRESETS[timeOfDay]

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uZenithColor: { value: cfg.zenith.clone() },
      uMidColor: { value: cfg.mid.clone() },
      uHorizonColor: { value: cfg.horizon.clone() },
      uSunDir: { value: cfg.sunDir.clone() },
      uSunGlowColor: { value: cfg.sunGlow.clone() },
      uAuroraStrength: { value: cfg.aurora },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  useFrame((state) => {
    if (!matRef.current) return
    const u = matRef.current.uniforms
    u.uTime.value = state.clock.getElapsedTime()
    u.uZenithColor.value.copy(cfg.zenith)
    u.uMidColor.value.copy(cfg.mid)
    u.uHorizonColor.value.copy(cfg.horizon)
    u.uSunDir.value.copy(cfg.sunDir)
    u.uSunGlowColor.value.copy(cfg.sunGlow)
    u.uAuroraStrength.value = cfg.aurora
  })

  const celestialPos: [number, number, number] = useMemo(() => {
    const v = cfg.sunDir.clone().normalize().multiplyScalar(230)
    return [v.x, v.y, v.z]
  }, [cfg.sunDir])

  return (
    <>
      <color attach="background" args={[cfg.fogColor]} />

      {/* Custom Atmospheric Sky Dome Shader (with Aurora at night) */}
      <mesh frustumCulled={false}>
        <sphereGeometry args={[280, 28, 18]} />
        <shaderMaterial
          ref={matRef}
          uniforms={uniforms}
          vertexShader={skyVertexShader}
          fragmentShader={skyFragmentShader}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Celestial Sun / Moon Orb */}
      <mesh position={celestialPos}>
        <sphereGeometry args={[cfg.discRadius, 16, 16]} />
        <meshBasicMaterial color={cfg.discColor} fog={false} />
      </mesh>

      {/* Crisp Starfield during Sunset & Night */}
      {timeOfDay !== 'day' && (
        <Stars
          radius={220}
          depth={40}
          count={timeOfDay === 'night' ? starCount : Math.floor(starCount * 0.55)}
          factor={timeOfDay === 'night' ? 4.5 : 3}
          saturation={0.2}
          fade={false}
          speed={0.18}
        />
      )}

      {/* Key Directional Light — sharp soft shadows with normalBias on high */}
      <directionalLight
        position={cfg.lightPos}
        intensity={cfg.sunIntensity}
        color={cfg.sunColor}
        castShadow={quality === 'high'}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-65}
        shadow-camera-right={65}
        shadow-camera-top={65}
        shadow-camera-bottom={-65}
        shadow-camera-near={5}
        shadow-camera-far={220}
        shadow-bias={-0.0003}
        shadow-normalBias={0.04}
      />

      <ambientLight intensity={cfg.ambientIntensity} color={cfg.ambientColor} />
      <hemisphereLight args={[cfg.hemiSky, cfg.hemiGround, 0.8]} />
      <fog attach="fog" args={[cfg.fogColor, cfg.fogNear, cfg.fogFar]} />

      {/* Procedural IBL Reflections (zero external downloads) */}
      {!isLow && (
        <DreiEnvironment key={timeOfDay} resolution={64} frames={1} environmentIntensity={0.8}>
          <Lightformer
            form="rect"
            intensity={1.7}
            color={cfg.iblTop}
            position={[0, 12, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[24, 24, 1]}
          />
          <Lightformer
            form="ring"
            intensity={1.4}
            color={cfg.iblHorizon}
            position={[0, 3, -12]}
            scale={[18, 18, 1]}
          />
          <Lightformer
            form="rect"
            intensity={0.9}
            color="#38bdf8"
            position={[-14, 4, 10]}
            scale={[14, 6, 1]}
          />
        </DreiEnvironment>
      )}
    </>
  )
}
