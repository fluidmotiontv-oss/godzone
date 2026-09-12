import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield,
  Zap,
  Volume2,
  Video,
  Layers,
  Sparkles,
  Flame,
  Radio,
  Clock,
  Terminal,
  ChevronRight,
  Activity,
  Cpu,
  RefreshCw,
  Eye,
  Sliders
} from 'lucide-react';
import { AvatarData, AvatarId, OperationalMode, TriadId } from '../types';
import { INITIAL_AVATARS, TRIADS_METADATA } from '../data/mockAvatars';
import { AvatarVisualizer } from './AvatarVisualizer';
import { CinematicIntroPlayer } from './CinematicIntroPlayer';
import { audioEngine } from '../utils/audioSynthesizer';

interface AvatarRegistryProps {
  onLogEvent?: (
    message: string,
    level: 'INFO' | 'SYNC' | 'KINETIC' | 'WARN' | 'OVERDRIVE' | 'AUDIO',
    avatarId?: AvatarId
  ) => void;
  filterMode: string;
}

export const AvatarRegistry: React.FC<AvatarRegistryProps> = ({ onLogEvent, filterMode }) => {
  const [avatars, setAvatars] = useState<AvatarData[]>(INITIAL_AVATARS);
  const [activeTriadTab, setActiveTriadTab] = useState<'ALL' | TriadId>('ALL');
  const [selectedAvatarId, setSelectedAvatarId] = useState<AvatarId>('night-fish');
  const [hoveredAvatarId, setHoveredAvatarId] = useState<AvatarId | null>(null);
  const [activeVideoId, setActiveVideoId] = useState<AvatarId | null>(null);
  const [isGeneratingVideo, setIsGeneratingVideo] = useState<Record<string, boolean>>({});
  const [generationProgress, setGenerationProgress] = useState<Record<string, number>>({});

  // Trigger individual Avatar Vocal Profile
  const handleTriggerVocal = (avatar: AvatarData) => {
    audioEngine.playAvatarVocal(avatar.id);
    onLogEvent?.(
      `[VOCAL PROFILE] Triggered acoustic response for ${avatar.name} (${avatar.vocalProfile.frequencyRange}). Profile: ${avatar.vocalProfile.harmonicTriggers}`,
      'AUDIO',
      avatar.id
    );
  };

  // Change individual Avatar Operational Mode
  const handleModeChange = (id: AvatarId, mode: OperationalMode) => {
    setAvatars((prev) =>
      prev.map((av) => (av.id === id ? { ...av, status: mode } : av))
    );

    const avatar = avatars.find((a) => a.id === id);
    if (!avatar) return;

    if (mode === 'KINETIC_PUNCH') {
      audioEngine.playKineticPunchAcoustic();
      onLogEvent?.(
        `[KINETIC PUNCH TRIGGERED] ${avatar.name} executed relativistic strike! Residue: ${avatar.morphingResidue.title}`,
        'KINETIC',
        id
      );
    } else if (mode === 'OVERDRIVE') {
      audioEngine.playAvatarVocal(id);
      onLogEvent?.(
        `[OVERDRIVE ENGAGED] ${avatar.name} thermal output at 100% capacity! Coherence: ${avatar.telemetry.quantumCoherencePct}%`,
        'OVERDRIVE',
        id
      );
    } else {
      audioEngine.playInterfacePing(750);
      onLogEvent?.(
        `[STATE SHIFT] ${avatar.name} transitioned to mode: ${mode}`,
        'SYNC',
        id
      );
    }
  };

  // Trigger Google Veo 2.0 Video Generation Pipeline
  const handleGenerateVideoIntro = (avatar: AvatarData) => {
    const id = avatar.id;
    if (isGeneratingVideo[id]) return;

    setIsGeneratingVideo((prev) => ({ ...prev, [id]: true }));
    setGenerationProgress((prev) => ({ ...prev, [id]: 10 }));
    setActiveVideoId(null);

    onLogEvent?.(
      `[VEO 2.0 PIPELINE] POST /api/avatars/${id}/intro-video initiated for "${avatar.name}". Model: Google Veo 2.0-Pro`,
      'SYNC',
      id
    );

    // Simulate real-time asynchronous generation steps
    const stepInterval = setInterval(() => {
      setGenerationProgress((prev) => {
        const curr = prev[id] || 10;
        if (curr >= 95) {
          clearInterval(stepInterval);
          setIsGeneratingVideo((p) => ({ ...p, [id]: false }));
          setActiveVideoId(id);
          onLogEvent?.(
            `[VEO 2.0 SUCCESS] 10-second 4K intro video rendered and cached for ${avatar.name}! Ready for embedded playback.`,
            'INFO',
            id
          );
          return { ...prev, [id]: 100 };
        }
        return { ...prev, [id]: curr + 22 };
      });
    }, 450);
  };

  // Triad Synergy Harmonic Activation
  const handleTriadSynergy = (triadNumber: 1 | 2 | 3, triadName: string) => {
    audioEngine.playTriadSynergy(triadNumber);
    const triadInfo = TRIADS_METADATA.find((t) => t.number === triadNumber);
    if (!triadInfo) return;

    setAvatars((prev) =>
      prev.map((av) =>
        triadInfo.avatarIds.includes(av.id) ? { ...av, status: 'OVERDRIVE' } : av
      )
    );

    onLogEvent?.(
      `[TRIAD SYNERGY ACTIVATED] ${triadName} harmonic resonance locked! Buff: ${triadInfo.synergyBuff}`,
      'OVERDRIVE'
    );
  };

  // Global DRAGON9NE All-9 Overdrive
  const handleGlobalDragon9neOverdrive = () => {
    audioEngine.playDragon9neAllCoreSynthesis();
    setAvatars((prev) => prev.map((av) => ({ ...av, status: 'OVERDRIVE' })));
    onLogEvent?.(
      `[DRAGON9NE ALL-CORE SYNTHESIS] ALL 9 AVATARS UNIFIED ACROSS 54-MINUTE QUANTUM MATRIX!`,
      'OVERDRIVE'
    );
  };

  // Filter avatars based on selected triad tab and header filter
  const displayedAvatars = avatars.filter((av) => {
    if (activeTriadTab !== 'ALL' && av.triadId !== activeTriadTab) {
      return false;
    }
    if (filterMode === 'CALM' && av.status !== 'CALM') return false;
    if (filterMode === 'KINETIC_PUNCH' && av.status !== 'KINETIC_PUNCH') return false;
    if (filterMode === 'OVERDRIVE' && av.status !== 'OVERDRIVE') return false;
    return true;
  });

  return (
    <div id="avatar-registry-matrix-hub" className="w-full space-y-6">
      {/* Triad Navigation & Global Command Bar */}
      <div className="holo-glass-panel rounded-2xl p-4 sm:p-5 border border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        {/* Triad Selector Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            id="tab-all-d9-nodes"
            onClick={() => {
              setActiveTriadTab('ALL');
              audioEngine.playInterfacePing(600);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTriadTab === 'ALL'
                ? 'bg-gradient-to-r from-pink-600 to-cyan-600 text-white shadow-[0_0_15px_rgba(255,0,127,0.4)] border border-pink-400'
                : 'bg-slate-900/80 text-slate-400 hover:text-cyan-300 border border-slate-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>ALL 9 NODES (D9 MATRIX)</span>
          </button>

          {TRIADS_METADATA.map((triad) => (
            <button
              key={triad.id}
              id={`tab-${triad.id}`}
              onClick={() => {
                setActiveTriadTab(triad.id);
                audioEngine.playInterfacePing(750 + triad.number * 100);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTriadTab === triad.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400 shadow-[0_0_12px_rgba(0,243,255,0.3)]'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <span className="w-2 h-2 rounded-full" style={{ background: triad.accentColor }} />
              <span>{triad.name}</span>
            </button>
          ))}
        </div>

        {/* Global Overdrive Trigger */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <button
            id="btn-global-d9-overdrive"
            onClick={handleGlobalDragon9neOverdrive}
            className="w-full md:w-auto px-4 py-2 rounded-xl bg-gradient-to-r from-pink-600 via-yellow-500 to-cyan-500 hover:from-pink-500 hover:to-cyan-400 text-white font-mono text-xs font-bold shadow-[0_0_20px_rgba(255,0,127,0.5)] border border-pink-400 flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95"
          >
            <Flame className="w-4 h-4 text-yellow-300" />
            <span>DRAGON9NE OVERDRIVE (9 CORES)</span>
          </button>
        </div>
      </div>

      {/* Triad Synopsis Banner (when specific triad selected) */}
      {activeTriadTab !== 'ALL' && (() => {
        const triad = TRIADS_METADATA.find((t) => t.id === activeTriadTab);
        if (!triad) return null;
        return (
          <div className="holo-glass-panel rounded-2xl p-4 border border-cyan-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-cyan-400 font-bold">{triad.name}</span>
                <span className="text-slate-600">::</span>
                <span className="text-pink-300">{triad.theme}</span>
              </div>
              <p className="text-slate-400 text-[11px]">{triad.description}</p>
            </div>
            <button
              onClick={() => handleTriadSynergy(triad.number, triad.name)}
              className="px-3 py-1.5 rounded-lg bg-pink-500/20 hover:bg-pink-500/30 text-pink-300 border border-pink-500/40 text-[11px] font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-3.5 h-3.5 text-yellow-300" />
              <span>ACTIVATE TRIAD {triad.number} SYNERGY</span>
            </button>
          </div>
        );
      })()}

      {/* 9-Avatar Card Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedAvatars.map((avatar) => {
          const isGenerating = isGeneratingVideo[avatar.id];
          const progress = generationProgress[avatar.id] || 0;
          const isSelected = selectedAvatarId === avatar.id;

          return (
            <motion.div
              key={avatar.id}
              id={`avatar-card-${avatar.id}`}
              layout
              onMouseEnter={() => setHoveredAvatarId(avatar.id)}
              onMouseLeave={() => setHoveredAvatarId(null)}
              className={`holo-glass-panel rounded-2xl p-5 border transition-all flex flex-col justify-between space-y-4 relative overflow-hidden ${
                isSelected
                  ? 'border-cyan-400/80 shadow-[0_0_25px_rgba(0,243,255,0.25)]'
                  : 'border-cyan-500/20 hover:border-cyan-400/50'
              }`}
            >
              {/* Top Meta Header */}
              <div className="flex items-start justify-between gap-2 border-b border-cyan-500/20 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-slate-900 border border-cyan-500/30 text-cyan-300">
                      SLOT 0{avatar.matrixSlot} / TRIAD {avatar.triadNumber}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{avatar.codename}</span>
                  </div>
                  <h3 className="text-xl font-bold font-display text-white tracking-wide mt-1">
                    {avatar.name}
                  </h3>
                  <p className="text-xs text-pink-300/90 font-mono">{avatar.formTitle}</p>
                </div>

                {/* Status Indicator Badge */}
                <div
                  className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border flex items-center gap-1.5 ${
                    avatar.status === 'KINETIC_PUNCH'
                      ? 'bg-pink-950/90 border-pink-500 text-pink-300 animate-pulse'
                      : avatar.status === 'OVERDRIVE'
                      ? 'bg-yellow-950/90 border-yellow-500 text-yellow-300 animate-pulse'
                      : avatar.status === 'SYNCING'
                      ? 'bg-cyan-950/90 border-cyan-400 text-cyan-300'
                      : 'bg-slate-900 border-slate-700 text-slate-300'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      avatar.status === 'KINETIC_PUNCH'
                        ? 'bg-pink-400'
                        : avatar.status === 'OVERDRIVE'
                        ? 'bg-yellow-400'
                        : 'bg-cyan-400'
                    }`}
                  />
                  <span>{avatar.status}</span>
                </div>
              </div>

              {/* Holographic Avatar Visualizer Display */}
              <AvatarVisualizer
                avatarId={avatar.id}
                mode={avatar.status}
                isHovered={hoveredAvatarId === avatar.id}
                accentColor={avatar.accentColor}
                secondaryColor={avatar.secondaryColor}
              />

              {/* Tactical Quote & Aesthetic Summary */}
              <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs font-mono">
                <p className="text-slate-300 italic text-[11px] leading-snug">{avatar.tacticalQuote}</p>
              </div>

              {/* Harmonic Vocal Profile Trigger & Details */}
              <div className="space-y-2 p-3 rounded-xl bg-slate-950/80 border border-cyan-500/20 text-xs font-mono">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">HARMONIC PROFILE:</span>
                  <span className="text-pink-400 font-bold">{avatar.vocalProfile.frequencyRange}</span>
                </div>

                <button
                  id={`btn-vocal-${avatar.id}`}
                  onClick={() => handleTriggerVocal(avatar)}
                  className="w-full py-2 px-3 rounded-lg bg-cyan-950/70 hover:bg-cyan-900/80 border border-cyan-500/40 text-cyan-300 flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 text-xs font-bold"
                >
                  <Volume2 className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                  <span>PLAY VOCAL / HARMONIC RESONANCE</span>
                </button>
              </div>

              {/* Operational Mode State Selectors */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                  OPERATIONAL STATE OVERRIDE:
                </label>
                <div className="grid grid-cols-4 gap-1.5 text-[10px] font-mono">
                  {(['CALM', 'SYNCING', 'KINETIC_PUNCH', 'OVERDRIVE'] as OperationalMode[]).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => handleModeChange(avatar.id, mode)}
                      className={`py-1.5 px-1 rounded border text-center transition-all cursor-pointer font-bold ${
                        avatar.status === mode
                          ? 'bg-gradient-to-r from-cyan-600 to-pink-600 text-white border-pink-400 shadow-[0_0_8px_#ff007f]'
                          : 'bg-slate-900/90 text-slate-400 hover:text-slate-200 border-slate-800'
                      }`}
                    >
                      {mode === 'KINETIC_PUNCH' ? 'KINETIC' : mode}
                    </button>
                  ))}
                </div>
              </div>

              {/* Real-time Telemetry Metrics */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-[11px] font-mono">
                <div className="bg-slate-950/60 p-2 rounded border border-slate-800/80">
                  <span className="text-slate-400 block text-[10px]">SYNC COHERENCE</span>
                  <span className="text-cyan-300 font-bold">{avatar.telemetry.syncRate}%</span>
                </div>
                <div className="bg-slate-950/60 p-2 rounded border border-slate-800/80">
                  <span className="text-slate-400 block text-[10px]">POWER OUTPUT</span>
                  <span className="text-pink-300 font-bold">{avatar.telemetry.powerOutputGW} GW</span>
                </div>
              </div>

              {/* Google Veo 2.0 Cinematic Intro Video Generation Pipeline */}
              <div className="pt-2 border-t border-cyan-500/20 space-y-2">
                {isGenerating ? (
                  <div className="p-3 rounded-xl bg-slate-950 border border-yellow-500/40 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-yellow-300 flex items-center gap-1.5">
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Rendering 4K Cinematic Intro...</span>
                      </span>
                      <span className="text-yellow-400 font-bold">{progress}%</span>
                    </div>
                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-yellow-400 to-pink-500 transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  <button
                    id={`btn-veo-video-${avatar.id}`}
                    onClick={() => handleGenerateVideoIntro(avatar)}
                    className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-pink-500/40 hover:border-pink-400 text-pink-300 hover:text-white flex items-center justify-center gap-2 cursor-pointer transition-all text-xs font-mono font-bold"
                  >
                    <Video className="w-3.5 h-3.5 text-pink-400" />
                    <span>LAUNCH VEO 2.0 CINEMATIC INTRO</span>
                  </button>
                )}

                {/* Embedded Video Player when active */}
                {activeVideoId === avatar.id && (
                  <div className="mt-3">
                    <CinematicIntroPlayer
                      avatar={avatar}
                      onClose={() => setActiveVideoId(null)}
                    />
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
