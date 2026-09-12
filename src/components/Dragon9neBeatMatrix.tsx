import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Flame,
  Volume2,
  VolumeX,
  Radio,
  Sliders,
  Disc,
  Layers,
  Music,
  Shuffle,
  ShieldCheck,
  Cpu,
  Download,
  Edit3,
  Glasses,
  Image as ImageIcon,
  Check,
  Activity,
  Copy,
  Upload,
  Share2
} from 'lucide-react';
import {
  AvatarId,
  AvatarData,
  BeatMatrixTrack,
  BeatMatrixPreset,
  AvatarVisualCustomization,
  GameFaceStyle,
  MidiParameterTarget,
} from '../types';
import { INITIAL_AVATARS } from '../data/mockAvatars';
import { BEAT_PRESETS } from '../data/beatPresets';
import { CartoonMusicianRig } from './CartoonMusicianRig';
import { AvatarVisualEditorModal } from './AvatarVisualEditorModal';
import { BeatExportModal } from './BeatExportModal';
import { MidiControllerMappingPanel } from './MidiControllerMappingPanel';
import { audioEngine } from '../utils/audioSynthesizer';
import { midiEngine } from '../utils/midiEngine';
import { renderBeatToWav } from '../utils/wavExporter';

interface Dragon9neBeatMatrixProps {
  onLogEvent?: (
    message: string,
    level: 'INFO' | 'SYNC' | 'KINETIC' | 'WARN' | 'OVERDRIVE' | 'AUDIO',
    avatarId?: AvatarId
  ) => void;
  externalPlayToggleTrigger?: number;
  externalPresetTrigger?: { id: string; timestamp: number } | null;
  externalDjFxTrigger?: { type: string; timestamp: number } | null;
}

