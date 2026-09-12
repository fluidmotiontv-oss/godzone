/**
 * Night Fish Dragon9 - Web Audio Harmonic Engine
 * Synthesizes real-time vocal profiles & operational mode acoustic feedback
 */

class HarmonicAudioEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtxClass();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  /**
   * Night Fish: Sub-bass rumble (32Hz - 60Hz) with hieroglyphic data pulses
   */
  public playNightFishVocal() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;

    // Sub-bass 32Hz-60Hz rumble
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(36, now);
    subOsc.frequency.exponentialRampToValueAtTime(58, now + 0.8);
    subOsc.frequency.exponentialRampToValueAtTime(32, now + 1.8);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(90, now);

    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(0.7, now + 0.2);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);

    subOsc.connect(filter);
    filter.connect(subGain);
    subGain.connect(ctx.destination);

    subOsc.start(now);
    subOsc.stop(now + 1.8);

    // Hieroglyphic data pulses (high-frequency resonant blips)
    for (let i = 0; i < 6; i++) {
      const pulseOsc = ctx.createOscillator();
      const pulseGain = ctx.createGain();
      const pulseTime = now + 0.15 + i * 0.18;

      pulseOsc.type = 'triangle';
      pulseOsc.frequency.setValueAtTime(1400 + i * 220, pulseTime);
      pulseOsc.frequency.exponentialRampToValueAtTime(450, pulseTime + 0.09);

      pulseGain.gain.setValueAtTime(0.001, pulseTime);
      pulseGain.gain.linearRampToValueAtTime(0.12, pulseTime + 0.01);
      pulseGain.gain.exponentialRampToValueAtTime(0.0001, pulseTime + 0.09);

      pulseOsc.connect(pulseGain);
      pulseGain.connect(ctx.destination);

      pulseOsc.start(pulseTime);
      pulseOsc.stop(pulseTime + 0.1);
    }
  }

  /**
   * Mantis v.1: Synthetic chirp patterns & code execution strings (8kHz - 12kHz)
   */
  public playMantisVocal() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;

    // Rapid 8kHz - 12kHz interrupt trigger chirps
    for (let i = 0; i < 8; i++) {
      const chirpOsc = ctx.createOscillator();
      const chirpGain = ctx.createGain();
      const bpf = ctx.createBiquadFilter();
      const t = now + i * 0.08;

      chirpOsc.type = 'sawtooth';
      const startFreq = 8200 + ((i % 3) * 1800);
      const endFreq = 11800 - ((i % 2) * 1200);

      chirpOsc.frequency.setValueAtTime(startFreq, t);
      chirpOsc.frequency.exponentialRampToValueAtTime(endFreq, t + 0.05);

      bpf.type = 'bandpass';
      bpf.frequency.setValueAtTime(9500, t);
      bpf.Q.setValueAtTime(4.0, t);

      chirpGain.gain.setValueAtTime(0.001, t);
      chirpGain.gain.linearRampToValueAtTime(0.14, t + 0.008);
      chirpGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);

      chirpOsc.connect(bpf);
      bpf.connect(chirpGain);
      chirpGain.connect(ctx.destination);

      chirpOsc.start(t);
      chirpOsc.stop(t + 0.065);
    }

    // Paua kinetic snap layer
    const snapOsc = ctx.createOscillator();
    const snapGain = ctx.createGain();
    snapOsc.type = 'triangle';
    snapOsc.frequency.setValueAtTime(440, now);
    snapOsc.frequency.exponentialRampToValueAtTime(110, now + 0.25);
    snapGain.gain.setValueAtTime(0.3, now);
    snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    snapOsc.connect(snapGain);
    snapGain.connect(ctx.destination);
    snapOsc.start(now);
    snapOsc.stop(now + 0.3);
  }

  /**
   * Dragon9 Core: Multi-layered resonant chords & terminal feedback
   */
  public playDragon9Vocal() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const chordFrequencies = [220, 277.18, 329.63, 440, 659.25]; // Cyber A minor harmonic

    chordFrequencies.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = idx % 2 === 0 ? 'sawtooth' : 'sine';
      osc.frequency.setValueAtTime(freq * (1 + (idx * 0.002)), now);
      osc.frequency.linearRampToValueAtTime(freq * 1.015, now + 1.6);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(700 + idx * 300, now);
      filter.frequency.linearRampToValueAtTime(1800, now + 0.8);
      filter.frequency.linearRampToValueAtTime(400, now + 1.8);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.12 / chordFrequencies.length, now + 0.15 + idx * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.0);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 2.0);
    });

    // Terminal feedback ping
    const ping = ctx.createOscillator();
    const pingGain = ctx.createGain();
    ping.type = 'sine';
    ping.frequency.setValueAtTime(2400, now + 0.2);
    ping.frequency.exponentialRampToValueAtTime(1800, now + 0.9);
    pingGain.gain.setValueAtTime(0.08, now + 0.2);
    pingGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.0);
    ping.connect(pingGain);
    pingGain.connect(ctx.destination);
    ping.start(now + 0.2);
    ping.stop(now + 1.0);
  }

  /**
   * Sound effect for KINETIC PUNCH activation
   */
  public playKineticPunchAcoustic() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;

    // Sub drop shockwave
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(28, now + 0.6);

    gain.gain.setValueAtTime(0.8, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.7);

    // High energy metallic crack
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.15, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) {
      output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.03));
    }
    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.value = 3200;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.4, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    whiteNoise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    whiteNoise.start(now);
  }

  /**
   * Sound effect for UI Button / Sync Trigger
   */
  public playInterfacePing(freq: number = 880) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.5, now + 0.06);

    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }
}

export const audioEngine = new HarmonicAudioEngine();
