import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

const INNER_COUNT = 22
const OUTER_COUNT = 26

export default function DistantMountains() {
  const innerRef = useRef<THREE.InstancedMesh>(null)
  const outerRef = useRef<THREE.InstancedMesh>(null)

  const peakGeo = useMemo(() => new THREE.ConeGeometry(1, 1, 6), [])
  const innerMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0b1633',
        roughness: 0.88,
        metalness: 0.12,
        flatShading: true,
      }),
    []
  )
  const outerMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#102145',
        roughness: 0.92,
        metalness: 0.08,
        flatShading: true,
      }),
    []
  )

  useEffect(() => {
    const populate = (
      mesh: THREE.InstancedMesh | null,
      count: number,
      baseRadius: number,
      minH: number,
      seedOffset: number
    ) => {
      if (!mesh) return
      const pos = new THREE.Vector3()
      const quat = new THREE.Quaternion()
      const scale = new THREE.Vector3()
      const euler = new THREE.Euler()
      const matrix = new THREE.Matrix4()

      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.sin(i * 3.1 + seedOffset) * 0.14
        const r = baseRadius + ((i * 19 + seedOffset) % 24)
        const height = minH + ((i * 23 + seedOffset * 7) % 40)
        const width = 32 + ((i * 13 + seedOffset * 5) % 26)

        pos.set(Math.cos(angle) * r, height / 2 - 6, Math.sin(angle) * r)
        euler.set(0, angle + i * 0.4, 0)
        quat.setFromEuler(euler)
        scale.set(width, height, width * 0.85)
        matrix.compose(pos, quat, scale)
        mesh.setMatrixAt(i, matrix)
      }
      mesh.instanceMatrix.needsUpdate = true
    }

    populate(innerRef.current, INNER_COUNT, 158, 36, 1)
    populate(outerRef.current, OUTER_COUNT, 198, 56, 4)
  }, [])

  return (
    <group name="distant-mountains">
      <instancedMesh ref={innerRef} args={[peakGeo, innerMat, INNER_COUNT]} />
      <instancedMesh ref={outerRef} args={[peakGeo, outerMat, OUTER_COUNT]} />
    </group>
  )
}
