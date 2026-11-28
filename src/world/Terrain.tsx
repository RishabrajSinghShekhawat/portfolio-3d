import { useMemo } from 'react'
import * as THREE from 'three'
import { RigidBody } from '@react-three/rapier'
import { createGroundTextures } from './textureEngine'

function hash(x: number, y: number): number {
  let h = x * 374761393 + y * 668265263
  h = ((h ^ (h >> 13)) * 1274126177) | 0
  return (h ^ (h >> 16)) / 2147483648
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t)
}

function noise2D(x: number, y: number): number {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const fx = x - ix
  const fy = y - iy

  const sx = smoothstep(fx)
  const sy = smoothstep(fy)

  const n00 = hash(ix, iy)
  const n10 = hash(ix + 1, iy)
  const n01 = hash(ix, iy + 1)
  const n11 = hash(ix + 1, iy + 1)

  const nx0 = n00 + (n10 - n00) * sx
  const nx1 = n01 + (n11 - n01) * sx

  return nx0 + (nx1 - nx0) * sy
}

function fbm(x: number, y: number, octaves: number): number {
  let value = 0
  let amplitude = 1
  let frequency = 1
  let maxValue = 0

  for (let i = 0; i < octaves; i++) {
    value += noise2D(x * frequency, y * frequency) * amplitude
    maxValue += amplitude
    amplitude *= 0.45
    frequency *= 2.1
  }

  return value / maxValue
}

const FLAT_ZONES: [number, number, number][] = [
  [0, 0, 0],
  [0, 0, -30],
  [35, 0, -10],
  [-35, 0, -15],
  [25, 0, 30],
  [-25, 0, 35],
  [0, 0, 48],
]

const FLAT_RADIUS = 16

function flatZoneWeight(wx: number, wz: number): number {
  let minDist = Infinity
  for (const [fx, , fz] of FLAT_ZONES) {
    const dx = wx - fx
    const dz = wz - fz
    const d = Math.sqrt(dx * dx + dz * dz)
    if (d < minDist) minDist = d
  }
  if (minDist < FLAT_RADIUS * 0.6) return 0
  if (minDist < FLAT_RADIUS) return smoothstep((minDist - FLAT_RADIUS * 0.6) / (FLAT_RADIUS * 0.4))
  return 1
}

export function getTerrainHeight(wx: number, wz: number): number {
  const SIZE = 200
  const HALF = SIZE / 2

  const nx = wx / SIZE
  const nz = wz / SIZE
  let h = fbm(nx * 3.5 + 40, nz * 3.5 + 40, 3) * 10 - 2.5

  const edgeDist = Math.max(Math.abs(wx), Math.abs(wz))
  const edgeFactor = 1 - smoothstep(Math.max(0, (edgeDist - HALF * 0.62) / (HALF * 0.38)))
  h *= edgeFactor
  h *= flatZoneWeight(wx, wz)

  return h
}

export default function Terrain() {
  const groundTex = useMemo(() => createGroundTextures(), [])

  // Vertex-colored topography + PBR bump & subtle circuit emissive map
  const geometry = useMemo(() => {
    const SIZE = 200
    const SEGMENTS = 44
    const geo = new THREE.PlaneGeometry(SIZE, SIZE, SEGMENTS, SEGMENTS)
    geo.rotateX(-Math.PI / 2)

    const pos = geo.attributes.position as THREE.BufferAttribute
    const colors = new Float32Array(pos.count * 3)

    const cShore = new THREE.Color('#0f2942')
    const cPlains = new THREE.Color('#142544')
    const cLush = new THREE.Color('#0f3840')
    const cRidge = new THREE.Color('#1f2f52')
    const tmp = new THREE.Color()

    for (let i = 0; i < pos.count; i++) {
      const wx = pos.getX(i)
      const wz = pos.getZ(i)
      const h = getTerrainHeight(wx, wz)
      pos.setY(i, h)

      const edgeDist = Math.max(Math.abs(wx), Math.abs(wz))
      if (edgeDist > 68 || h < -0.3) {
        tmp.copy(cShore)
      } else if (h > 2.2) {
        tmp.copy(cRidge)
      } else if (h > 0.35) {
        tmp.copy(cLush).lerp(cPlains, 0.35)
      } else {
        tmp.copy(cPlains)
      }

      colors[i * 3] = tmp.r
      colors[i * 3 + 1] = tmp.g
      colors[i * 3 + 2] = tmp.b
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geo.computeVertexNormals()
    return geo
  }, [])

  return (
    <RigidBody type="fixed" colliders="trimesh" friction={0}>
      <mesh geometry={geometry} receiveShadow>
        <meshStandardMaterial
          map={groundTex.map}
          bumpMap={groundTex.bumpMap}
          bumpScale={0.18}
          emissive="#00d4ff"
          emissiveMap={groundTex.emissiveMap}
          emissiveIntensity={0.45}
          vertexColors
          roughness={0.62}
          metalness={0.32}
        />
      </mesh>
    </RigidBody>
  )
}
