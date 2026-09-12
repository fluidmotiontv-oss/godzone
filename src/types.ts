export type TriadId = 'abyssal-vanguard' | 'kinetic-apex' | 'horizon-monolith';

export type AvatarId =
  | 'night-fish'
  | 'leviathan-hydra'
  | 'nautilus-x'
  | 'mantis-v1'
  | 'viper-9'
  | 'scarab-aegis'
  | 'dragon9-core'
  | 'solar-wyrm'
  | 'zero-matrix';

export type OperationalMode = 'CALM' | 'SYNCING' | 'KINETIC_PUNCH' | 'OVERDRIVE';

export type SyncNode = 'Desktop' | 'Laptop' | 'Phone';

export interface VocalProfile {
  frequencyRange: string;
  harmonicTriggers: string;
  description: string;
  subType: 'sub-bass' | 'hf-chirp' | 'multi-resonant' | 'infrasonic' | 'ultrasonic' | 'plasma-saw' | 'warp-tone';
  baseFreqHz: number;
  modulationHz: number;
}

export interface MorphingResidue {
  type: string;
  title: string;
  description: string;
  particleStyle: 'shattered-glass' | 'plasma-rings' | 'dimensional-cubes' | 'vortex-ink' | 'titanium-spiral' | 'venom-spark' | 'obsidian-shard' | 'solar-corona' | 'event-horizon';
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

export type GameFaceStyle =
  | 'SEXY_FIERCE'
  | 'CYBER_SHADES'
  | 'WAR_PAINT'
  | 'BEAST_HYPER'
  | 'CALM_GROOVER';

export type InstrumentSkin =
  | 'NEON_HOLOGRAM'
  | 'GOLD_TITANIUM'
  | 'CHROME_OBSIDIAN'
  | 'ACID_TOXIC'
  | 'HYPER_PINK';

export type StageAura =
  | 'LASER_SHOW'
  | 'SMOKE_VOLCANO'
  | 'SPARK_CASCADE'
  | 'DISCO_SINGULARITY'
  | 'LIGHTNING_STRIKE';

export interface AvatarVisualCustomization {
  gameFace: GameFaceStyle;
  instrumentSkin: InstrumentSkin;
  stageAura: StageAura;
  headbangIntensity: number; // 1 to 5
  customComicBubble: string;
  customAccentColor?: string;
  customSecondaryColor?: string;
  stagePosition?: 'FRONT_CENTER' | 'LEFT_WING' | 'RIGHT_WING' | 'BACKLINE_RISER';
}

export interface CartoonMusician {
  instrumentName: string;
  funkRole: string;
  grooveProfile: string;
  comicBubble: string;
  signatureSoundTitle: string;
  visualCustomization?: AvatarVisualCustomization;
}

export interface AvatarData {
  id: AvatarId;
  triadId: TriadId;
  triadNumber: 1 | 2 | 3;
  matrixSlot: number; // 1 to 9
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
  cartoonMusician: CartoonMusician;
  telemetry: AvatarTelemetry;
  videoIntro: VideoIntroState;
  glyphTags: string[];
  tacticalQuote: string;
  avatarSignature: string;
}

export interface BeatMatrixTrack {
  avatarId: AvatarId;
  name: string;
  codename: string;
  instrumentName: string;
  funkRole: string;
  color: string;
  steps: boolean[]; // 9 steps (D1 through D9)
  isMuted: boolean;
  isSolo: boolean;
  volume: number; // 0 to 1
  comicHitText: string;
}

export interface BeatMatrixPreset {
  id: string;
  name: string;
  bpm: number;
  swingPct: number;
  description: string;
  filterCutoffHz: number;
  tracks: Record<AvatarId, boolean[]>;
}

export interface TriadInfo {
  id: TriadId;
  number: 1 | 2 | 3;
  name: string;
  theme: string;
  description: string;
  accentColor: string;
  secondaryColor: string;
  avatarIds: AvatarId[];
  synergyBuff: string;
}

export interface TerminalLogEntry {
  id: string;
  timestamp: string;
  node: string;
  level: 'INFO' | 'SYNC' | 'KINETIC' | 'WARN' | 'OVERDRIVE' | 'AUDIO';
  message: string;
  avatarId?: AvatarId;
}

export interface FiftyFourMinuteChronometer {
  currentMinute: number; // 0 to 53
  currentSecond: number; // 0 to 59
  formattedTime: string; // e.g. "42:18 / 54:00"
  cycleNumber: number;
  quantumProgressPct: number;
  phaseName: 'HARMONIC_INGRESS' | 'KINETIC_CONVERGENCE' | 'SINGULARITY_PEAK' | 'OVERDRIVE_CYCLE';
}

export type GlobalSystemActionId =
  | 'KINETIC_PUNCH'
  | 'DRAGON9NE_SYNTHESIS'
  | 'HARMONIC_SURGE'
  | 'TOGGLE_SEQUENCER'
  | 'TAPE_STOP_FX'
  | 'SCRATCH_FX'
  | 'BASS_BOMB_FX'
  | 'SOLAR_BRASS_FX'
  | 'SWITCH_TAB_NEXT'
  | 'SWITCH_TAB_PREV'
  | 'PRESET_WORLDWIDE_1'
  | 'PRESET_SKUNKY_TRIP'
  | 'PRESET_HOP_SCOT'
  | 'PRESET_ABYSSAL_SUB'
  | 'PRESET_DRAGON9_OVERDRIVE'
  | 'CLEAR_TERMINAL_LOGS'
  | 'TOGGLE_AUDIO_MUTE'
  | 'TOGGLE_SHORTCUTS_HELP';

export interface ShortcutDefinition {
  id: GlobalSystemActionId;
  label: string;
  category: 'CORE_SYNTHESIS' | 'BEAT_ENGINE' | 'DJ_LAUNCHPAD' | 'NAVIGATION';
  keyCombination: string;
  keys: string[];
  description: string;
  badgeColor: string;
  actionCode: string;
}

// ---------------- MIDI CONTROLLER MAPPING TYPES ---------------- //

export type MidiMessageType = 'note-on' | 'note-off' | 'control-change' | 'pitch-bend';

export type MidiTargetCategory = 'TRANSPORT' | 'AVATAR_SOLOS' | 'MIXER_VOLUMES' | 'TRACK_MUTES' | 'DJ_FX';

export type MidiParameterTarget =
  | 'TRANSPORT_PLAY_PAUSE'
  | 'TEMPO_BPM'
  | 'SWING_PCT'
  | 'FILTER_CUTOFF'
  | 'SEXY_BAND_TOGGLE'
  | 'RANDOMIZE_GROOVE'
  | 'CLEAR_MATRIX'
  | 'SOLO_AVATAR_1'
  | 'SOLO_AVATAR_2'
  | 'SOLO_AVATAR_3'
  | 'SOLO_AVATAR_4'
  | 'SOLO_AVATAR_5'
  | 'SOLO_AVATAR_6'
  | 'SOLO_AVATAR_7'
  | 'SOLO_AVATAR_8'
  | 'SOLO_AVATAR_9'
  | 'VOLUME_TRACK_1'
  | 'VOLUME_TRACK_2'
  | 'VOLUME_TRACK_3'
  | 'VOLUME_TRACK_4'
  | 'VOLUME_TRACK_5'
  | 'VOLUME_TRACK_6'
  | 'VOLUME_TRACK_7'
  | 'VOLUME_TRACK_8'
  | 'VOLUME_TRACK_9'
  | 'MUTE_TRACK_1'
  | 'MUTE_TRACK_2'
  | 'MUTE_TRACK_3'
  | 'MUTE_TRACK_4'
  | 'MUTE_TRACK_5'
  | 'MUTE_TRACK_6'
  | 'MUTE_TRACK_7'
  | 'MUTE_TRACK_8'
  | 'MUTE_TRACK_9'
  | 'FX_TAPE_STOP'
  | 'FX_VINYL_SCRATCH'
  | 'FX_BASS_DROP'
  | 'FX_D9_VOX'
  | 'FX_SOLAR_BRASS';

export interface MidiMapping {
  id: string;
  target: MidiParameterTarget;
  targetLabel: string;
  targetCategory: MidiTargetCategory;
  description: string;
  channel: number; // 0 = Any, 1-16 = Specific Channel
  messageType: 'note-on' | 'control-change';
  controlNumber: number; // Note number (0-127) or CC number (0-127)
  minValue?: number;
  maxValue?: number;
  avatarId?: AvatarId;
  accentColor?: string;
}

export interface MidiDevice {
  id: string;
  name: string;
  manufacturer?: string;
  state: string;
  connection: string;
}

export interface MidiActivityLog {
  id: string;
  timestamp: number;
  channel: number;
  type: string;
  controlNumber: number;
  value: number;
  mappedTarget?: string;
}

