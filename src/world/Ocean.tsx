import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore } from '../stores/gameStore'

const waterVertexShader = `
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`

const waterFragmentShader = `
  uniform float uTime;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uWaterDeep;
  uniform vec3 uWaterShallow;
  uniform vec3 uSkyHorizon;
  uniform vec3 uFogColor;
  uniform float uFogNear;
  uniform float uFogFar;

  varying vec3 vWorldPos;

  void main() {
    vec2 p = vWorldPos.xz;
    float distToCenter = length(p);

    // Multi-directional analytical wave slopes (zero texture sampling)
    float w1 = sin(p.x * 0.28 + uTime * 1.3 + p.y * 0.14);
    float w2 = cos(p.y * 0.34 - uTime * 1.1 + p.x * 0.19);
    float w3 = sin((p.x - p.y) * 0.55 + uTime * 2.1);

    float nx = (cos(p.x * 0.28 + uTime * 1.3 + p.y * 0.14) * 0.055 + cos((p.x - p.y) * 0.55 + uTime * 2.1) * 0.03);
    float nz = (-sin(p.y * 0.34 - uTime * 1.1 + p.x * 0.19) * 0.055 - cos((p.x - p.y) * 0.55 + uTime * 2.1) * 0.03);
    vec3 normal = normalize(vec3(nx, 1.0, nz));

    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.4);

    // Coastal depth shading & animated shoreline foam rings
    float shoreBlend = smoothstep(66.0, 115.0, distToCenter);
    vec3 baseWater = mix(uWaterShallow, uWaterDeep, shoreBlend);
    baseWater += (w1 + w2 + w3) * 0.012;

    // Horizon reflection via Fresnel
    vec3 col = mix(baseWater, uSkyHorizon, clamp(fresnel * 0.82, 0.0, 0.88));

    // Specular sunlight / moonlight shimmer along wave crests
    vec3 halfVec = normalize(normalize(uSunDir) + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 96.0);
    col += uSunColor * spec * 1.15;

    // Animated neon shoreline foam band near island rim
    float foamWave = sin(distToCenter * 0.9 - uTime * 2.4) * 0.5 + 0.5;
    float shoreBand = exp(-pow((distToCenter - 78.5) / 4.2, 2.0));
    col += vec3(0.22, 0.78, 0.98) * shoreBand * (0.28 + 0.32 * foamWave);

    // Smooth atmospheric fog blend at far horizon
    float viewDist = length(cameraPosition - vWorldPos);
    float fogFactor = smoothstep(uFogNear, uFogFar, viewDist);
    col = mix(col, uFogColor, fogFactor);

    gl_FragColor = vec4(col, 1.0);
  }
`

const OCEAN_THEMES = {
  sunset: {
    sunDir: new THREE.Vector3(80, 22, -60),
    sunColor: new THREE.Color('#ffb870'),
    waterDeep: new THREE.Color('#061229'),
    waterShallow: new THREE.Color('#0c3354'),
    skyHorizon: new THREE.Color('#4c2f59'),
    fogColor: new THREE.Color('#24193d'),
    fogNear: 55,
    fogFar: 235,
  },
  night: {
    sunDir: new THREE.Vector3(-40, 55, 50),
    sunColor: new THREE.Color('#93c5fd'),
    waterDeep: new THREE.Color('#020714'),
    waterShallow: new THREE.Color('#081e3b'),
    skyHorizon: new THREE.Color('#0b1736'),
    fogColor: new THREE.Color('#04091a'),
    fogNear: 45,
    fogFar: 220,
  },
  day: {
    sunDir: new THREE.Vector3(50, 75, 30),
    sunColor: new THREE.Color('#fff7d6'),
    waterDeep: new THREE.Color('#082f59'),
    waterShallow: new THREE.Color('#0ea5e9').multiplyScalar(0.55),
    skyHorizon: new THREE.Color('#64a8d9'),
    fogColor: new THREE.Color('#1a4a78'),
    fogNear: 65,
    fogFar: 255,
  },
}

export default function Ocean() {
  const timeOfDay = useGameStore((s) => s.timeOfDay)
  const matRef = useRef<THREE.ShaderMaterial>(null)

  const theme = OCEAN_THEMES[timeOfDay]

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSunDir: { value: theme.sunDir.clone() },
      uSunColor: { value: theme.sunColor.clone() },
      uWaterDeep: { value: theme.waterDeep.clone() },
      uWaterShallow: { value: theme.waterShallow.clone() },
      uSkyHorizon: { value: theme.skyHorizon.clone() },
      uFogColor: { value: theme.fogColor.clone() },
      uFogNear: { value: theme.fogNear },
      uFogFar: { value: theme.fogFar },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  useFrame((state) => {
    if (!matRef.current) return
    const u = matRef.current.uniforms
    u.uTime.value = state.clock.getElapsedTime()
    u.uSunDir.value.copy(theme.sunDir)
    u.uSunColor.value.copy(theme.sunColor)
    u.uWaterDeep.value.copy(theme.waterDeep)
    u.uWaterShallow.value.copy(theme.waterShallow)
    u.uSkyHorizon.value.copy(theme.skyHorizon)
    u.uFogColor.value.copy(theme.fogColor)
    u.uFogNear.value = theme.fogNear
    u.uFogFar.value = theme.fogFar
  })

  return (
    <mesh position={[0, -0.65, 0]} rotation={[-Math.PI / 2, 0, 0]} name="world-ocean">
      <planeGeometry args={[620, 620, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={waterVertexShader}
        fragmentShader={waterFragmentShader}
      />
    </mesh>
  )
}
