// Web Audio API Procedural Cyberpunk Audio Synthesizer
// Generates ambient drone and interaction cues without external asset files

class SoundSystem {
  private ctx: AudioContext | null = null
  private ambientOsc: OscillatorNode | null = null
  private ambientGain: GainNode | null = null
  private isMuted: boolean = false

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume()
    }
  }

  public startAmbient() {
    try {
      this.initContext()
      if (!this.ctx || this.ambientOsc || this.isMuted) return

      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      const filter = this.ctx.createBiquadFilter()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(55, this.ctx.currentTime) // Low A1 drone

      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(180, this.ctx.currentTime)

      gain.gain.setValueAtTime(0.01, this.ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.04, this.ctx.currentTime + 3)

      osc.connect(filter)
      filter.connect(gain)
      gain.connect(this.ctx.destination)

      osc.start()
      this.ambientOsc = osc
      this.ambientGain = gain
    } catch {
      // Audio autoplay policy fallback
    }
  }

  public playInteract() {
    if (this.isMuted) return
    try {
      this.initContext()
      if (!this.ctx) return

      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()

      osc.type = 'triangle'
      osc.frequency.setValueAtTime(440, this.ctx.currentTime) // A4
      osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.15) // A5

      gain.gain.setValueAtTime(0.08, this.ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.2)

      osc.connect(gain)
      gain.connect(this.ctx.destination)

      osc.start()
      osc.stop(this.ctx.currentTime + 0.22)
    } catch {
      // Audio context fallback
    }
  }

  public playStep() {
    if (this.isMuted) return
    try {
      this.initContext()
      if (!this.ctx) return

      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(80, this.ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + 0.08)

      gain.gain.setValueAtTime(0.02, this.ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08)

      osc.connect(gain)
      gain.connect(this.ctx.destination)

      osc.start()
      osc.stop(this.ctx.currentTime + 0.09)
    } catch {
      // fallback
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted
    if (this.ambientGain && this.ctx) {
      this.ambientGain.gain.setValueAtTime(this.isMuted ? 0 : 0.04, this.ctx.currentTime)
    }
    return this.isMuted
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted
    if (this.ambientGain && this.ctx) {
      this.ambientGain.gain.setValueAtTime(this.isMuted ? 0 : 0.04, this.ctx.currentTime)
    }
  }
}

export const sound = new SoundSystem()
