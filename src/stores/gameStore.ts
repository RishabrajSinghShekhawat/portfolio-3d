import { create } from 'zustand'

export type ViewMode = 'portfolio' | 'game'
export type GamePhase = 'loading' | 'welcome' | 'playing'
export type QualitySetting = 'low' | 'medium' | 'high'
export type TimeOfDay = 'sunset' | 'night' | 'day'

export interface Mission {
  id: string
  title: string
  description: string
  completed: boolean
  locationId: string
}

export interface LocationInfo {
  id: string
  name: string
  position: [number, number, number]
  type: 'about' | 'skills' | 'projects' | 'achievements' | 'contact' | 'neural'
  discovered: boolean
  icon: string
}

/**
 * Mutable 60fps player telemetry read directly by CameraController, Character,
 * Hoverboard, and throttled MiniMap — avoids 60Hz Zustand/React re-renders.
 */
export const livePlayerState = {
  x: 0,
  y: 1,
  z: 0,
  rotY: 0,
  isMoving: false,
  isRunning: false,
}

interface GameState {
  // Top-level experience mode
  viewMode: ViewMode
  setViewMode: (viewMode: ViewMode) => void

  // Game phase
  phase: GamePhase
  setPhase: (phase: GamePhase) => void

  // Loading
  loadProgress: number
  setLoadProgress: (progress: number) => void

  // Player (coarse state — 60Hz transform lives in livePlayerState)
  playerPosition: [number, number, number]
  setPlayerPosition: (pos: [number, number, number]) => void
  playerRotation: number
  setPlayerRotation: (rot: number) => void
  isMoving: boolean
  setIsMoving: (moving: boolean) => void
  isRunning: boolean
  setIsRunning: (running: boolean) => void

  // Hoverboard vehicle mode
  isHoverboardActive: boolean
  setIsHoverboardActive: (active: boolean) => void
  toggleHoverboard: () => void

  // Interaction
  nearbyLocation: LocationInfo | null
  setNearbyLocation: (location: LocationInfo | null) => void
  activePanel: string | null
  setActivePanel: (panel: string | null) => void

  // Mobile
  isMobile: boolean
  setIsMobile: (mobile: boolean) => void
  joystickInput: { x: number; y: number }
  setJoystickInput: (input: { x: number; y: number }) => void
  mobileJump: boolean
  setMobileJump: (jump: boolean) => void
  mobileInteract: boolean
  setMobileInteract: (interact: boolean) => void

  // Settings & Sky Atmosphere
  quality: QualitySetting
  qualityManuallySet: boolean
  setQuality: (quality: QualitySetting, manual?: boolean) => void
  timeOfDay: TimeOfDay
  setTimeOfDay: (time: TimeOfDay) => void
  showSettings: boolean
  setShowSettings: (show: boolean) => void
  musicEnabled: boolean
  setMusicEnabled: (enabled: boolean) => void

  // Missions
  missions: Mission[]
  completeMission: (id: string) => void

  // Locations
  locations: LocationInfo[]
  discoverLocation: (id: string) => void

  // Camera & Mouse Control
  cameraLocked: boolean
  setCameraLocked: (locked: boolean) => void
  isPointerLocked: boolean
  setIsPointerLocked: (locked: boolean) => void

  // Instant Fast Travel / Teleport
  teleportTarget: [number, number, number] | null
  setTeleportTarget: (target: [number, number, number] | null) => void
}

