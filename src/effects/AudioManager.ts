// Unified Web Audio API Game Sound & Celestial Ambient BGM Engine

class AudioManagerImpl {
  private ctx: AudioContext | null = null;
  private bgmEnabled = true;
  private sfxEnabled = true;
  private bgmTimer: number | null = null;
  private bgmStep = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public configure(opts: { bgmEnabled: boolean; sfxEnabled: boolean }) {
    this.bgmEnabled = opts.bgmEnabled;
    this.sfxEnabled = opts.sfxEnabled;
    if (!this.bgmEnabled) {
      this.stopBgm();
    }
  }

  public startBgmIfEnabled() {
    if (!this.bgmEnabled || this.bgmTimer !== null) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Gentle celestial pentatonic arpeggio notes (Hz)
    const notes = [261.63, 329.63, 392.0, 493.88, 523.25, 392.0, 329.63, 293.66];
    this.bgmTimer = window.setInterval(() => {
      if (!this.bgmEnabled || !this.ctx || this.ctx.state !== 'running') return;
      const freq = notes[this.bgmStep % notes.length];
      this.bgmStep++;
      this.playTone(freq, 0.9, 'sine', 0.022, 0.08);
    }, 1500);
  }

  public stopBgm() {
    if (this.bgmTimer !== null) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.08,
    attack = 0.015,
    delay = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  public playClick() {
    if (!this.sfxEnabled) return;
    this.startBgmIfEnabled();
    this.playTone(620, 0.08, 'triangle', 0.055, 0.005);
  }

  public playCountdownTick(urgent = false) {
    if (!this.sfxEnabled) return;
    this.playTone(urgent ? 880 : 520, urgent ? 0.14 : 0.08, 'sine', urgent ? 0.085 : 0.04, 0.005);
  }

  public playFinalBell() {
    if (!this.sfxEnabled) return;
    this.playTone(1046.5, 0.25, 'triangle', 0.095, 0.008);
  }

  public playCorrect(combo = 1) {
    if (!this.sfxEnabled) return;
    const shift = Math.min(combo - 1, 4) * 35;
    this.playTone(523.25 + shift, 0.16, 'triangle', 0.09, 0.01, 0);
    this.playTone(659.25 + shift, 0.18, 'triangle', 0.09, 0.01, 0.07);
    this.playTone(783.99 + shift, 0.28, 'sine', 0.1, 0.01, 0.14);
  }

  public playWrong() {
    if (!this.sfxEnabled) return;
    this.playTone(260, 0.16, 'sawtooth', 0.045, 0.01, 0);
    this.playTone(205, 0.24, 'triangle', 0.055, 0.01, 0.09);
  }

  public playUnlock() {
    if (!this.sfxEnabled) return;
    const chord = [440, 554.37, 659.25, 880, 1108.73];
    chord.forEach((f, idx) => {
      this.playTone(f, 0.52, 'triangle', 0.085, 0.015, idx * 0.08);
    });
  }

  public playLevelUp() {
    if (!this.sfxEnabled) return;
    const notes = [392, 493.88, 587.33, 783.99, 987.77, 1174.66];
    notes.forEach((f, idx) => {
      this.playTone(f, 0.45, 'sine', 0.09, 0.01, idx * 0.075);
    });
  }

  public playCoin() {
    if (!this.sfxEnabled) return;
    this.playTone(987.77, 0.09, 'sine', 0.07, 0.005, 0);
    this.playTone(1318.51, 0.18, 'sine', 0.075, 0.005, 0.06);
  }

  public playFail() {
    if (!this.sfxEnabled) return;
    this.playTone(349.23, 0.25, 'sine', 0.06, 0.02, 0);
    this.playTone(311.13, 0.35, 'sine', 0.06, 0.02, 0.18);
  }
}

export const AudioManager = new AudioManagerImpl();