export const Dragon9neBeatMatrix: React.FC<Dragon9neBeatMatrixProps> = ({
  onLogEvent,
  externalPlayToggleTrigger,
  externalPresetTrigger,
  externalDjFxTrigger,
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(0); // 0 to 8 (D1 to D9)
  const [activeStepAvatars, setActiveStepAvatars] = useState<AvatarId[]>([]);
  const [selectedPresetId, setSelectedPresetId] = useState<string>('world-wide-no1-hit');
  const [bpm, setBpm] = useState<number>(94);
  const [swingPct, setSwingPct] = useState<number>(42);
  const [filterCutoff, setFilterCutoff] = useState<number>(2800);
  const [activeViewTab, setActiveViewTab] = useState<'CARTOON_STAGE' | 'SEQUENCER' | 'MIDI_MAPPER'>('CARTOON_STAGE');

  // Sexy Band Mode state (Game Faces On)
  const [sexyBandMode, setSexyBandMode] = useState<boolean>(true);

  // Modals state
  const [isVisualEditorOpen, setIsVisualEditorOpen] = useState<boolean>(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);

  // Quick export state
  const [isQuickExportingWav, setIsQuickExportingWav] = useState<boolean>(false);
  const [isQuickCopiedJson, setIsQuickCopiedJson] = useState<boolean>(false);

  // Avatars state with visual customizations
  const [avatars, setAvatars] = useState<AvatarData[]>(() => {
    return INITIAL_AVATARS.map((av, index) => {
      const defaultGameFaces: GameFaceStyle[] = [
        'SEXY_FIERCE',
        'CYBER_SHADES',
        'BEAST_HYPER',
        'CYBER_SHADES',
        'WAR_PAINT',
        'SEXY_FIERCE',
        'BEAST_HYPER',
        'WAR_PAINT',
        'CYBER_SHADES',
      ];
      return {
        ...av,
        cartoonMusician: {
          ...av.cartoonMusician,
          visualCustomization: {
            gameFace: defaultGameFaces[index % defaultGameFaces.length],
            instrumentSkin: index % 2 === 0 ? 'NEON_HOLOGRAM' : 'GOLD_TITANIUM',
            stageAura: 'LASER_SHOW',
            headbangIntensity: 4,
            customComicBubble: av.cartoonMusician.comicBubble,
          },
        },
      };
    });
  });

  // Initialize tracks from default preset
  const defaultPreset = BEAT_PRESETS[0];
  const [tracks, setTracks] = useState<BeatMatrixTrack[]>(() => {
    return INITIAL_AVATARS.map((av) => ({
      avatarId: av.id,
      name: av.name,
      codename: av.codename,
      instrumentName: av.cartoonMusician.instrumentName,
      funkRole: av.cartoonMusician.funkRole,
      color: av.accentColor,
      steps: [...(defaultPreset.tracks[av.id] || Array(9).fill(false))],
      isMuted: false,
      isSolo: false,
      volume: 1.0,
      comicHitText: av.cartoonMusician.comicBubble,
    }));
  });

  // Step sync callback from AudioContext clock
  const handleStepTick = useCallback((step: number, activeIds: AvatarId[]) => {
    setCurrentStep(step);
    setActiveStepAvatars(activeIds);
  }, []);

  // Sync sequencer parameters with audio engine
  useEffect(() => {
    if (isPlaying) {
      audioEngine.setSequencerTracks(tracks);
    }
  }, [tracks, isPlaying]);

  useEffect(() => {
    audioEngine.setSequencerTempo(bpm);
  }, [bpm]);

  useEffect(() => {
    audioEngine.setSequencerSwing(swingPct);
  }, [swingPct]);

  useEffect(() => {
    audioEngine.setMasterFilterCutoff(filterCutoff);
  }, [filterCutoff]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      audioEngine.stop9DSequencer();
    };
  }, []);

  const togglePlayPause = useCallback(() => {
    if (isPlaying) {
      audioEngine.stop9DSequencer();
      setIsPlaying(false);
      onLogEvent?.('[BEAT MATRIX STOPPED] Automated 9-D funk engine paused.', 'INFO');
    } else {
      audioEngine.start9DSequencer(bpm, swingPct, tracks, handleStepTick);
      setIsPlaying(true);
      onLogEvent?.(
        `[9 D'S A BAR AUTO-JAM ACTIVE] Worldwide #1 Hit Funk Engine rolling at ${bpm} BPM (${swingPct}% Skunky Swing)!`,
        'OVERDRIVE'
      );
    }
  }, [isPlaying, bpm, swingPct, tracks, handleStepTick, onLogEvent]);

  // Handle external play toggle trigger (e.g. from Space key)
  useEffect(() => {
    if (externalPlayToggleTrigger && externalPlayToggleTrigger > 0) {
      togglePlayPause();
    }
  }, [externalPlayToggleTrigger, togglePlayPause]);

  const handleApplyPreset = useCallback((preset: BeatMatrixPreset) => {
    setSelectedPresetId(preset.id);
    setBpm(preset.bpm);
    setSwingPct(preset.swingPct);
    setFilterCutoff(preset.filterCutoffHz);

    setTracks((prev) =>
      prev.map((track) => ({
        ...track,
        steps: [...(preset.tracks[track.avatarId] || Array(9).fill(false))],
      }))
    );

    if (isPlaying) {
      audioEngine.setSequencerTempo(preset.bpm);
      audioEngine.setSequencerSwing(preset.swingPct);
      audioEngine.setMasterFilterCutoff(preset.filterCutoffHz);
    }

    audioEngine.playTriadSynergy(1);
    onLogEvent?.(
      `[GROOVE PRESET LOADED] "${preset.name}". ${preset.description}`,
      'SYNC'
    );
  }, [isPlaying, onLogEvent]);

  // Handle external preset trigger (e.g. from 1-5 keys)
  useEffect(() => {
    if (externalPresetTrigger) {
      const found = BEAT_PRESETS.find((p) => p.id === externalPresetTrigger.id);
      if (found) {
        handleApplyPreset(found);
      }
    }
  }, [externalPresetTrigger, handleApplyPreset]);

  const toggleStep = (avatarId: AvatarId, stepIndex: number) => {
    setTracks((prev) =>
      prev.map((t) => {
        if (t.avatarId !== avatarId) return t;
        const newSteps = [...t.steps];
        newSteps[stepIndex] = !newSteps[stepIndex];
        return { ...t, steps: newSteps };
      })
    );
    audioEngine.playAvatarMusicianHit(avatarId);
  };

  const toggleMute = (avatarId: AvatarId) => {
    setTracks((prev) =>
      prev.map((t) => (t.avatarId === avatarId ? { ...t, isMuted: !t.isMuted } : t))
    );
  };

  const toggleSolo = (avatarId: AvatarId) => {
    setTracks((prev) =>
      prev.map((t) => (t.avatarId === avatarId ? { ...t, isSolo: !t.isSolo } : t))
    );
  };

  const handleSoloMusicianRiff = (avatarId: AvatarId) => {
    audioEngine.playAvatarMusicianHit(avatarId);
    const av = avatars.find((a) => a.id === avatarId);
    onLogEvent?.(
      `[SOLO HIT: ${av?.codename || avatarId}] "${av?.cartoonMusician.visualCustomization?.customComicBubble || av?.cartoonMusician.comicBubble}" - ${av?.cartoonMusician.signatureSoundTitle}`,
      'AUDIO',
      avatarId
    );
  };

  const handleClearMatrix = () => {
    setTracks((prev) =>
      prev.map((t) => ({ ...t, steps: Array(9).fill(false) }))
    );
    audioEngine.playInterfacePing(400);
    onLogEvent?.('[MATRIX CLEARED] All 9 D-steps wiped clean.', 'WARN');
  };

  const handleRandomizeGroove = () => {
    setTracks((prev) =>
      prev.map((t) => {
        const randSteps = Array.from({ length: 9 }, (_, i) => {
          // Keep step 0 and 4 prioritized for funky downbeats
          if (i === 0) return true;
          if (i === 4 && Math.random() > 0.3) return true;
          return Math.random() > 0.65;
        });
        return { ...t, steps: randSteps };
      })
    );
    audioEngine.playTriadSynergy(2);
    onLogEvent?.('[FIBONACCI RANDOMIZER] Generated dynamic 9-D poly-meter funk groove.', 'KINETIC');
  };

  // Avatar Visual Customization Handlers
  const handleUpdateAvatarCustomization = (avatarId: AvatarId, custom: AvatarVisualCustomization) => {
    setAvatars((prev) =>
      prev.map((av) =>
        av.id === avatarId
          ? {
              ...av,
              cartoonMusician: {
                ...av.cartoonMusician,
                visualCustomization: custom,
              },
            }
          : av
      )
    );
    // Also update track comic hit text
    setTracks((prev) =>
      prev.map((t) =>
        t.avatarId === avatarId ? { ...t, comicHitText: custom.customComicBubble } : t
      )
    );
  };

  const handleBatchApplyCustomization = (batch: Partial<AvatarVisualCustomization>) => {
    setAvatars((prev) =>
      prev.map((av) => ({
        ...av,
        cartoonMusician: {
          ...av.cartoonMusician,
          visualCustomization: {
            ...av.cartoonMusician.visualCustomization!,
            ...batch,
          },
        },
      }))
    );
  };

  const toggleSexyBandMode = () => {
    const nextMode = !sexyBandMode;
    setSexyBandMode(nextMode);
    if (nextMode) {
      audioEngine.playDragon9neAllCoreSynthesis();
      onLogEvent?.(
        '🔥 [SEXY BAND MODE ACTIVATED] All 9 avatar musicians locked in fierce Game Faces with stadium spotlights!',
        'OVERDRIVE'
      );
    } else {
      audioEngine.playInterfacePing(880);
      onLogEvent?.('[BAND MODE] Switched back to relaxed studio groove.', 'INFO');
    }
  };

  // Real-time MIDI Message Controller Hook
  useEffect(() => {
    const unsub = midiEngine.addActionListener((target, value) => {
      switch (target) {
        case 'TRANSPORT_PLAY_PAUSE':
          togglePlayPause();
          break;
        case 'TEMPO_BPM':
          setBpm(Math.round(value));
          break;
        case 'SWING_PCT':
          setSwingPct(Math.round(value));
          break;
        case 'FILTER_CUTOFF':
          setFilterCutoff(Math.round(value));
          break;
        case 'SEXY_BAND_TOGGLE':
          toggleSexyBandMode();
          break;
        case 'RANDOMIZE_GROOVE':
          handleRandomizeGroove();
          break;
        case 'CLEAR_MATRIX':
          handleClearMatrix();
          break;
        case 'SOLO_AVATAR_1':
          handleSoloMusicianRiff('night-fish');
          break;
        case 'SOLO_AVATAR_2':
          handleSoloMusicianRiff('leviathan-hydra');
          break;
        case 'SOLO_AVATAR_3':
          handleSoloMusicianRiff('nautilus-x');
          break;
        case 'SOLO_AVATAR_4':
          handleSoloMusicianRiff('mantis-v1');
          break;
        case 'SOLO_AVATAR_5':
          handleSoloMusicianRiff('viper-9');
          break;
        case 'SOLO_AVATAR_6':
          handleSoloMusicianRiff('scarab-aegis');
          break;
        case 'SOLO_AVATAR_7':
          handleSoloMusicianRiff('dragon9-core');
          break;
        case 'SOLO_AVATAR_8':
          handleSoloMusicianRiff('solar-wyrm');
          break;
        case 'SOLO_AVATAR_9':
          handleSoloMusicianRiff('zero-matrix');
          break;
        case 'FX_TAPE_STOP':
          audioEngine.triggerTapeStopOneShot();
          onLogEvent?.('[MIDI TRIGGER] Singularity Tape-Stop Triggered!', 'AUDIO');
          break;
        case 'FX_VINYL_SCRATCH':
          audioEngine.triggerVinylScratchOneShot();
          onLogEvent?.('[MIDI TRIGGER] Turntable Scratch Cut!', 'AUDIO');
          break;
        case 'FX_BASS_DROP':
          audioEngine.triggerBassDropOneShot();
          onLogEvent?.('[MIDI TRIGGER] 808 Sub-Drop Bomb!', 'AUDIO');
          break;
        case 'FX_D9_VOX':
          audioEngine.triggerDragon9ChopOneShot();
          onLogEvent?.('[MIDI TRIGGER] Dragon9 Vocal Chop!', 'AUDIO');
          break;
        case 'FX_SOLAR_BRASS':
          audioEngine.triggerSolarBrassOneShot();
          onLogEvent?.('[MIDI TRIGGER] Solar Brass Blast!', 'AUDIO');
          break;
      }
    });

    return () => unsub();
  }, [
    togglePlayPause,
    handleRandomizeGroove,
    handleClearMatrix,
    handleSoloMusicianRiff,
    onLogEvent,
  ]);

  // Quick 1-Click WAV Exporter
  const handleQuickExportWav = async () => {
    setIsQuickExportingWav(true);
    try {
      const blob = await renderBeatToWav(tracks, bpm, swingPct, 4);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Dragon9ne_9D_Beat_${bpm}BPM_${Date.now()}.wav`;
      link.click();
      audioEngine.playTriadSynergy(3);
      onLogEvent?.(`[1-CLICK AUDIO EXPORT] Downloaded 4 loops (44.1kHz WAV) of current 9-Avatar beat!`, 'AUDIO');
    } catch (e) {
      console.error(e);
      onLogEvent?.('[AUDIO EXPORT ERROR] Failed to synthesize WAV.', 'WARN');
    } finally {
      setIsQuickExportingWav(false);
    }
  };

  // Quick 1-Click Copy Band Preset JSON
  const handleQuickCopyJson = () => {
    const presetObj = {
      format: 'dragon9ne-band-preset',
      version: '2.0',
      timestamp: new Date().toISOString(),
      tempoBpm: bpm,
      swingPercentage: swingPct,
      tracks: tracks.map((t) => ({
        avatarId: t.avatarId,
        volume: t.volume,
        isMuted: t.isMuted,
        isSolo: t.isSolo,
        steps: t.steps,
      })),
      avatarsVisualData: avatars.map((a) => ({
        avatarId: a.id,
        visualCustomization: a.cartoonMusician.visualCustomization,
      })),
    };

    navigator.clipboard.writeText(JSON.stringify(presetObj, null, 2));
    setIsQuickCopiedJson(true);
    audioEngine.playInterfacePing(1100);
    setTimeout(() => setIsQuickCopiedJson(false), 2400);
    onLogEvent?.('[1-CLICK PRESET COPY] Copied serialized Band Preset JSON string to clipboard!', 'SYNC');
  };

  // Import Band Preset JSON Callback
  const handleImportBandPreset = (importedData: any) => {
    if (importedData.tempoBpm || importedData.bpm) {
      setBpm(Number(importedData.tempoBpm || importedData.bpm));
    }
    if (importedData.swingPercentage !== undefined || importedData.swingPct !== undefined) {
      setSwingPct(Number(importedData.swingPercentage ?? importedData.swingPct));
    }

    if (Array.isArray(importedData.tracks)) {
      setTracks((prev) =>
        prev.map((track) => {
          const matched = importedData.tracks.find(
            (t: any) => t.avatarId === track.avatarId
          );
          if (matched) {
            return {
              ...track,
              steps: Array.isArray(matched.steps) ? matched.steps : track.steps,
              volume: typeof matched.volume === 'number' ? matched.volume : track.volume,
              isMuted: Boolean(matched.isMuted),
              isSolo: Boolean(matched.isSolo),
            };
          }
          return track;
        })
      );
    }

    if (Array.isArray(importedData.avatarsVisualData)) {
      setAvatars((prev) =>
        prev.map((av) => {
          const matched = importedData.avatarsVisualData.find(
            (v: any) => v.avatarId === av.id
          );
          if (matched && matched.visualCustomization) {
            return {
              ...av,
              cartoonMusician: {
                ...av.cartoonMusician,
                visualCustomization: matched.visualCustomization,
              },
            };
          }
          return av;
        })
      );
    }
  };

  return (
    <div
      id="dragon9ne-beat-matrix"
      className="w-full holo-glass-panel rounded-3xl p-5 sm:p-7 border border-pink-500/40 relative overflow-hidden space-y-6 shadow-[0_0_40px_rgba(255,0,127,0.22)]"
    >
      {/* Top Cybernetic Gradient Border */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-yellow-400 via-pink-500 via-cyan-400 to-yellow-400 animate-pulse" />

      {/* Header HUD & Master Sequencer Controls */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-pink-500/20 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-black bg-pink-500/20 text-pink-300 border border-pink-500/40 animate-pulse">
              9 D'S A BAR :: FUNK MATRIX
            </span>
            <span className="text-xs font-mono text-cyan-400 font-bold">
              WORLD WIDE #1 NO LIMIT HIT ENGINE
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-display text-transparent bg-clip-text bg-gradient-to-r from-white via-pink-300 via-yellow-300 to-cyan-300 mt-1">
            AUTOMATED CARTOON AVATAR BAND
          </h2>
          <p className="text-xs font-mono text-slate-400">
            9 Warrior-Musicians • Skunky Trip-Crop Hop-Scot-Storch Grooves • Zero-Latency Web Audio
          </p>
        </div>

        {/* Master Play Button, Sexy Band Mode Toggle & Shimmering Export Button */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Sexy Band Mode Game Faces Toggle */}
          <button
            id="btn-toggle-sexy-band-mode"
            onClick={toggleSexyBandMode}
            className={`px-4 py-2.5 rounded-2xl font-mono text-xs font-black flex items-center gap-2 transition-all cursor-pointer shadow-lg active:scale-95 border ${
              sexyBandMode
                ? 'bg-gradient-to-r from-pink-600 via-rose-600 to-yellow-500 text-white border-white shadow-[0_0_20px_rgba(255,0,127,0.6)] animate-pulse'
                : 'bg-slate-900/90 text-slate-300 hover:text-white border-slate-800'
            }`}
          >
            <Flame className={`w-4 h-4 ${sexyBandMode ? 'text-yellow-200 fill-current' : 'text-slate-400'}`} />
            <span>{sexyBandMode ? '🔥 SEXY BAND: GAME FACES ON' : 'BAND: GAME FACES OFF'}</span>
          </button>

          {/* Master Play / Pause Button */}
          <button
            id="btn-master-play-no-limit-hit"
            onClick={togglePlayPause}
            className={`px-5 py-2.5 rounded-2xl font-display font-black text-sm sm:text-base flex items-center gap-2.5 transition-all cursor-pointer shadow-lg active:scale-95 ${
              isPlaying
                ? 'bg-gradient-to-r from-yellow-500 via-pink-600 to-rose-600 text-white shadow-[0_0_25px_rgba(255,0,127,0.7)] border-2 border-white'
                : 'bg-gradient-to-r from-cyan-500 via-pink-500 to-yellow-400 text-slate-950 hover:brightness-110 shadow-[0_0_20px_rgba(0,243,255,0.4)] border border-cyan-300'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-5 h-5 fill-current animate-spin text-yellow-200" />
                <span>PAUSE JAM</span>
                <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-black/40 text-yellow-200 border border-yellow-300/30">Space</kbd>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-current text-slate-950" />
                <span>🚀 AUTO-JAM: #1 HIT</span>
                <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-black/20 text-slate-900 border border-slate-900/40">Space</kbd>
              </>
            )}
          </button>

          {/* SHIMMERING SEXY BAND MODE EXPORT BUTTON (Audio File & Serialized Band Preset) */}
          <button
            id="btn-open-export-hub"
            onClick={() => setIsExportModalOpen(true)}
            className="relative px-5 py-2.5 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 via-yellow-400 to-cyan-400 hover:brightness-110 text-slate-950 border-2 border-white text-xs font-mono font-black flex items-center gap-2.5 transition-all cursor-pointer active:scale-95 shadow-[0_0_25px_rgba(255,0,127,0.7)] overflow-hidden group"
          >
            {/* Animated Neon Shimmer Streak */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />

            {/* Rotating Record & Waveform Icon */}
            <div className="flex items-center gap-1">
              <Disc className="w-4 h-4 text-slate-950 animate-spin" />
              <Activity className="w-3.5 h-3.5 text-slate-950 animate-pulse" />
            </div>

            <div className="flex flex-col items-start leading-tight">
              <span className="font-display font-black text-xs sm:text-sm tracking-wider">
                🔥 EXPORT BAND BEAT
              </span>
              <span className="text-[9px] font-mono font-bold text-slate-900/90 tracking-tighter">
                AUDIO (.WAV) / BAND PRESET JSON
              </span>
            </div>
          </button>

          {/* Visual Customizer Launcher */}
          <button
            id="btn-open-visual-editor"
            onClick={() => setIsVisualEditorOpen(true)}
            className="px-4 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-850 text-cyan-300 hover:text-white border border-cyan-500/40 text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer active:scale-95 shadow-md"
          >
            <Edit3 className="w-4 h-4 text-cyan-400" />
            <span>GAME FACES</span>
          </button>

          {/* View Mode Toggle: Grid Matrix vs Cartoon Band Stage vs MIDI Mapper */}
          <div className="flex items-center bg-slate-950/90 rounded-xl p-1 border border-cyan-500/30 font-mono text-xs">
            <button
              onClick={() => setActiveViewTab('CARTOON_STAGE')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${
                activeViewTab === 'CARTOON_STAGE'
                  ? 'bg-pink-500/30 text-pink-200 border border-pink-400/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              BAND STAGE (9)
            </button>
            <button
              onClick={() => setActiveViewTab('SEQUENCER')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${
                activeViewTab === 'SEQUENCER'
                  ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-400/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              9-D MATRIX
            </button>
            <button
              id="btn-tab-midi-mapper"
              onClick={() => setActiveViewTab('MIDI_MAPPER')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold flex items-center gap-1.5 ${
                activeViewTab === 'MIDI_MAPPER'
                  ? 'bg-yellow-500/30 text-yellow-200 border border-yellow-400/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sliders className="w-3.5 h-3.5 text-yellow-400" />
              <span>MIDI MAPPER</span>
            </button>
          </div>
        </div>
      </div>

      {/* 9-D Master Timeline Bar (D1 through D9) */}
      <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-pink-400 animate-ping" />
          <span className="text-xs font-mono font-bold text-slate-300">
            BAR 01 : STEP D{currentStep + 1} / D9
          </span>
        </div>

        {/* The 9 D Step Indicators */}
        <div className="grid grid-cols-9 gap-1.5 w-full sm:w-auto">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((s) => {
            const isCurrent = isPlaying && currentStep === s;
            return (
              <div
                key={s}
                className={`px-2.5 py-1.5 rounded-lg text-center font-mono font-bold text-xs transition-all duration-100 ${
                  isCurrent
                    ? 'bg-gradient-to-t from-pink-600 to-yellow-400 text-slate-950 font-black shadow-[0_0_15px_#ff007f] scale-110 border border-white'
                    : 'bg-slate-900 text-slate-400 border border-slate-800'
                }`}
              >
                D{s + 1}
              </div>
            );
          })}
        </div>

        {/* Quick Export Mini Toolbar */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleQuickExportWav}
            disabled={isQuickExportingWav}
            className="px-2.5 py-1 rounded-lg bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/40 text-[11px] font-mono font-bold text-cyan-300 flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
            title="Instant 1-Click Audio File (.WAV) Download"
          >
            <Music className="w-3 h-3 text-cyan-400" />
            <span>{isQuickExportingWav ? 'RENDERING...' : 'QUICK .WAV'}</span>
          </button>

          <button
            onClick={handleQuickCopyJson}
            className="px-2.5 py-1 rounded-lg bg-yellow-950/80 hover:bg-yellow-900 border border-yellow-500/40 text-[11px] font-mono font-bold text-yellow-300 flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
            title="Copy Serialized Band Preset JSON String"
          >
            {isQuickCopiedJson ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            <span>{isQuickCopiedJson ? 'COPIED!' : 'COPY PRESET'}</span>
          </button>
        </div>
      </div>

      {/* Groove Presets & Real-Time Sonic Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Preset Selector Chips */}
        <div className="lg:col-span-8 flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
            HIT PRESETS:
          </span>
          {BEAT_PRESETS.map((preset, index) => (
            <button
              key={preset.id}
              onClick={() => handleApplyPreset(preset)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border flex items-center gap-1.5 ${
                selectedPresetId === preset.id
                  ? 'bg-gradient-to-r from-pink-600 to-cyan-600 text-white border-pink-400 shadow-[0_0_12px_rgba(255,0,127,0.4)]'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border-slate-800'
              }`}
            >
              <span>{preset.name}</span>
              <kbd className="text-[10px] px-1.5 py-0.2 rounded bg-black/40 text-cyan-300 border border-cyan-500/30">
                {index + 1}
              </kbd>
            </button>
          ))}
        </div>

        {/* Quick Matrix Action Tools */}
        <div className="lg:col-span-4 flex items-center justify-start lg:justify-end gap-2">
          <button
            onClick={handleRandomizeGroove}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-yellow-300 border border-yellow-500/40 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>RANDOMIZE</span>
          </button>
          <button
            onClick={handleClearMatrix}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-rose-400 border border-rose-500/40 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>CLEAR</span>
          </button>
        </div>
      </div>

      {/* Sliders: BPM, Swing %, and Analog Filter Cutoff */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-950/70 border border-pink-500/20 text-xs font-mono">
        {/* BPM Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-slate-300 font-bold">
            <span>TEMPO (BPM):</span>
            <span className="text-cyan-300">{bpm} BPM</span>
          </div>
          <input
            type="range"
            min="60"
            max="160"
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-900 rounded-lg"
          />
        </div>

        {/* Skunky Swing Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-slate-300 font-bold">
            <span>SKUNKY SWING %:</span>
            <span className="text-pink-300">{swingPct}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="80"
            value={swingPct}
            onChange={(e) => setSwingPct(Number(e.target.value))}
            className="w-full accent-pink-400 cursor-pointer h-1.5 bg-slate-900 rounded-lg"
          />
        </div>

        {/* Master Lowpass Filter Cutoff */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-slate-300 font-bold">
            <span>ANALOG FILTER CUTOFF:</span>
            <span className="text-yellow-300">{filterCutoff} Hz</span>
          </div>
          <input
            type="range"
            min="400"
            max="18000"
            step="100"
            value={filterCutoff}
            onChange={(e) => setFilterCutoff(Number(e.target.value))}
            className="w-full accent-yellow-400 cursor-pointer h-1.5 bg-slate-900 rounded-lg"
          />
        </div>
      </div>

      {/* VIEW TAB 1: CARTOON SMART OBJECT BAND STAGE (All 9 Warriors Jamming in Sexy Game Faces) */}
      {activeViewTab === 'CARTOON_STAGE' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="w-2.5 h-2.5 rounded-full bg-pink-500 animate-ping" />
              <span className="font-bold text-white uppercase tracking-wider">
                9 CARTOON AVATAR BAND ON STAGE
              </span>
              <span className="text-slate-400">
                ({sexyBandMode ? '🔥 SEXY GAME FACES LOCKED' : 'STANDARD VIEW'})
              </span>
            </div>

            <button
              onClick={() => setIsVisualEditorOpen(true)}
              className="text-xs font-mono font-bold text-pink-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>CUSTOMIZE GAME FACES & RIGS</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {avatars.map((avatar) => {
              const isAvatarStep = isPlaying && activeStepAvatars.includes(avatar.id);
              return (
                <CartoonMusicianRig
                  key={avatar.id}
                  avatarId={avatar.id}
                  name={avatar.name}
                  codename={avatar.codename}
                  accentColor={avatar.accentColor}
                  secondaryColor={avatar.secondaryColor}
                  cartoonMusician={avatar.cartoonMusician}
                  isActiveStep={isAvatarStep}
                  isPlaying={isPlaying}
                  sexyBandMode={sexyBandMode}
                  onTriggerSolo={() => handleSoloMusicianRiff(avatar.id)}
                  onOpenVisualEditor={() => setIsVisualEditorOpen(true)}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW TAB 2: 9-D POLY-METER SEQUENCER MATRIX */}
      {activeViewTab === 'SEQUENCER' && (
        <div className="space-y-2.5 overflow-x-auto pb-2">
          {/* Timeline Header Row */}
          <div className="min-w-[760px] grid grid-cols-12 gap-2 items-center px-3 py-1.5 bg-slate-950/80 rounded-xl border border-slate-800 text-[11px] font-mono text-slate-400">
            <div className="col-span-4 uppercase tracking-wider font-bold">
              AVATAR MUSICIAN & RIG
            </div>
            <div className="col-span-8 grid grid-cols-9 gap-1.5 text-center font-bold">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className={currentStep === i && isPlaying ? 'text-pink-400' : ''}>
                  D{i + 1}
                </div>
              ))}
            </div>
          </div>

          {/* 9 Tracks: 1 per avatar warrior */}
          {tracks.map((track) => {
            const isAvatarActiveThisStep = isPlaying && activeStepAvatars.includes(track.avatarId);
            return (
              <div
                key={track.avatarId}
                className={`min-w-[760px] grid grid-cols-12 gap-2 items-center p-2 rounded-xl transition-all border ${
                  isAvatarActiveThisStep
                    ? 'bg-slate-900/90 border-pink-500/50 shadow-[0_0_15px_rgba(255,0,127,0.2)]'
                    : 'bg-slate-950/70 border-slate-800/80 hover:border-cyan-500/30'
                }`}
              >
                {/* Musician Info & Controls */}
                <div className="col-span-4 flex items-center justify-between pr-2">
                  <div className="flex items-center gap-2 overflow-hidden">
                    <button
                      onClick={() => handleSoloMusicianRiff(track.avatarId)}
                      className="w-7 h-7 rounded-lg bg-slate-900 border flex items-center justify-center cursor-pointer transition-all hover:scale-110 active:scale-95 flex-shrink-0"
                      style={{ borderColor: track.color }}
                      title="Trigger Solo Riff"
                    >
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: track.color }} />
                    </button>
                    <div className="truncate">
                      <div className="text-xs font-bold font-display text-white truncate flex items-center gap-1.5">
                        <span>{track.name}</span>
                        {isAvatarActiveThisStep && (
                          <span className="text-[9px] px-1 py-0.2 rounded bg-pink-500 text-white font-mono">
                            {track.comicHitText}
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] font-mono text-slate-400 truncate">
                        {track.instrumentName}
                      </div>
                    </div>
                  </div>

                  {/* Solo & Mute Toggles */}
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      onClick={() => toggleSolo(track.avatarId)}
                      className={`w-6 h-6 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                        track.isSolo
                          ? 'bg-yellow-400 text-slate-950 font-black shadow-[0_0_8px_#ffd700]'
                          : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                      title="Solo Track"
                    >
                      S
                    </button>
                    <button
                      onClick={() => toggleMute(track.avatarId)}
                      className={`w-6 h-6 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                        track.isMuted
                          ? 'bg-red-500 text-white shadow-[0_0_8px_#ef4444]'
                          : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                      title="Mute Track"
                    >
                      M
                    </button>
                  </div>
                </div>

                {/* 9 Step Buttons */}
                <div className="col-span-8 grid grid-cols-9 gap-1.5">
                  {track.steps.map((isActive, stepIdx) => {
                    const isPlayheadHere = isPlaying && currentStep === stepIdx;
                    return (
                      <button
                        key={stepIdx}
                        onClick={() => toggleStep(track.avatarId, stepIdx)}
                        className={`h-9 rounded-lg transition-all font-mono text-xs font-bold cursor-pointer relative overflow-hidden flex items-center justify-center border ${
                          isActive
                            ? isPlayheadHere
                              ? 'bg-white text-slate-950 border-white shadow-[0_0_15px_#ffffff] scale-105'
                              : 'border-pink-400/80 text-white shadow-[0_0_8px_rgba(255,0,127,0.3)]'
                            : isPlayheadHere
                            ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-300'
                            : 'bg-slate-900/80 hover:bg-slate-850 text-slate-600 border-slate-800'
                        }`}
                        style={{
                          background: isActive
                            ? isPlayheadHere
                              ? '#ffffff'
                              : `linear-gradient(135deg, ${track.color}, #ff007f)`
                            : undefined,
                        }}
                      >
                        {isActive ? `D${stepIdx + 1}` : ''}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW 3: MIDI CONTROLLER MAPPING INTERFACE */}
      {activeViewTab === 'MIDI_MAPPER' && (
        <MidiControllerMappingPanel
          onLogEvent={onLogEvent}
        />
      )}

      {/* ONE-SHOT DJ ACTION FX LAUNCHPAD */}
      <div className="pt-4 border-t border-pink-500/20 space-y-2">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Disc className="w-3.5 h-3.5 text-pink-400 animate-spin" />
            <span>LIVE DJ SCRATCH & ONE-SHOT ACTION FX:</span>
          </span>
          <span className="text-cyan-400 font-bold">INSTANT HIT TRIGGERS</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          <button
            onClick={() => {
              audioEngine.triggerTapeStopOneShot();
              onLogEvent?.('[DJ FX] Singularity Tape-Stop Triggered!', 'AUDIO');
            }}
            className="py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-fuchsia-500/40 text-fuchsia-300 hover:text-white font-mono text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95"
          >
            <span>📼 TAPE STOP</span>
          </button>
          <button
            onClick={() => {
              audioEngine.triggerVinylScratchOneShot();
              onLogEvent?.('[DJ FX] Mantis Paua Turntable Scratch Cut!', 'AUDIO');
            }}
            className="py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-emerald-500/40 text-emerald-300 hover:text-white font-mono text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95"
          >
            <span>💿 VINYL SCRATCH</span>
          </button>
          <button
            onClick={() => {
              audioEngine.triggerBassDropOneShot();
              onLogEvent?.('[DJ FX] Abyssal 808 Sub-Drop Bomb!', 'AUDIO');
            }}
            className="py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 text-cyan-300 hover:text-white font-mono text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95"
          >
            <span>💥 808 SUB BOMB</span>
          </button>
          <button
            onClick={() => {
              audioEngine.triggerDragon9ChopOneShot();
              onLogEvent?.('[DJ FX] Dragon9 Master Monolith Vocal Vox!', 'AUDIO');
            }}
            className="py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-pink-500/40 text-pink-300 hover:text-white font-mono text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95"
          >
            <span>🎤 D9 VOX CHOP</span>
          </button>
          <button
            onClick={() => {
              audioEngine.triggerSolarBrassOneShot();
              onLogEvent?.('[DJ FX] Solar Corona 528Hz Brass Blast!', 'AUDIO');
            }}
            className="py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-yellow-500/40 text-yellow-300 hover:text-white font-mono text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 col-span-2 sm:col-span-1"
          >
            <span>🔥 SOLAR BRASS</span>
          </button>
        </div>
      </div>

      {/* Avatar Visual Customizer Modal */}
      <AvatarVisualEditorModal
        isOpen={isVisualEditorOpen}
        onClose={() => setIsVisualEditorOpen(false)}
        avatars={avatars}
        onUpdateAvatarCustomization={handleUpdateAvatarCustomization}
        onBatchApplyCustomization={handleBatchApplyCustomization}
        onLogEvent={onLogEvent}
      />

      {/* Multi-Format Beat & Band Preset Export Center */}
      <BeatExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        tracks={tracks}
        bpm={bpm}
        swingPct={swingPct}
        avatars={avatars}
        sexyBandMode={sexyBandMode}
        onImportBandPreset={handleImportBandPreset}
        onLogEvent={onLogEvent}
      />
    </div>
  );
};
