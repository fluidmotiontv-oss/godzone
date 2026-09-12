import { BeatMatrixTrack, AvatarId } from '../types';

/**
 * Encodes Float32Array PCM audio buffer into a standard RIFF/WAVE (.wav) Blob.
 */
function encodeWAV(samples: Float32Array, sampleRate: number): Blob {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);

  /* RIFF identifier */
  writeString(view, 0, 'RIFF');
  /* file length */
  view.setUint32(4, 36 + samples.length * 2, true);
  /* RIFF type */
  writeString(view, 8, 'WAVE');
  /* format chunk identifier */
  writeString(view, 12, 'fmt ');
  /* format chunk length */
  view.setUint32(16, 16, true);
  /* sample format (raw) */
  view.setUint16(20, 1, true);
  /* channel count: 1 (mono) */
  view.setUint16(22, 1, true);
  /* sample rate */
  view.setUint32(24, sampleRate, true);
  /* byte rate (sample rate * block align) */
  view.setUint32(28, sampleRate * 2, true);
  /* block align (channel count * bytes per sample) */
  view.setUint16(32, 2, true);
  /* bits per sample */
  view.setUint16(34, 16, true);
  /* data chunk identifier */
  writeString(view, 36, 'data');
  /* data chunk length */
  view.setUint32(40, samples.length * 2, true);

  // Write PCM audio samples (float32 [-1..1] to int16 [-32768..32767])
  let offset = 44;
  for (let i = 0; i < samples.length; i++, offset += 2) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }

  return new Blob([view], { type: 'audio/wav' });
}

function writeString(view: DataView, offset: number, string: string) {
  for (let i = 0; i < string.length; i++) {
    view.setUint8(offset + i, string.charCodeAt(i));
  }
}

/**
 * Renders the 9-step poly-meter beat into an AudioBuffer using OfflineAudioContext,
 * then returns a downloadable .wav Blob.
 */
export async function renderBeatToWav(
  tracks: BeatMatrixTrack[],
  bpm: number,
  swingPct: number,
  loops: number = 4
): Promise<Blob> {
  const sampleRate = 44100;
  const stepCount = 9;
  const baseStepDuration = (60 / bpm) / 2; // eighth-note steps
  const loopDuration = stepCount * baseStepDuration;
  const totalDuration = loopDuration * loops + 1.0; // add 1.0s tail for reverb/delay

  const offlineCtx = new OfflineAudioContext(1, Math.ceil(sampleRate * totalDuration), sampleRate);

  // Master Gain and Limiter
  const masterGain = offlineCtx.createGain();
  masterGain.gain.value = 0.75;
  masterGain.connect(offlineCtx.destination);

  // Master Filter (warm analog funk roll-off)
  const masterFilter = offlineCtx.createBiquadFilter();
  masterFilter.type = 'lowpass';
  masterFilter.frequency.value = 16000;
  masterFilter.connect(masterGain);

  const hasSolo = tracks.some((t) => t.isSolo);

  for (let loop = 0; loop < loops; loop++) {
    const loopStartTime = loop * loopDuration;

    tracks.forEach((track) => {
      if (track.isMuted) return;
      if (hasSolo && !track.isSolo) return;

      track.steps.forEach((isActive, stepIndex) => {
        if (!isActive) return;

        // Calculate swing offset (swing applied on offbeat steps)
        const isSwingStep = stepIndex % 2 === 1;
        const swingOffset = isSwingStep ? (baseStepDuration * (swingPct / 100) * 0.4) : 0;
        const stepTime = loopStartTime + stepIndex * baseStepDuration + swingOffset;

        scheduleAvatarSynthSound(offlineCtx, masterFilter, track.avatarId, stepTime, track.volume);
      });
    });
  }

  const renderedBuffer = await offlineCtx.startRendering();
  const channelData = renderedBuffer.getChannelData(0);
  return encodeWAV(channelData, sampleRate);
}

/**
 * Schedules instrument synthesis nodes in the OfflineAudioContext for each avatar.
 */
function scheduleAvatarSynthSound(
  ctx: OfflineAudioContext,
  destination: AudioNode,
  avatarId: AvatarId,
  time: number,
  volume: number
) {
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, time);
  gain.gain.linearRampToValueAtTime(volume * 0.9, time + 0.005);
  gain.connect(destination);

  switch (avatarId) {
    case 'night-fish': {
      // 808 Sub-Bass Slap
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, time);
      osc.frequency.exponentialRampToValueAtTime(36, time + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.45);
      osc.connect(gain);
      osc.start(time);
      osc.stop(time + 0.45);
      break;
    }

    case 'leviathan-hydra': {
      // Dub Organ / Rhodes Chord Stabs
      [220, 277.18, 329.63].forEach((f) => {
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, time);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.28);
        osc.connect(gain);
        osc.start(time);
        osc.stop(time + 0.28);
      });
      break;
    }

    case 'nautilus-x': {
      // Fibonacci Acoustic Rimshot / Woodblock
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, time);
      osc.frequency.exponentialRampToValueAtTime(320, time + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.09);
      osc.connect(gain);
      osc.start(time);
      osc.stop(time + 0.09);
      break;
    }

    case 'mantis-v1': {
      // Turntable Vinyl Scratch Chirp
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(300, time);
      osc.frequency.linearRampToValueAtTime(1400, time + 0.04);
      osc.frequency.linearRampToValueAtTime(450, time + 0.09);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.11);
      osc.connect(gain);
      osc.start(time);
      osc.stop(time + 0.11);
      break;
    }

    case 'viper-9': {
      // Acid 303 Keytar Lead
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, time);
      osc.frequency.exponentialRampToValueAtTime(440, time + 0.1);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.Q.value = 8;
      filter.frequency.setValueAtTime(1800, time);
      filter.frequency.exponentialRampToValueAtTime(350, time + 0.2);

      osc.connect(filter);
      filter.connect(gain);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.22);
      osc.start(time);
      osc.stop(time + 0.22);
      break;
    }

    case 'scarab-aegis': {
      // Skunky Trip-Crop Snare Rim & White Noise Clap
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(240, time);
      osc.frequency.exponentialRampToValueAtTime(90, time + 0.06);
      osc.connect(gain);
      osc.start(time);
      osc.stop(time + 0.18);

      // Noise burst for snare snap
      const bufferSize = ctx.sampleRate * 0.12;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }
      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'highpass';
      noiseFilter.frequency.value = 1200;

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(volume * 0.6, time);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.12);

      whiteNoise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(destination);

      whiteNoise.start(time);
      whiteNoise.stop(time + 0.12);
      break;
    }

    case 'dragon9-core': {
      // Master MPC Punch Kick
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(165, time);
      osc.frequency.exponentialRampToValueAtTime(45, time + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.25);
      osc.connect(gain);
      osc.start(time);
      osc.stop(time + 0.25);
      break;
    }

    case 'solar-wyrm': {
      // Triple-Bell Solar Horn Stabs
      [349.23, 440, 523.25].forEach((f) => {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, time);
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 2200;
        osc.connect(filter);
        filter.connect(gain);
        osc.start(time);
        osc.stop(time + 0.22);
      });
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.22);
      break;
    }

    case 'zero-matrix': {
      // Singularity Sub-Impact
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(85, time);
      osc.frequency.exponentialRampToValueAtTime(28, time + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.5);
      osc.connect(gain);
      osc.start(time);
      osc.stop(time + 0.5);
      break;
    }
  }
}
