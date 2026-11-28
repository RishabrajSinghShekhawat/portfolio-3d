import { Component, ReactNode, Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import IslandAtmosphere from './IslandAtmosphere'
import FloatingIslands from './FloatingIslands'
import DriftingCloudsAndParticles from './DriftingCloudsAndParticles'
import ScrollCameraRig from './ScrollCameraRig'
import { worldMotion } from './worldState'

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

function StaticSkyFallback() {
  return (
    <div
      aria-hidden
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{
        background:
          'radial-gradient(ellipse 80% 55% at 72% 24%, rgba(45, 212, 191, 0.14), transparent 65%), radial-gradient(ellipse 65% 45% at 22% 18%, rgba(245, 158, 11, 0.10), transparent 60%), linear-gradient(180deg, #050811 0%, #091326 48%, #070c18 100%)',
      }}
    />
  )
}

function detectWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch {
    return false
  }
}

export default function SanctuaryWorldCanvas() {
  const [webglSupported, setWebglSupported] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    setWebglSupported(detectWebGLSupport())
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)

    const onResize = () => setIsMobile(window.innerWidth < 768)
    onResize()

    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      )
      worldMotion.scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll))
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      worldMotion.pointerX = (e.clientX / window.innerWidth - 0.5) * 2
      worldMotion.pointerY = -(e.clientY / window.innerHeight - 0.5) * 2
    }

    onScroll()
    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  if (!webglSupported) {
    return <StaticSkyFallback />
  }

  return (
    <WebGLErrorBoundary fallback={<StaticSkyFallback />}>
      <div
        aria-hidden
        className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
      >
        <Canvas
          shadows={!isMobile}
          dpr={isMobile ? 1 : [1, 1.5]}
          camera={{ fov: 48, near: 0.4, far: 260, position: [0, 1.4, 2.5] }}
          gl={{
            antialias: !isMobile,
            powerPreference: 'high-performance',
            alpha: false,
            stencil: false,
            depth: true,
          }}
          onCreated={({ gl }) => {
            gl.setClearColor('#050811')
            gl.toneMapping = THREE.ACESFilmicToneMapping
            gl.toneMappingExposure = 1.05
          }}
        >
          <Suspense fallback={null}>
            <IslandAtmosphere isMobile={isMobile} reducedMotion={reducedMotion} />
            <FloatingIslands isMobile={isMobile} reducedMotion={reducedMotion} />
            <DriftingCloudsAndParticles
              isMobile={isMobile}
              reducedMotion={reducedMotion}
            />
            <ScrollCameraRig reducedMotion={reducedMotion} />
          </Suspense>
        </Canvas>

        {/* Subtle Readability Gradient Vignette for High-Contrast Editorial Text */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(5,8,17,0.62) 0%, rgba(5,8,17,0.28) 52%, rgba(5,8,17,0.12) 100%), linear-gradient(180deg, rgba(5,8,17,0.34) 0%, transparent 25%, transparent 78%, rgba(5,8,17,0.72) 100%)',
          }}
        />
      </div>
    </WebGLErrorBoundary>
  )
}
