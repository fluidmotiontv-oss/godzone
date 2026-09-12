export type AvatarId = 'night-fish' | 'mantis-v1' | 'dragon9-core';

export type OperationalMode = 'CALM' | 'SYNCING' | 'KINETIC_PUNCH' | 'OVERDRIVE';

export type SyncNode = 'Desktop' | 'Laptop' | 'Phone';

export interface VocalProfile {
  frequencyRange: string;
  harmonicTriggers: string;
  description: string;
  subType: 'sub-bass' | 'hf-chirp' | 'multi-resonant';
  baseFreqHz: number;
  modulationHz: number;
}

export interface MorphingResidue {
  type: string;
  title: string;
  description: string;
  particleStyle: 'shattered-glass' | 'plasma-rings' | 'dimensional-cubes';
  primaryColor: string;
  secondaryColor: string;
}

export interface AvatarTelemetry {
  syncRate: number; // 0 - 100%
  harmonicFreqHz: number;
  powerOutputGW: number;
  coreTempCelsius: number;
  plasmaPressureMPa: number;
  quantumCoherencePct: number;
  latencyMs: number;
  activeThreads: number;
}

export interface VideoIntroState {
  status: 'idle' | 'generating' | 'ready' | 'error';
  progress: number; // 0 - 100
  renderSeconds: number;
  videoUrl?: string;
  previewGif?: string;
  model: 'Google Veo 2.0-Pro' | 'Horizon Synth-V' | 'Spectral Engine 9';
  prompt: string;
  generationLog: string[];
  lastRenderTimestamp?: string;
}

export interface AvatarData {
  id: AvatarId;
  name: string;
  codename: string;
  formTitle: string;
  role: string;
  status: OperationalMode;
  accentColor: string; // e.g. #00f3ff
  secondaryColor: string; // e.g. #ff007f
  glowGradient: string;
  aestheticSummary: string;
  vocalProfile: VocalProfile;
  morphingResidue: MorphingResidue;
  telemetry: AvatarTelemetry;
  videoIntro: VideoIntroState;
  glyphTags: string[];
  tacticalQuote: string;
  avatarSignature: string;
}

export interface TerminalLogEntry {
  id: string;
  timestamp: string;
  node: string;
  level: 'INFO' | 'SYNC' | 'KINETIC' | 'WARN' | 'OVERDRIVE' | 'AUDIO';
  message: string;
  avatarId?: AvatarId;
}

export interface HorizonEngineMetrics {
  status: 'ONLINE' | 'OPTIMAL' | 'OVERDRIVE' | 'WARPING';
  starshipLatencyMs: number;
  frameRateFps: number;
  activeNode: SyncNode;
  totalSynapses: number;
  ecosystemIntegrity: number;
  audioHarmonicsActive: boolean;
}