export const useGameStore = create<GameState>((set) => ({
  viewMode: 'portfolio',
  setViewMode: (viewMode) => set({ viewMode }),

  phase: 'loading',
  setPhase: (phase) => set({ phase }),

  loadProgress: 0,
  setLoadProgress: (loadProgress) => set({ loadProgress }),

  playerPosition: [0, 1, 0],
  setPlayerPosition: (playerPosition) => set({ playerPosition }),
  playerRotation: 0,
  setPlayerRotation: (playerRotation) => set({ playerRotation }),
  isMoving: false,
  setIsMoving: (isMoving) => set((s) => (s.isMoving === isMoving ? s : { isMoving })),
  isRunning: false,
  setIsRunning: (isRunning) => set((s) => (s.isRunning === isRunning ? s : { isRunning })),

  isHoverboardActive: false,
  setIsHoverboardActive: (isHoverboardActive) => set({ isHoverboardActive }),
  toggleHoverboard: () => set((state) => ({ isHoverboardActive: !state.isHoverboardActive })),

  teleportTarget: null,
  setTeleportTarget: (teleportTarget) => set({ teleportTarget }),

  nearbyLocation: null,
  setNearbyLocation: (nearbyLocation) =>
    set((s) => (s.nearbyLocation?.id === nearbyLocation?.id ? s : { nearbyLocation })),
  activePanel: null,
  setActivePanel: (activePanel) => set({ activePanel, cameraLocked: activePanel !== null }),

  isMobile: false,
  setIsMobile: (isMobile) => set((s) => (s.isMobile === isMobile ? s : { isMobile })),
  joystickInput: { x: 0, y: 0 },
  setJoystickInput: (joystickInput) => set({ joystickInput }),
  mobileJump: false,
  setMobileJump: (mobileJump) => set({ mobileJump }),
  mobileInteract: false,
  setMobileInteract: (mobileInteract) => set({ mobileInteract }),

  quality: 'high',
  qualityManuallySet: false,
  setQuality: (quality, manual = true) =>
    set((s) => ({
      quality,
      qualityManuallySet: manual ? true : s.qualityManuallySet,
    })),
  timeOfDay: 'sunset',
  setTimeOfDay: (timeOfDay) => set({ timeOfDay }),
  showSettings: false,
  setShowSettings: (showSettings) => set({ showSettings }),
  musicEnabled: true,
  setMusicEnabled: (musicEnabled) => set({ musicEnabled }),

  missions: [
    { id: 'discover', title: 'MISSION 01: DISCOVER MY WORLD', description: 'Explore the open world', completed: false, locationId: '' },
    { id: 'about', title: 'MISSION 02: LEARN ABOUT ME', description: 'Visit the HQ building', completed: false, locationId: 'about' },
    { id: 'skills', title: 'MISSION 03: EXPLORE MY SKILLS', description: 'Enter the Tech Lab', completed: false, locationId: 'skills' },
    { id: 'projects', title: 'MISSION 04: VIEW MY PROJECTS', description: 'Visit the Exhibition Hall', completed: false, locationId: 'projects' },
    { id: 'achievements', title: 'MISSION 05: SEE ACHIEVEMENTS', description: 'Enter the Trophy Gallery', completed: false, locationId: 'achievements' },
    { id: 'contact', title: 'MISSION 06: CONNECT WITH ME', description: 'Reach the Comm Tower', completed: false, locationId: 'contact' },
    { id: 'neural', title: 'MISSION 07: AI NEURAL DOME', description: 'Explore AI & ML Research', completed: false, locationId: 'neural' },
  ],
  completeMission: (id) =>
    set((state) => ({
      missions: state.missions.map((m) => (m.id === id ? { ...m, completed: true } : m)),
    })),

  locations: [
    { id: 'about', name: 'HEADQUARTERS', position: [0, 0, -30], type: 'about', discovered: false, icon: '🏛️' },
    { id: 'skills', name: 'TECH LABORATORY', position: [35, 0, -10], type: 'skills', discovered: false, icon: '🔬' },
    { id: 'projects', name: 'EXHIBITION HALL', position: [-35, 0, -15], type: 'projects', discovered: false, icon: '🏗️' },
    { id: 'achievements', name: 'TROPHY GALLERY', position: [25, 0, 30], type: 'achievements', discovered: false, icon: '🏆' },
    { id: 'contact', name: 'COMM TOWER', position: [-25, 0, 35], type: 'contact', discovered: false, icon: '📡' },
    { id: 'neural', name: 'AI NEURAL DOME', position: [0, 0, 48], type: 'neural', discovered: false, icon: '🔮' },
  ],
  discoverLocation: (id) =>
    set((state) => ({
      locations: state.locations.map((l) => (l.id === id ? { ...l, discovered: true } : l)),
    })),

  cameraLocked: false,
  setCameraLocked: (cameraLocked) => set({ cameraLocked }),
  isPointerLocked: false,
  setIsPointerLocked: (isPointerLocked) => set({ isPointerLocked }),
}))
