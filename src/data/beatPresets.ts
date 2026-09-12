import { BeatMatrixPreset } from '../types';

export const BEAT_PRESETS: BeatMatrixPreset[] = [
  {
    id: 'world-wide-no1-hit',
    name: '👑 WORLD WIDE #1 NO LIMIT HIT',
    bpm: 94,
    swingPct: 42,
    description: 'The ultimate 9-avatar dirty trip-hop hop-scot-storch groove! Rolling 808s, paua vinyl cuts, trip-crop snares, and Storch lead riffs.',
    filterCutoffHz: 2800,
    tracks: {
      'night-fish':      [true, false, false, true, false, false, true, false, false], // D1, D4, D7
      'leviathan-hydra': [false, true, false, false, true, false, false, true, false], // D2, D5, D8
      'nautilus-x':      [true, false, true, false, true, false, true, false, true],  // D1, D3, D5, D7, D9
      'mantis-v1':       [false, true, false, true, false, true, false, true, true],  // D2, D4, D6, D8, D9
      'viper-9':         [true, false, true, false, true, false, true, true, false],  // D1, D3, D5, D7, D8
      'scarab-aegis':    [false, false, true, false, false, true, false, false, true], // D3, D6, D9 (Trip-Crop Backbeat)
      'dragon9-core':    [true, false, false, false, true, false, false, false, true], // D1, D5, D9
      'solar-wyrm':      [false, true, false, true, false, false, true, true, false],  // D2, D4, D7, D8
      'zero-matrix':     [false, false, false, false, false, false, false, false, true], // D9 (Turnaround Drop)
    }
  },
  {
    id: 'skunky-trip-crop-funk',
    name: '🦨 SKUNKY TRIP-CROP GROOVE',
    bpm: 88,
    swingPct: 54,
    description: 'Heavy laid-back trench swing with deep dub organ bubbles, explosive obsidian clap-snares, and lightning vinyl cuts.',
    filterCutoffHz: 1800,
    tracks: {
      'night-fish':      [true, false, false, false, true, false, false, true, false],
      'leviathan-hydra': [false, true, false, true, false, true, false, false, true],
      'nautilus-x':      [false, true, false, true, false, true, false, true, false],
      'mantis-v1':       [true, true, true, false, true, true, true, false, true],
      'viper-9':         [false, false, true, false, false, true, false, false, false],
      'scarab-aegis':    [false, false, true, false, false, true, false, false, true],
      'dragon9-core':    [true, false, false, true, false, false, true, false, false],
      'solar-wyrm':      [false, false, false, true, false, false, false, true, false],
      'zero-matrix':     [false, false, false, false, false, false, false, false, true],
    }
  },
  {
    id: 'hop-scot-storch-drift',
    name: '🎹 HOP-SCOT-STORCH DRIFT',
    bpm: 98,
    swingPct: 35,
    description: 'Bouncy, hyper-crisp Scott Storch-style syncopation with toxic emerald keytar riffs, Fibonacci hi-hat rolls, and blazing solar brass stabs.',
    filterCutoffHz: 3500,
    tracks: {
      'night-fish':      [true, false, false, true, false, false, true, false, true],
      'leviathan-hydra': [false, false, true, false, false, true, false, false, false],
      'nautilus-x':      [true, true, true, true, true, true, true, true, true],
      'mantis-v1':       [false, true, false, true, false, true, false, true, false],
      'viper-9':         [true, true, false, true, true, false, true, true, false],
      'scarab-aegis':    [false, false, true, false, false, true, false, false, true],
      'dragon9-core':    [true, false, false, false, true, false, false, false, false],
      'solar-wyrm':      [false, true, false, true, false, true, false, true, true],
      'zero-matrix':     [false, false, false, false, false, false, false, false, false],
    }
  },
  {
    id: 'abyssal-sub-slap-vanguard',
    name: '🌊 ABYSSAL SUB-SLAP VANGUARD',
    bpm: 78,
    swingPct: 48,
    description: 'Slow-motion deep-sea trench crawl with devastating 32Hz infrasonic 808 sub drops and liquid rotary organ echoes.',
    filterCutoffHz: 1200,
    tracks: {
      'night-fish':      [true, false, false, true, false, false, true, false, false],
      'leviathan-hydra': [false, true, true, false, true, true, false, true, false],
      'nautilus-x':      [true, false, false, false, true, false, false, false, true],
      'mantis-v1':       [false, false, true, false, false, true, false, false, true],
      'viper-9':         [false, false, false, false, false, false, false, false, false],
      'scarab-aegis':    [false, false, true, false, false, true, false, false, true],
      'dragon9-core':    [true, false, false, false, false, false, false, false, false],
      'solar-wyrm':      [false, false, false, false, false, false, false, false, false],
      'zero-matrix':     [true, false, false, false, false, false, false, false, true],
    }
  },
  {
    id: 'dragon9ne-all-core-overdrive',
    name: '⚡ DRAGON9NE ALL-CORE OVERDRIVE',
    bpm: 108,
    swingPct: 20,
    description: 'Maximum kinetic overdrive! All 9 avatars firing continuous funky rhythms, laser solos, and explosive brass in quantum lock.',
    filterCutoffHz: 4500,
    tracks: {
      'night-fish':      [true, false, true, true, false, true, true, false, true],
      'leviathan-hydra': [false, true, false, false, true, false, false, true, true],
      'nautilus-x':      [true, true, true, true, true, true, true, true, true],
      'mantis-v1':       [true, true, true, true, true, true, true, true, true],
      'viper-9':         [true, false, true, true, false, true, true, true, false],
      'scarab-aegis':    [false, false, true, false, false, true, false, false, true],
      'dragon9-core':    [true, false, true, false, true, false, true, false, true],
      'solar-wyrm':      [false, true, true, false, true, true, false, true, true],
      'zero-matrix':     [false, false, false, false, false, false, false, false, true],
    }
  }
];
