import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Zap,
  Activity,
  Flame,
  Volume2,
  Video,
  Shield,
  Radio,
  Cpu,
  RefreshCw,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Layers,
  Terminal,
  Crosshair,
  Gauge,
  Waves
} from 'lucide-react';
import { AvatarData, AvatarId, OperationalMode } from '../types';
import { INITIAL_AVATARS } from '../data/mockAvatars';
import { AvatarVisualizer } from './AvatarVisualizer';
import { CinematicIntroPlayer } from './CinematicIntroPlayer';
import { audioEngine } from '../utils/audioSynthesizer';

interface AvatarRegistryProps {
  onLogEvent?: (message: string, level: 'INFO' | 'SYNC' | 'KINETIC' | 'WARN' | 'OVERDRIVE' | 'AUDIO', avatarId?: AvatarId) => void;
  filterMode?: string;
}

export const AvatarRegistry: React.FC<AvatarRegistryProps> = ({ onLogEvent, filterMode = 'ALL' }) => {
  const [avatars, setAvatars] = useState<AvatarData[]>(INITIAL_AVATARS);
  const [hoveredAvatarId, setHoveredAvatarId] = useState<AvatarId | null>(null);
  const [expandedCardId, setExpandedCardId] = useState<AvatarId | null>(null);
  const [activeVideoId, setActiveVideoId] = useState<AvatarId | null>(null);
  const [isGeneratingVideo, setIsGeneratingVideo] = useState<{ [key in AvatarId]?: boolean }>({});
  const [generationProgress, setGenerationProgress] = useState<{ [key in AvatarId]?: number }>({});

  // Real-time telemetry subtle oscillations to simulate live neural link
  useEffect(() => {
    const interval = setInterval(() => {
      setAvatars((prevAvatars) =>
        prevAvatars.map((av) => {
          const jitter = (Math.random() - 0.5) * 0.4;
          const powerJitter = (Math.random() - 0.5) * 0.6;
          return {
            ...av,
            telemetry: {
              ...av.telemetry,
              syncRate: Math.min(100, Math.max(90, +(av.telemetry.syncRate + jitter * 0.2).toFixed(1))),
              powerOutputGW: Math.max(5, +(av.telemetry.powerOutputGW + powerJitter).toFixed(1)),
              quantumCoherencePct: Math.min(100, Math.max(95, +(av.telemetry.quantumCoherencePct + jitter * 0.1).toFixed(1))),
            },
          };
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Mode Change Handler
  const handleModeChange = (id: AvatarId, newMode: OperationalMode) => {
    setAvatars((prev) =>
      prev.map((av) => (av.id === id ? { ...av, status: newMode } : av))
    );

    const target = avatars.find((a) => a.id === id);
    const avatarName = target ? target.name : id;

    if (newMode === 'KINETIC_PUNCH') {
      audioEngine.playKineticPunchAcoustic();
      onLogEvent?.(`[KINETIC EXECUTION] ${avatarName} triggered KINETIC_PUNCH shockwave! Shards & plasma fracture active.`, 'KINETIC', id);
    } else if (newMode === 'OVERDRIVE') {
      audioEngine.playInterfacePing(980);
      onLogEvent?.(`[OVERDRIVE WARNING] ${avatarName} entered OVERDRIVE mode. Power output surging!`, 'OVERDRIVE', id);
    } else if (newMode === 'SYNCING') {
      audioEngine.playInterfacePing(520);
      onLogEvent?.(`[NEURAL SYNC] ${avatarName} synchronizing quantum matrices across all nodes.`, 'SYNC', id);
    } else {
      audioEngine.playInterfacePing(440);
      onLogEvent?.(`[STATE RESTORE] ${avatarName} stabilized to CALM operational threshold.`, 'INFO', id);
    }
  };

  // Vocal Profile Trigger
  const handleTriggerVocal = (avatar: AvatarData) => {
    if (avatar.id === 'night-fish') {
      audioEngine.playNightFishVocal();
      onLogEvent?.(`[VOCAL HARMONIC] Night Fish emitted 32Hz-60Hz sub-bass rumble with hieroglyphic data pulses.`, 'AUDIO', avatar.id);
    } else if (avatar.id === 'mantis-v1') {
      audioEngine.playMantisVocal();
      onLogEvent?.(`[VOCAL HARMONIC] Mantis v.1 fired 8kHz-12kHz high-frequency synthetic chirp interrupt burst.`, 'AUDIO', avatar.id);
    } else {
      audioEngine.playDragon9Vocal();
      onLogEvent?.(`[VOCAL HARMONIC] Dragon9 Core synthesized multi-layered resonant chord with terminal feedback.`, 'AUDIO', avatar.id);
    }
  };

  // Fire Cinematic Intro Video Generation Pipeline
  const handleFireCinematicIntro = (avatar: AvatarData) => {
    const id = avatar.id;
    if (isGeneratingVideo[id]) return;

    audioEngine.playInterfacePing(880);
    setIsGeneratingVideo((prev) => ({ ...prev, [id]: true }));
    setGenerationProgress((prev) => ({ ...prev, [id]: 10 }));
    setActiveVideoId(null);

    onLogEvent?.(`[VEO 2.0 PIPELINE] POST /api/avatars/${id}/intro-video initiated for "${avatar.name}". Model: Google Veo 2.0-Pro`, 'SYNC', id);

    // Simulate real-time asynchronous generation steps
    const stepInterval = setInterval(() => {
      setGenerationProgress((prev) => {
        const curr = prev[id] || 10;
        if (curr >= 95) {
          clearInterval(stepInterval);
          setIsGeneratingVideo((p) => ({ ...p, [id]: false }));
          setActiveVideoId(id);
          onLogEvent?.(`[VEO 2.0 SUCCESS] 10-second 4K intro video rendered and cached for ${avatar.name}! Ready for embedded playback.`, 'INFO', id);
          return { ...prev, [id]: 100 };
        }
        return { ...prev, [id]: curr + 22 };
      });
    }, 450);
  };

  // Global Action Drawer Triggers
  const handleGlobalMode = (mode: OperationalMode) => {
    setAvatars((prev) => prev.map((av) => ({ ...av, status: mode })));
    if (mode === 'KINETIC_PUNCH') {
      audioEngine.playKineticPunchAcoustic();
      onLogEvent?.(`[GLOBAL COMMAND] ALL AVATARS FIRED KINETIC_PUNCH SIMULTANEOUSLY!`, 'KINETIC');
    } else if (mode === 'OVERDRIVE') {
      audioEngine.playInterfacePing(1100);
      onLogEvent?.(`[GLOBAL COMMAND] OVERDRIVE ENGAGED ON ALL REGISTRY NODES!`, 'OVERDRIVE');
    } else if (mode === 'CALM') {
      audioEngine.playInterfacePing(400);
      onLogEvent?.(`[GLOBAL COMMAND] ALL NODES CALMED AND SYNCHRONIZED.`, 'INFO');
    }
  };

  const filteredAvatars = avatars.filter((av) => {
    if (filterMode === 'ALL') return true;
    return av.id === filterMode;
  });

  return (
    <div id="avatar-registry-matrix" className="w-full space-y-6">
      {/* Quick Action Matrix Drawer */}
      <div className="holo-glass-panel rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 border border-cyan-500/30">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-cyan-950/70 border border-cyan-400/40 text-cyan-300">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold font-display tracking-wider text-cyan-300">
              AVATAR REGISTRY MATRIX
            </h3>
            <p className="text-xs text-slate-400 font-mono">
              3 Core Entities Online | Quantum Coherence Avg: 99.2%
            </p>
          </div>
        </div>

        {/* Global Matrix Mode Triggers */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="text-slate-400 text-[11px] uppercase tracking-wider hidden sm:inline">
            Global Override:
          </span>
          <button
            id="btn-global-calm"
            onClick={() => handleGlobalMode('CALM')}
            className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 hover:border-cyan-400/50 cursor-pointer transition-all active:scale-95"
          >
            Calm All
          </button>
          <button
            id="btn-global-sync"
            onClick={() => handleGlobalMode('SYNCING')}
            className="px-3 py-1.5 rounded-lg bg-cyan-950/60 hover:bg-cyan-900/80 text-cyan-300 border border-cyan-500/40 hover:border-cyan-400 cursor-pointer transition-all active:scale-95"
          >
            Sync Matrix
          </button>
          <button
            id="btn-global-kinetic"
            onClick={() => handleGlobalMode('KINETIC_PUNCH')}
            className="px-3 py-1.5 rounded-lg bg-pink-950/60 hover:bg-pink-900/80 text-pink-300 border border-pink-500/50 hover:border-pink-400 cursor-pointer transition-all active:scale-95 font-bold shadow-[0_0_15px_rgba(255,0,127,0.3)]"
          >
            ⚡ Kinetic Punch All
          </button>
          <button
            id="btn-global-overdrive"
            onClick={() => handleGlobalMode('OVERDRIVE')}
            className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-yellow-950 to-pink-950 text-yellow-300 border border-yellow-500/50 hover:border-yellow-400 cursor-pointer transition-all active:scale-95 font-bold"
          >
            🔥 Overdrive
          </button>
        </div>
      </div>

      {/* 3 Core Avatar Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {filteredAvatars.map((avatar) => {
          const isHovered = hoveredAvatarId === avatar.id;
          const isKinetic = avatar.status === 'KINETIC_PUNCH';
          const isOverdrive = avatar.status === 'OVERDRIVE';
          const isSyncing = avatar.status === 'SYNCING';
          const isGenerating = isGeneratingVideo[avatar.id];
          const progress = generationProgress[avatar.id] || 0;
          const isVideoActive = activeVideoId === avatar.id;
          const isExpanded = expandedCardId === avatar.id;

          return (
            <motion.div
              key={avatar.id}
              id={`avatar-card-${avatar.id}`}
              layout
              onMouseEnter={() => setHoveredAvatarId(avatar.id)}
              onMouseLeave={() => setHoveredAvatarId(null)}
              className={`rounded-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden relative ${
                isKinetic
                  ? 'holo-glass-kinetic'
                  : isOverdrive
                  ? 'border-yellow-400/80 shadow-[0_0_30px_rgba(250,204,21,0.4)] bg-slate-950/90'
                  : isHovered
                  ? 'holo-glass-active'
                  : 'holo-glass-panel'
              }`}
            >
              {/* Card Header */}
              <div className="p-4 sm:p-5 border-b border-cyan-500/20 flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="text-pink-400 font-bold tracking-widest">{avatar.codename}</span>
                    <span className="text-slate-600">/</span>
                    <span className="text-cyan-300 font-medium">{avatar.avatarSignature}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black font-display tracking-wide mt-1 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-pink-400">
                    {avatar.name}
                  </h2>
                  <p className="text-xs font-mono text-cyan-400/90 mt-0.5 font-semibold">
                    {avatar.formTitle}
                  </p>
                </div>

                {/* Status Badge */}
                <div
                  className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase border flex items-center gap-1.5 shadow-sm ${
                    isKinetic
                      ? 'bg-pink-500/20 text-pink-300 border-pink-400 animate-pulse shadow-[0_0_12px_#ff007f]'
                      : isOverdrive
                      ? 'bg-yellow-500/20 text-yellow-300 border-yellow-400 animate-pulse'
                      : isSyncing
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400'
                      : 'bg-slate-800/80 text-slate-300 border-slate-700'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isKinetic
                        ? 'bg-pink-400'
                        : isOverdrive
                        ? 'bg-yellow-400'
                        : isSyncing
                        ? 'bg-cyan-400'
                        : 'bg-emerald-400'
                    }`}
                  />
                  {avatar.status}
                </div>
              </div>

              {/* Visualizer / Video Container */}
              <div className="p-4 sm:p-5 space-y-4">
                {isVideoActive ? (
                  <CinematicIntroPlayer
                    avatar={avatar}
                    onClose={() => setActiveVideoId(null)}
                  />
                ) : (
                  <AvatarVisualizer
                    avatarId={avatar.id}
                    mode={avatar.status}
                    isHovered={isHovered}
                    accentColor={avatar.accentColor}
                    secondaryColor={avatar.secondaryColor}
                  />
                )}

                {/* Video Generation Loading Bar */}
                {isGenerating && (
                  <div className="bg-slate-950 p-3 rounded-xl border border-pink-500/40 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-pink-400 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 animate-spin" /> Rendering Veo 2.0 Intro Reel...
                      </span>
                      <span className="text-cyan-300 font-bold">{progress}%</span>
                    </div>
                    <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-pink-500/30">
                      <motion.div
                        className="h-full bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Street Fighter Style Morphing Residue Badge */}
                <div className="bg-slate-950/70 p-3 rounded-xl border border-cyan-500/20 text-xs font-mono space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 uppercase">
                    <span className="flex items-center gap-1.5 text-cyan-300 font-semibold">
                      <Crosshair className="w-3.5 h-3.5" /> Morphing Residue:
                    </span>
                    <span className="text-pink-400 font-bold">{avatar.morphingResidue.title.split('&')[0]}</span>
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    {avatar.morphingResidue.description}
                  </p>
                </div>

                {/* Vocal Profile & Harmonic Trigger */}
                <div className="bg-slate-950/70 p-3 rounded-xl border border-pink-500/20 flex items-center justify-between gap-3 text-xs font-mono">
                  <div>
                    <div className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Waves className="w-3.5 h-3.5 text-pink-400" /> Vocal Harmonic Profile:
                    </div>
                    <div className="text-pink-300 font-bold text-xs mt-0.5">
                      {avatar.vocalProfile.frequencyRange}
                    </div>
                    <div className="text-[10px] text-slate-400 line-clamp-1">
                      {avatar.vocalProfile.harmonicTriggers}
                    </div>
                  </div>

                  <button
                    id={`btn-vocal-${avatar.id}`}
                    onClick={() => handleTriggerVocal(avatar)}
                    className="px-3 py-2 rounded-lg bg-gradient-to-r from-pink-600/30 to-cyan-600/30 hover:from-pink-600/50 hover:to-cyan-600/50 text-white border border-pink-500/40 hover:border-pink-400 flex items-center gap-1.5 cursor-pointer font-bold transition-all active:scale-95 shadow-[0_0_10px_rgba(255,0,127,0.2)]"
                    title="Play character harmonic voice profile"
                  >
                    <Volume2 className="w-4 h-4 text-cyan-300" />
                    <span>Trigger</span>
                  </button>
                </div>

                {/* Live Telemetry Gauges */}
                <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-950/60 p-3 rounded-xl border border-cyan-500/20">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400">SYNC RATE</span>
                    <span className="text-cyan-300 font-bold text-sm">
                      {avatar.telemetry.syncRate.toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400">HARMONIC FREQ</span>
                    <span className="text-pink-300 font-bold text-sm">
                      {avatar.telemetry.harmonicFreqHz >= 1000
                        ? `${(avatar.telemetry.harmonicFreqHz / 1000).toFixed(1)} kHz`
                        : `${avatar.telemetry.harmonicFreqHz.toFixed(1)} Hz`}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400">POWER OUTPUT</span>
                    <span className="text-yellow-300 font-bold text-sm">
                      {avatar.telemetry.powerOutputGW} GW
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400">CORE TEMP</span>
                    <span className="text-emerald-300 font-bold text-sm">
                      {avatar.telemetry.coreTempCelsius > 0
                        ? `+${avatar.telemetry.coreTempCelsius}°C`
                        : `${avatar.telemetry.coreTempCelsius}°C`}
                    </span>
                  </div>
                </div>

                {/* Collapsible Deep Specs & Glyph Tags */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-2 pt-2 border-t border-cyan-500/20 text-xs font-mono"
                    >
                      <div className="text-[11px] text-slate-300 italic">
                        {avatar.tacticalQuote}
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {avatar.glyphTags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-500/30 text-[10px]"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                      <div className="text-[10px] text-slate-400 pt-1">
                        <span className="text-pink-400 font-bold">VEO PROMPT: </span>
                        {avatar.videoIntro.prompt}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Action Buttons & Mode Selectors */}
              <div className="p-4 sm:p-5 pt-0 space-y-3">
                {/* Mode Selector Controls */}
                <div className="grid grid-cols-4 gap-1.5 text-[11px] font-mono">
                  <button
                    id={`btn-calm-${avatar.id}`}
                    onClick={() => handleModeChange(avatar.id, 'CALM')}
                    className={`py-1.5 rounded-lg border transition-all cursor-pointer ${
                      avatar.status === 'CALM'
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold'
                        : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                  >
                    CALM
                  </button>
                  <button
                    id={`btn-sync-${avatar.id}`}
                    onClick={() => handleModeChange(avatar.id, 'SYNCING')}
                    className={`py-1.5 rounded-lg border transition-all cursor-pointer ${
                      avatar.status === 'SYNCING'
                        ? 'bg-yellow-500/20 border-yellow-400 text-yellow-300 font-bold'
                        : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                  >
                    SYNC
                  </button>
                  <button
                    id={`btn-kinetic-${avatar.id}`}
                    onClick={() => handleModeChange(avatar.id, 'KINETIC_PUNCH')}
                    className={`py-1.5 rounded-lg border transition-all cursor-pointer ${
                      avatar.status === 'KINETIC_PUNCH'
                        ? 'bg-pink-600/40 border-pink-400 text-pink-200 font-black shadow-[0_0_12px_#ff007f]'
                        : 'bg-pink-950/40 hover:bg-pink-900/60 border-pink-500/40 text-pink-300 font-semibold'
                    }`}
                  >
                    ⚡ PUNCH
                  </button>
                  <button
                    id={`btn-overdrive-${avatar.id}`}
                    onClick={() => handleModeChange(avatar.id, 'OVERDRIVE')}
                    className={`py-1.5 rounded-lg border transition-all cursor-pointer ${
                      avatar.status === 'OVERDRIVE'
                        ? 'bg-yellow-500/30 border-yellow-400 text-yellow-300 font-black'
                        : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                  >
                    DRIVE
                  </button>
                </div>

                {/* Cinematic Intro Button & Expand Drawer */}
                <div className="flex items-center gap-2">
                  <button
                    id={`btn-cinematic-intro-${avatar.id}`}
                    disabled={isGenerating}
                    onClick={() => handleFireCinematicIntro(avatar)}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-500 hover:from-pink-500 hover:to-cyan-400 text-white font-display font-bold text-xs tracking-wider border border-pink-400 flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 shadow-[0_0_20px_rgba(255,0,127,0.35)] disabled:opacity-50"
                  >
                    <Video className="w-4 h-4 text-cyan-200" />
                    <span>{isVideoActive ? 'RE-RENDER INTRO' : 'FIRE CINEMATIC INTRO'}</span>
                  </button>

                  <button
                    id={`btn-expand-${avatar.id}`}
                    onClick={() => setExpandedCardId(isExpanded ? null : avatar.id)}
                    className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 cursor-pointer transition-all"
                    title={isExpanded ? 'Collapse specs' : 'Expand deep specifications'}
                  >
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
