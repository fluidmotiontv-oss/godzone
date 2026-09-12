/**
 * Night Fish Dragon9 - Web Audio Harmonic & Funky 9-D Beat Matrix Engine
 * Synthesizes real-time vocal profiles, cartoon musician instruments, and
 * drives the automated "9 D's a Bar" worldwide #1 hit groove engine!
 */

import { AvatarId, BeatMatrixTrack } from '../types';

type StepCallback = (step: number, activeAvatars: AvatarId[]) => void;

class HarmonicAudioEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private masterGain: GainNode | null = null;
  private masterFilter: BiquadFilterNode | null = null;

  // Sequencer state
  private isPlaying: boolean = false;
  private currentStep: number = 0; // 0 to 8 (D1 to D9)
  private tempoBpm: number = 94;
  private swingPct: number = 42;
  private filterCutoffHz: number = 3200;
  private timerId: number | null = null;
  private nextNoteTime: number = 0;
  private activeTracks: BeatMatrixTrack[] = [];
  private onStepCallback: StepCallback | null = null;

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtxClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtxClass();

      // Master audio chain with warm limiter/compressor
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.85, this.ctx.currentTime);

      this.masterFilter = this.ctx.createBiquadFilter();
      this.masterFilter.type = 'lowpass';
      this.masterFilter.frequency.setValueAtTime(this.filterCutoffHz, this.ctx.currentTime);
      this.masterFilter.Q.setValueAtTime(1.8, this.ctx.currentTime);

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-14, this.ctx.currentTime);
      compressor.knee.setValueAtTime(24, this.ctx.currentTime);
      compressor.ratio.setValueAtTime(4.5, this.ctx.currentTime);
      compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
      compressor.release.setValueAtTime(0.18, this.ctx.currentTime);

      this.masterFilter.connect(this.masterGain);
      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(muted ? 0 : 0.85, this.ctx.currentTime);
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public setMasterFilterCutoff(freqHz: number) {
    this.filterCutoffHz = Math.max(200, Math.min(18000, freqHz));
    if (this.masterFilter && this.ctx) {
      this.masterFilter.frequency.setTargetAtTime(this.filterCutoffHz, this.ctx.currentTime, 0.05);
    }
  }

  // =========================================================================
  // CARTOON WARRIOR-MUSICIAN RHYTHMIC SYNTHESIZERS ("9 D'S A BAR")
  // =========================================================================

  /** 1. Night Fish: Funky 808 Sub Kick & Slap-Wah (D1, D4, D7) */
  public playFunky808KickAndSlap(time?: number, velocity: number = 1.0) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = time ?? ctx.currentTime;

    // --- Sub 808 Sine Pitch-Drop ---
    const kickOsc = ctx.createOscillator();
    const kickGain = ctx.createGain();
    kickOsc.type = 'sine';
    kickOsc.frequency.setValueAtTime(160, now);
    kickOsc.frequency.exponentialRampToValueAtTime(44, now + 0.08);
    kickOsc.frequency.exponentialRampToValueAtTime(32, now + 0.45);

    kickGain.gain.setValueAtTime(0.001, now);
    kickGain.gain.linearRampToValueAtTime(0.9 * velocity, now + 0.008);
    kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

    // --- Muted Slap Pop / Attack Transient ---
    const slapOsc = ctx.createOscillator();
    const slapGain = ctx.createGain();
    const slapFilter = ctx.createBiquadFilter();
    slapOsc.type = 'sawtooth';
    slapOsc.frequency.setValueAtTime(650, now);
    slapOsc.frequency.exponentialRampToValueAtTime(110, now + 0.06);

    slapFilter.type = 'bandpass';
    slapFilter.frequency.setValueAtTime(1400, now);
    slapFilter.Q.setValueAtTime(4.0, now);

    slapGain.gain.setValueAtTime(0.4 * velocity, now);
    slapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

    kickOsc.connect(kickGain);
    slapOsc.connect(slapFilter);
    slapFilter.connect(slapGain);

    if (this.masterFilter) {
      kickGain.connect(this.masterFilter);
      slapGain.connect(this.masterFilter);
    } else {
      kickGain.connect(ctx.destination);
      slapGain.connect(ctx.destination);
    }

    kickOsc.start(now);
    slapOsc.start(now);
    kickOsc.stop(now + 0.6);
    slapOsc.stop(now + 0.08);
  }

  /** 2. Leviathan Hydra: Skunky Trench Hammond/Dub Organ Chord (D2, D5, D8) */
  public playSkunkyOrganChord(time?: number, velocity: number = 1.0) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = time ?? ctx.currentTime;

    // D minor 9th dub chord: D3 (146.8), F3 (174.6), A3 (220.0), C4 (261.6), E4 (329.6)
    const organChord = [146.83, 174.61, 220.0, 261.63, 329.63];

    organChord.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      // Organ drawbar mix: triangle + slight modulation
      osc.type = i % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1200 + i * 200, now);
      filter.frequency.exponentialRampToValueAtTime(450, now + 0.35);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime((0.15 / organChord.length) * velocity, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);

      osc.connect(filter);
      filter.connect(gain);
      if (this.masterFilter) gain.connect(this.masterFilter);
      else gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.42);
    });
  }

  /** 3. Nautilus-X: Hop-Scot Fibonacci Percussion & Metallic Rimshot (D1, D3, D5, D7, D9) */
  public playHopScotPercussion(time?: number, velocity: number = 1.0) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = time ?? ctx.currentTime;

    // Metallic Shell Rimshot (dual square wave ring)
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const rimGain = ctx.createGain();
    const hpf = ctx.createBiquadFilter();

    osc1.type = 'square';
    osc1.frequency.setValueAtTime(840, now);
    osc2.type = 'square';
    osc2.frequency.setValueAtTime(1240, now);

    hpf.type = 'highpass';
    hpf.frequency.setValueAtTime(700, now);

    rimGain.gain.setValueAtTime(0.3 * velocity, now);
    rimGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

    osc1.connect(hpf);
    osc2.connect(hpf);
    hpf.connect(rimGain);
    if (this.masterFilter) rimGain.connect(this.masterFilter);
    else rimGain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.13);
    osc2.stop(now + 0.13);

    // Shaker noise pulse
    const bufferSize = ctx.sampleRate * 0.05;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(6500, now);
    noiseFilter.Q.setValueAtTime(3.0, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.18 * velocity, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    if (this.masterFilter) noiseGain.connect(this.masterFilter);
    else noiseGain.connect(ctx.destination);

    noise.start(now);
  }

  /** 4. Mantis v.1: Paua Dual Turntable Vinyl Scratch & Transformer Chirp (D2, D4, D6, D8, D9) */
  public playMantisVinylScratch(time?: number, velocity: number = 1.0) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = time ?? ctx.currentTime;

    // Authentic Vinyl Baby Scratch & Flare Cut
    const scratchOsc = ctx.createOscillator();
    const scratchGain = ctx.createGain();
    const bpf = ctx.createBiquadFilter();

    scratchOsc.type = 'sawtooth';
    // Baby Scratch pitch gesture (forward -> reverse)
    scratchOsc.frequency.setValueAtTime(1800, now);
    scratchOsc.frequency.exponentialRampToValueAtTime(4800, now + 0.04);
    scratchOsc.frequency.exponentialRampToValueAtTime(950, now + 0.09);

    bpf.type = 'bandpass';
    bpf.frequency.setValueAtTime(3200, now);
    bpf.Q.setValueAtTime(5.0, now);

    scratchGain.gain.setValueAtTime(0.001, now);
    scratchGain.gain.linearRampToValueAtTime(0.35 * velocity, now + 0.01);
    scratchGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);

    scratchOsc.connect(bpf);
    bpf.connect(scratchGain);
    if (this.masterFilter) scratchGain.connect(this.masterFilter);
    else scratchGain.connect(ctx.destination);

    scratchOsc.start(now);
    scratchOsc.stop(now + 0.11);
  }

  /** 5. Viper-9: Acid Storch Emerald Keytar Lead (D1, D3, D5, D7, D8) */
  public playViperAcidStorchLead(time?: number, velocity: number = 1.0) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = time ?? ctx.currentTime;

    // Storch-style syncopated 303 acid lead note scale
    const acidNotes = [587.33, 622.25, 783.99, 880.0, 1174.66]; // D5, Eb5, G5, A5, D6
    const note = acidNotes[Math.floor(Math.random() * acidNotes.length)];

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(note, now);
    osc.frequency.exponentialRampToValueAtTime(note * 1.02, now + 0.15);

    // 303 Resonant Filter Sweep
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(350, now);
    filter.frequency.exponentialRampToValueAtTime(3800, now + 0.04);
    filter.frequency.exponentialRampToValueAtTime(600, now + 0.2);
    filter.Q.setValueAtTime(9.5, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.28 * velocity, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    osc.connect(filter);
    filter.connect(gain);
    if (this.masterFilter) gain.connect(this.masterFilter);
    else gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.24);
  }

  /** 6. Scarab Aegis: Trip-Crop Carapace Snare & Ruby Claps (D3, D6, D9) */
  public playScarabTripCropSnare(time?: number, velocity: number = 1.0) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = time ?? ctx.currentTime;

    // Snare Tonal Body (Snap)
    const toneOsc = ctx.createOscillator();
    const toneGain = ctx.createGain();
    toneOsc.type = 'triangle';
    toneOsc.frequency.setValueAtTime(240, now);
    toneOsc.frequency.exponentialRampToValueAtTime(90, now + 0.08);

    toneGain.gain.setValueAtTime(0.7 * velocity, now);
    toneGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    toneOsc.connect(toneGain);
    if (this.masterFilter) toneGain.connect(this.masterFilter);
    else toneGain.connect(ctx.destination);
    toneOsc.start(now);
    toneOsc.stop(now + 0.14);

    // Heavy Gated Noise Clap
    const bufferSize = ctx.sampleRate * 0.2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.06));
    }
    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = buffer;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(2400, now);
    noiseFilter.Q.setValueAtTime(1.5, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.65 * velocity, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    if (this.masterFilter) noiseGain.connect(this.masterFilter);
    else noiseGain.connect(ctx.destination);

    noiseSource.start(now);
  }

  /** 7. Dragon9 Core: Monolith Master Sampler Chop & Vocal Vox (D1, D5, D9) */
  public playDragon9MonolithChop(time?: number, velocity: number = 1.0) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = time ?? ctx.currentTime;

    // Vocal Formant Chops ("D-D-DRAGON9 NO LIMIT!")
    const formants = [440, 880, 1320, 2200];
    formants.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq * 0.5, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.52, now + 0.2);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq, now);
      filter.Q.setValueAtTime(6.0, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime((0.25 / formants.length) * velocity, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

      osc.connect(filter);
      filter.connect(gain);
      if (this.masterFilter) gain.connect(this.masterFilter);
      else gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.3);
    });
  }

  /** 8. Solar Wyrm: Solar Corona Blazing Funk Brass Stabs (D2, D4, D7, D8) */
  public playSolarCoronaBrassStab(time?: number, velocity: number = 1.0) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = time ?? ctx.currentTime;

    // Classic 70s Tower of Power / 90s G-Funk Dual Saw Brass Chord (F#4, A4, C#5, E5)
    const brassNotes = [369.99, 440.0, 554.37, 659.25];

    brassNotes.forEach((freq, i) => {
      const saw1 = ctx.createOscillator();
      const saw2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      saw1.type = 'sawtooth';
      saw1.frequency.setValueAtTime(freq, now);
      saw2.type = 'sawtooth';
      saw2.frequency.setValueAtTime(freq * 1.008, now); // Detuned brass chorus

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(700, now);
      filter.frequency.exponentialRampToValueAtTime(4200, now + 0.04);
      filter.frequency.exponentialRampToValueAtTime(1400, now + 0.25);
      filter.Q.setValueAtTime(3.0, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime((0.2 / brassNotes.length) * velocity, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

      saw1.connect(filter);
      saw2.connect(filter);
      filter.connect(gain);
      if (this.masterFilter) gain.connect(this.masterFilter);
      else gain.connect(ctx.destination);

      saw1.start(now);
      saw2.start(now);
      saw1.stop(now + 0.3);
      saw2.stop(now + 0.3);
    });
  }

  /** 9. Zero Matrix: Singularity Sub-Drop & Vinyl Tape-Stop Spinback (D9 Turnaround) */
  public playZeroMatrixSubDropTapeStop(time?: number, velocity: number = 1.0) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = time ?? ctx.currentTime;

    // Massive 18Hz Singularity Drop
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(90, now);
    subOsc.frequency.exponentialRampToValueAtTime(22, now + 0.5);

    subGain.gain.setValueAtTime(0.8 * velocity, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

    subOsc.connect(subGain);
    if (this.masterFilter) subGain.connect(this.masterFilter);
    else subGain.connect(ctx.destination);

    subOsc.start(now);
    subOsc.stop(now + 0.58);

    // Tape-Stop Spinback Pitch Slur
    const spinOsc = ctx.createOscillator();
    const spinGain = ctx.createGain();
    spinOsc.type = 'sawtooth';
    spinOsc.frequency.setValueAtTime(1200, now + 0.1);
    spinOsc.frequency.exponentialRampToValueAtTime(40, now + 0.45);

    spinGain.gain.setValueAtTime(0.001, now + 0.1);
    spinGain.gain.linearRampToValueAtTime(0.3 * velocity, now + 0.12);
    spinGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);

    spinOsc.connect(spinGain);
    if (this.masterFilter) spinGain.connect(this.masterFilter);
    else spinGain.connect(ctx.destination);

    spinOsc.start(now + 0.1);
    spinOsc.stop(now + 0.5);
  }

  /** Universal Dispatcher for Cartoon Musician Hits */
  public playAvatarMusicianHit(avatarId: AvatarId, time?: number, velocity: number = 1.0) {
    switch (avatarId) {
      case 'night-fish':
        this.playFunky808KickAndSlap(time, velocity);
        break;
      case 'leviathan-hydra':
        this.playSkunkyOrganChord(time, velocity);
        break;
      case 'nautilus-x':
        this.playHopScotPercussion(time, velocity);
        break;
      case 'mantis-v1':
        this.playMantisVinylScratch(time, velocity);
        break;
      case 'viper-9':
        this.playViperAcidStorchLead(time, velocity);
        break;
      case 'scarab-aegis':
        this.playScarabTripCropSnare(time, velocity);
        break;
      case 'dragon9-core':
        this.playDragon9MonolithChop(time, velocity);
        break;
      case 'solar-wyrm':
        this.playSolarCoronaBrassStab(time, velocity);
        break;
      case 'zero-matrix':
        this.playZeroMatrixSubDropTapeStop(time, velocity);
        break;
      default:
        this.playDragon9MonolithChop(time, velocity);
        break;
    }
  }

  public playNightFishVocal() {
    this.playAvatarMusicianHit('night-fish');
  }

  public playMantisVocal() {
    this.playAvatarMusicianHit('mantis-v1');
  }

  public playDragon9Vocal() {
    this.playAvatarMusicianHit('dragon9-core');
  }

  // =========================================================================
  // AUTOMATED 9-D STEP SEQUENCER CLOCK (9 D'S A BAR ENGINE)
  // =========================================================================

  public start9DSequencer(
    tempo: number,
    swing: number,
    tracks: BeatMatrixTrack[],
    onStep: StepCallback
  ) {
    this.initCtx();
    if (!this.ctx) return;

    this.isPlaying = true;
    this.tempoBpm = tempo;
    this.swingPct = swing;
    this.activeTracks = tracks;
    this.onStepCallback = onStep;
    this.currentStep = 0;
    this.nextNoteTime = this.ctx.currentTime + 0.05;

    this.schedulerLoop();
  }

  public stop9DSequencer() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    this.currentStep = 0;
  }

  public setSequencerTempo(tempo: number) {
    this.tempoBpm = Math.max(50, Math.min(180, tempo));
  }

  public setSequencerSwing(swingPct: number) {
    this.swingPct = Math.max(0, Math.min(75, swingPct));
  }

  public setSequencerTracks(tracks: BeatMatrixTrack[]) {
    this.activeTracks = tracks;
  }

  private schedulerLoop = () => {
    if (!this.isPlaying || !this.ctx) return;

    // Lookahead: schedule events up to 100ms in the future
    while (this.nextNoteTime < this.ctx.currentTime + 0.1) {
      this.scheduleStep(this.currentStep, this.nextNoteTime);
      this.advanceStep();
    }

    this.timerId = window.setTimeout(this.schedulerLoop, 25);
  };

  private advanceStep() {
    // 9 D's a bar: step interval calculation
    // A 9-step measure at tempoBpm: base interval in seconds
    const secondsPerBeat = 60.0 / this.tempoBpm;
    const baseStepTime = secondsPerBeat / 2; // 16th-equivalent grid step

    // Calculate swing offset on odd steps (e.g. D2, D4, D6, D8)
    const isOddStep = this.currentStep % 2 === 1;
    const swingFactor = isOddStep ? (this.swingPct / 100) * 0.4 : -((this.swingPct / 100) * 0.15);
    const actualStepDuration = Math.max(0.06, baseStepTime * (1 + swingFactor));

    this.nextNoteTime += actualStepDuration;
    this.currentStep = (this.currentStep + 1) % 9;
  }

  private scheduleStep(step: number, time: number) {
    const activeThisStep: AvatarId[] = [];
    const hasAnySolo = this.activeTracks.some((t) => t.isSolo);

    this.activeTracks.forEach((track) => {
      // Check if track is active on this step
      if (track.steps[step]) {
        // Respect solo and mute states
        if (hasAnySolo && !track.isSolo) return;
        if (track.isMuted) return;

        activeThisStep.push(track.avatarId);
        this.playAvatarMusicianHit(track.avatarId, time, track.volume);
      }
    });

    // Notify UI / cartoon stage in real time
    if (this.onStepCallback && this.ctx) {
      const delayMs = Math.max(0, (time - this.ctx.currentTime) * 1000);
      window.setTimeout(() => {
        if (this.isPlaying) {
          this.onStepCallback?.(step, activeThisStep);
        }
      }, delayMs);
    }
  }

  // =========================================================================
  // ONE-SHOT DJ FX PADS
  // =========================================================================

  public triggerTapeStopOneShot() {
    this.playZeroMatrixSubDropTapeStop(undefined, 1.2);
  }

  public triggerVinylScratchOneShot() {
    this.playMantisVinylScratch(undefined, 1.3);
  }

  public triggerBassDropOneShot() {
    this.playFunky808KickAndSlap(undefined, 1.4);
  }

  public triggerDragon9ChopOneShot() {
    this.playDragon9MonolithChop(undefined, 1.2);
  }

  public triggerSolarBrassOneShot() {
    this.playSolarCoronaBrassStab(undefined, 1.2);
  }

  public playKineticPunchAcoustic() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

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
  }

  public playAvatarVocal(id: string) {
    this.playAvatarMusicianHit(id as AvatarId);
  }

  public playTriadSynergy(triadNumber: 1 | 2 | 3) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const freqs =
      triadNumber === 1
        ? [36, 54, 108, 216]
        : triadNumber === 2
        ? [440, 880, 1760, 3520]
        : [108, 270, 440, 528, 880];

    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i % 2 === 0 ? 'sawtooth' : 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 1.5, now + 1.2);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.2 / freqs.length, now + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.6);
    });
  }

  public playDragon9neAllCoreSynthesis() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const chord = [36, 54, 108, 220, 440, 528, 880, 1760, 3520];
    chord.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx < 3 ? 'sine' : idx < 6 ? 'triangle' : 'sawtooth';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 1.08, now + 2.5);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.22 / chord.length, now + 0.2 + idx * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.0);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 3.0);
    });
  }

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
