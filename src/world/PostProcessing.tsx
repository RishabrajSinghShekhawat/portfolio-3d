import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import { useGameStore } from '../stores/gameStore'

export default function PostProcessing() {
  const quality = useGameStore((s) => s.quality)

  if (quality !== 'high') {
    return null
  }

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        mipmapBlur
        luminanceThreshold={0.78}
        luminanceSmoothing={0.28}
        intensity={0.72}
      />
      <Vignette eskil={false} offset={0.28} darkness={0.42} />
    </EffectComposer>
  )
}
