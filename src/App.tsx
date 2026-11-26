import { Suspense, useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import * as THREE from 'three'
import { useGameStore } from './stores/gameStore'
import { useMobile } from './hooks/useMobile'
import { useInteraction } from './hooks/useInteraction'

// UI Components
import LoadingScreen from './components/LoadingScreen'
import WelcomeScreen from './components/WelcomeScreen'
import GameHUD from './components/GameHUD'
import MiniMap from './components/MiniMap'
import MobileControls from './components/MobileControls'
import PerformanceSettings from './components/PerformanceSettings'
import InteractionPanel from './components/InteractionPanel'

// 3D World
import Terrain from './world/Terrain'
import SkyEnvironment from './world/Sky'
import Environment from './world/Environment'
import Particles from './world/Particles'
import Buildings from './world/Buildings'
import Roads from './world/Roads'
import Ocean from './world/Ocean'
import DistantMountains from './world/DistantMountains'
import LandmarkBeams from './world/LandmarkBeams'
import PhysicsPlayground from './world/PhysicsPlayground'
import PostProcessing from './world/PostProcessing'

// Character
import CharacterController from './character/CharacterController'
import CameraController from './character/CameraController'

function InvalidateOnChange() {
  const { invalidate } = useThree()
  const phase = useGameStore((s) => s.phase)
  const activePanel = useGameStore((s) => s.activePanel)
  const timeOfDay = useGameStore((s) => s.timeOfDay)
  const quality = useGameStore((s) => s.quality)

  useEffect(() => {
    invalidate()
  }, [phase, activePanel, timeOfDay, quality, invalidate])

  return null
}

function GameWorld() {
  const quality = useGameStore((s) => s.quality)
  const phase = useGameStore((s) => s.phase)
  const activePanel = useGameStore((s) => s.activePanel)

  return (
    <>
      <InvalidateOnChange />
      <SkyEnvironment />
      <Physics
        gravity={[0, -20, 0]}
        debug={false}
        timeStep="vary"
        paused={phase !== 'playing' || activePanel !== null}
      >
        <Terrain />
        <Buildings />
        {quality === 'high' && <PhysicsPlayground />}
        <CharacterController />
      </Physics>
      <Ocean />
      <DistantMountains />
      <Roads />
      <Environment />
      {quality === 'high' && <LandmarkBeams />}
      {quality !== 'low' && <Particles />}
      <CameraController />
      <PostProcessing />
    </>
  )
}

function LoadingHandler() {
  const setLoadProgress = useGameStore((s) => s.setLoadProgress)

  useEffect(() => {
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 18 + 12
      if (progress >= 100) {
        progress = 100
        clearInterval(interval)
      }
      setLoadProgress(Math.min(progress, 100))
    }, 120)

    return () => clearInterval(interval)
  }, [setLoadProgress])

  return null
}

export default function App() {
  const phase = useGameStore((s) => s.phase)
  const quality = useGameStore((s) => s.quality)
  const isMobile = useGameStore((s) => s.isMobile)
  const activePanel = useGameStore((s) => s.activePanel)

  useMobile()
  useInteraction()

  // Capped DPR saves massive fragment shader cost on Retina / mobile screens
  const dpr =
    quality === 'low'
      ? 1
      : quality === 'medium'
      ? 1
      : Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 1.5)

  return (
    <div className="fixed inset-0 w-screen h-screen bg-[#0a0a1a] overflow-hidden select-none">
      {/* Loading Screen */}
      {phase === 'loading' && <LoadingScreen />}

      {/* Welcome Screen */}
      {phase === 'welcome' && <WelcomeScreen />}

      {/* 3D Canvas — paused on menus & modals to save CPU/GPU */}
      <div
        className="w-full h-full absolute inset-0"
        style={{
          opacity: phase === 'playing' ? 1 : 0,
          pointerEvents: phase === 'playing' ? 'auto' : 'none',
          transition: 'opacity 0.6s ease-in-out',
        }}
      >
        <Canvas
          shadows={quality === 'high'}
          camera={{ fov: 60, near: 0.5, far: 300, position: [0, 5, 10] }}
          dpr={dpr}
          gl={{
            antialias: quality === 'high',
            powerPreference: 'high-performance',
            alpha: false,
            stencil: false,
            depth: true,
          }}
          frameloop={phase === 'playing' && !activePanel ? 'always' : 'demand'}
          tabIndex={0}
          onCreated={({ gl }) => {
            gl.setClearColor('#050814')
            gl.toneMapping = THREE.ACESFilmicToneMapping
            gl.toneMappingExposure = 1.08
            if (quality === 'high') {
              gl.shadowMap.enabled = true
              gl.shadowMap.type = THREE.PCFSoftShadowMap
            }
          }}
        >
          <Suspense fallback={null}>
            <GameWorld />
          </Suspense>
        </Canvas>
      </div>

      {/* Game HUD Overlay */}
      {phase === 'playing' && (
        <>
          <GameHUD />
          <MiniMap />
          <InteractionPanel />
          {isMobile && <MobileControls />}
          <PerformanceSettings />
        </>
      )}

      {/* Loading handler */}
      {phase === 'loading' && <LoadingHandler />}
    </div>
  )
}
