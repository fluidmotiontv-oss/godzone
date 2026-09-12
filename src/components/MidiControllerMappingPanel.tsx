import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sliders,
  Radio,
  Cpu,
  Zap,
  Flame,
  Volume2,
  Disc,
  Layers,
  Activity,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  RefreshCw,
  Sparkles,
  Music,
  Edit2,
  Check,
  X,
  Play,
  Pause,
  Key,
  HelpCircle,
  Power
} from 'lucide-react';
import {
  MidiDevice,
  MidiMapping,
  MidiActivityLog,
  MidiParameterTarget,
  MidiTargetCategory,
  AvatarId,
} from '../types';
import { midiEngine } from '../utils/midiEngine';
import { audioEngine } from '../utils/audioSynthesizer';

interface MidiControllerMappingPanelProps {
  onLogEvent?: (
    message: string,
    level: 'INFO' | 'SYNC' | 'KINETIC' | 'WARN' | 'OVERDRIVE' | 'AUDIO',
    avatarId?: AvatarId
  ) => void;
  onMidiActionTriggered?: (target: MidiParameterTarget, value: number) => void;
}

export const MidiControllerMappingPanel: React.FC<MidiControllerMappingPanelProps> = ({
  onLogEvent,
  onMidiActionTriggered,
}) => {
  const [devices, setDevices] = useState<MidiDevice[]>([]);
  const [isSupported, setIsSupported] = useState<boolean>(true);
  const [mappings, setMappings] = useState<MidiMapping[]>(() => midiEngine.getMappings());
  const [activeCategory, setActiveCategory] = useState<MidiTargetCategory | 'ALL'>('ALL');
  const [learningTarget, setLearningTarget] = useState<MidiParameterTarget | null>(null);
  const [activityLogs, setActivityLogs] = useState<MidiActivityLog[]>([]);
  const [lastTriggeredTarget, setLastTriggeredTarget] = useState<{
    target: MidiParameterTarget;
    timestamp: number;
  } | null>(null);

  // Virtual Controller Knobs State
  const [virtualBpm, setVirtualBpm] = useState<number>(94);
  const [virtualSwing, setVirtualSwing] = useState<number>(42);
  const [virtualFilter, setVirtualFilter] = useState<number>(2800);
  const [activeVirtualPads, setActiveVirtualPads] = useState<Set<number>>(new Set());

  // Editing modal state
  const [editingMapping, setEditingMapping] = useState<MidiMapping | null>(null);

  // Initialize Web MIDI on Mount
  useEffect(() => {
    const init = async () => {
      const result = await midiEngine.initMidiAccess();
      setIsSupported(result.supported);
      setDevices(result.devices);
      if (result.devices.length > 0) {
        onLogEvent?.(
          `[MIDI ENGINE CONNECTED] Detected ${result.devices.length} hardware MIDI device(s): ${result.devices.map((d) => d.name).join(', ')}`,
          'SYNC'
        );
      } else {
        onLogEvent?.(
          '[MIDI ENGINE READY] Web MIDI listening. Virtual hardware controller simulator active.',
          'INFO'
        );
      }
    };
    init();

    // Listeners for devices and activity
    const unsubDevices = midiEngine.addDeviceListener((devs) => setDevices(devs));
    const unsubActivity = midiEngine.addActivityListener((log) => {
      setActivityLogs((prev) => [log, ...prev.slice(0, 19)]);
    });

    const unsubAction = midiEngine.addActionListener((target, value, normalized, mapping) => {
      setLastTriggeredTarget({ target, timestamp: Date.now() });
      onMidiActionTriggered?.(target, value);

      // Flash feedback
      if (mapping.targetCategory === 'AVATAR_SOLOS' && mapping.avatarId) {
        onLogEvent?.(
          `[MIDI HIT] Triggered ${mapping.targetLabel} via Note #${mapping.controlNumber}`,
          'AUDIO',
          mapping.avatarId
        );
      }
    });

    return () => {
      unsubDevices();
      unsubActivity();
      unsubAction();
    };
  }, [onLogEvent, onMidiActionTriggered]);

  // Rescan MIDI Devices
  const handleRescan = async () => {
    const result = await midiEngine.initMidiAccess();
    setIsSupported(result.supported);
    setDevices(result.devices);
    audioEngine.playInterfacePing(900);
    onLogEvent?.(
      `[MIDI RESCAN] Scanned hardware ports. Found ${result.devices.length} controller(s).`,
      'SYNC'
    );
  };

  // MIDI Learn Handler
  const toggleMidiLearn = (target: MidiParameterTarget) => {
    if (learningTarget === target) {
      midiEngine.cancelLearn();
      setLearningTarget(null);
      onLogEvent?.(`[MIDI LEARN CANCELLED] Stopped learning for ${target}.`, 'WARN');
    } else {
      setLearningTarget(target);
      midiEngine.startLearn(target, (updated) => {
        setMappings(midiEngine.getMappings());
        setLearningTarget(null);
        audioEngine.playTriadSynergy(1);
        onLogEvent?.(
          `🎯 [MIDI BOUND] Successfully mapped ${updated.targetLabel} to ${updated.messageType === 'note-on' ? 'Note' : 'CC'} #${updated.controlNumber}!`,
          'OVERDRIVE'
        );
      });
      onLogEvent?.(
        `🎯 [MIDI LEARN ACTIVE] Move a hardware knob or strike a pad to bind "${target}"...`,
        'KINETIC'
      );
    }
  };

  // Preset Loaders
  const handleLoadPreset = (
    preset: 'DRAGON9NE_3X3' | 'AKAI_MPK_MINI' | 'NOVATION_LAUNCHPAD' | 'KORG_NANOKONTROL'
  ) => {
    midiEngine.loadHardwarePreset(preset);
    setMappings(midiEngine.getMappings());
    audioEngine.playTriadSynergy(2);
    onLogEvent?.(`[MIDI PRESET LOADED] Loaded hardware mapping preset for "${preset}".`, 'SYNC');
  };

  // Virtual Hardware Controller Triggers
  const triggerVirtualPad = (controlNumber: number, padIndex: number) => {
    setActiveVirtualPads((prev) => new Set([...prev, padIndex]));
    midiEngine.triggerVirtualMidi(1, 'note-on', controlNumber, 127);
    setTimeout(() => {
      setActiveVirtualPads((prev) => {
        const next = new Set(prev);
        next.delete(padIndex);
        return next;
      });
    }, 180);
  };

  const handleVirtualBpmChange = (newVal: number) => {
    setVirtualBpm(newVal);
    const ccVal = Math.round(((newVal - 60) / (160 - 60)) * 127);
    midiEngine.triggerVirtualMidi(1, 'control-change', 1, ccVal);
  };

  const handleVirtualSwingChange = (newVal: number) => {
    setVirtualSwing(newVal);
    const ccVal = Math.round((newVal / 80) * 127);
    midiEngine.triggerVirtualMidi(1, 'control-change', 2, ccVal);
  };

  const handleVirtualFilterChange = (newVal: number) => {
    setVirtualFilter(newVal);
    const ccVal = Math.round(((newVal - 400) / (18000 - 400)) * 127);
    midiEngine.triggerVirtualMidi(1, 'control-change', 3, ccVal);
  };

  const filteredMappings = mappings.filter(
    (m) => activeCategory === 'ALL' || m.targetCategory === activeCategory
  );

  return (
    <div
      id="midi-controller-mapping-interface"
      className="w-full holo-glass-panel rounded-3xl p-5 sm:p-7 border border-cyan-500/40 relative overflow-hidden space-y-6 shadow-[0_0_50px_rgba(0,243,255,0.22)]"
    >
      {/* Top Cybernetic Gradient Border */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-400 via-pink-500 via-yellow-400 to-cyan-400 animate-pulse" />

      {/* Header & Status Section */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-cyan-500/20 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-black bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 animate-pulse">
              HARDWARE MIDI MAPPING HUB
            </span>
            <span className="text-xs font-mono text-pink-400 font-bold">
              REAL-TIME 9 D'S BEAT MATRIX CONTROL
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-display text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-300 via-pink-300 to-yellow-300 mt-1">
            MIDI CONTROLLER INTEGRATION MATRIX
          </h2>
          <p className="text-xs font-mono text-slate-400">
            Plug & Play Hardware Pads, Faders, Rotary Encoders & Keyboards with Zero-Latency Web MIDI API
          </p>
        </div>

        {/* Connected Hardware Devices Badge & Rescan */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="px-3.5 py-2 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-2 text-xs font-mono">
            <div
              className={`w-2.5 h-2.5 rounded-full ${
                devices.length > 0
                  ? 'bg-emerald-400 shadow-[0_0_10px_#10b981] animate-ping'
                  : 'bg-yellow-400 shadow-[0_0_8px_#eab308]'
              }`}
            />
            <span className="text-slate-200 font-bold">
              {devices.length > 0
                ? `${devices.length} HARDWARE DEVICE(S) DETECTED`
                : 'VIRTUAL CONTROLLER ACTIVE'}
            </span>
          </div>

          <button
            id="btn-rescan-midi-devices"
            onClick={handleRescan}
            className="px-4 py-2 rounded-2xl bg-cyan-950/80 hover:bg-cyan-900 text-cyan-300 hover:text-white border border-cyan-500/40 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 shadow-md"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>RESCAN PORTS</span>
          </button>
        </div>
      </div>

      {/* Connected Devices Details List */}
      {devices.length > 0 && (
        <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-emerald-500/30 flex flex-wrap items-center gap-3 text-xs font-mono">
          <span className="text-emerald-400 font-bold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            <span>ACTIVE HARDWARE CONTROLLERS:</span>
          </span>
          {devices.map((dev) => (
            <div
              key={dev.id}
              className="px-3 py-1 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 flex items-center gap-2"
            >
              <Cpu className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-bold">{dev.name}</span>
              <span className="text-[10px] text-emerald-400/80">({dev.manufacturer})</span>
            </div>
          ))}
        </div>
      )}

      {/* HARDWARE PRESETS BAR */}
      <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-pink-400" />
          <span className="text-slate-300 font-bold uppercase">QUICK HARDWARE PRESETS:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleLoadPreset('DRAGON9NE_3X3')}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-cyan-500/30 hover:border-cyan-400 transition-all cursor-pointer font-bold active:scale-95"
          >
            DRAGON9NE 3x3 (GM 36-44)
          </button>
          <button
            onClick={() => handleLoadPreset('AKAI_MPK_MINI')}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-pink-300 border border-pink-500/30 hover:border-pink-400 transition-all cursor-pointer font-bold active:scale-95"
          >
            AKAI MPK MINI / APC
          </button>
          <button
            onClick={() => handleLoadPreset('NOVATION_LAUNCHPAD')}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-yellow-300 border border-yellow-500/30 hover:border-yellow-400 transition-all cursor-pointer font-bold active:scale-95"
          >
            NOVATION LAUNCHPAD
          </button>
          <button
            onClick={() => handleLoadPreset('KORG_NANOKONTROL')}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-purple-300 border border-purple-500/30 hover:border-purple-400 transition-all cursor-pointer font-bold active:scale-95"
          >
            KORG nanoKONTROL
          </button>
          <button
            onClick={() => {
              midiEngine.resetToDefaultMappings();
              setMappings(midiEngine.getMappings());
              audioEngine.playInterfacePing(440);
              onLogEvent?.('[MIDI RESET] Restored default factory mapping configuration.', 'WARN');
            }}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-rose-400 border border-rose-500/30 transition-all cursor-pointer font-bold active:scale-95"
          >
            RESET
          </button>
        </div>
      </div>

      {/* VIRTUAL HARDWARE MIDI CONTROLLER SIMULATOR (Pads & Encoders) */}
      <div className="p-5 rounded-3xl bg-slate-950 border border-cyan-500/30 space-y-4 shadow-[inset_0_0_40px_rgba(0,243,255,0.06)]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
            <h3 className="text-sm font-black font-mono text-white tracking-wider uppercase">
              VIRTUAL HARDWARE MIDI CONTROLLER RIG
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
              CLICK OR HIT HARDWARE TO TRIGGER
            </span>
          </div>

          <span className="text-xs font-mono text-slate-400">
            Real-Time Output Stream
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 3x3 Interactive Velocity Drum Pads (9 Avatar Musician Riffs) */}
          <div className="lg:col-span-6 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-slate-300 font-bold">
              <span>9-AVATAR VELOCITY DRUM PADS (3x3):</span>
              <span className="text-pink-400">NOTES 36 - 44</span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {[
                { name: 'Night Fish', sub: '808 Sub-Bass', note: 36, color: '#00f3ff', avatar: 'night-fish' },
                { name: 'Leviathan Hydra', sub: 'Dub Keys', note: 37, color: '#0066ff', avatar: 'leviathan-hydra' },
                { name: 'Nautilus-X', sub: 'Rimshot Clave', note: 38, color: '#00ffff', avatar: 'nautilus-x' },
                { name: 'Mantis v.1', sub: 'Turntable Scratch', note: 39, color: '#10b981', avatar: 'mantis-v1' },
                { name: 'Viper-9', sub: '303 Acid Keytar', note: 40, color: '#84cc16', avatar: 'viper-9' },
                { name: 'Scarab Aegis', sub: 'Trip-Crop Snare', note: 41, color: '#eab308', avatar: 'scarab-aegis' },
                { name: 'Dragon9 Core', sub: 'MPC Sampler', note: 42, color: '#ff007f', avatar: 'dragon9-core' },
                { name: 'Solar Wyrm', sub: 'Corona Horns', note: 43, color: '#f97316', avatar: 'solar-wyrm' },
                { name: 'Zero Matrix', sub: 'Singularity DJ', note: 44, color: '#9333ea', avatar: 'zero-matrix' },
              ].map((pad, idx) => {
                const isPadActive = activeVirtualPads.has(idx);
                return (
                  <button
                    key={pad.note}
                    onClick={() => triggerVirtualPad(pad.note, idx)}
                    className={`h-20 rounded-2xl p-2 flex flex-col justify-between text-left transition-all cursor-pointer border relative overflow-hidden active:scale-95 ${
                      isPadActive
                        ? 'bg-white text-slate-950 border-white shadow-[0_0_25px_#ffffff] scale-102'
                        : 'bg-slate-900/90 text-white border-slate-800 hover:border-cyan-500/50 hover:bg-slate-850'
                    }`}
                    style={{
                      boxShadow: isPadActive ? `0 0 25px ${pad.color}` : undefined,
                    }}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-[10px] font-mono font-bold opacity-70">
                        PAD {idx + 1}
                      </span>
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: pad.color }}
                      />
                    </div>
                    <div>
                      <div className="text-xs font-black font-display truncate leading-tight">
                        {pad.name}
                      </div>
                      <div className="text-[9px] font-mono opacity-80 truncate">
                        {pad.sub} • N#{pad.note}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Rotary Encoders & Master DJ One-Shots */}
          <div className="lg:col-span-6 space-y-4 flex flex-col justify-between">
            {/* Rotary Encoders / Knobs (CC 1, 2, 3) */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="text-xs font-mono font-bold text-slate-300 flex items-center justify-between">
                <span>ROTARY HARDWARE ENCODERS:</span>
                <span className="text-cyan-400">CC 1, CC 2, CC 3</span>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                {/* Knob 1: Tempo BPM */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                  <span className="text-[10px] font-mono text-slate-400 block font-bold">
                    KNOB 1 (CC 1)
                  </span>
                  <div className="text-sm font-black font-mono text-cyan-300">
                    {virtualBpm} BPM
                  </div>
                  <input
                    type="range"
                    min="60"
                    max="160"
                    value={virtualBpm}
                    onChange={(e) => handleVirtualBpmChange(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-900 rounded-lg"
                  />
                  <span className="text-[9px] font-mono text-slate-400 block">Tempo Control</span>
                </div>

                {/* Knob 2: Swing % */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                  <span className="text-[10px] font-mono text-slate-400 block font-bold">
                    KNOB 2 (CC 2)
                  </span>
                  <div className="text-sm font-black font-mono text-pink-300">
                    {virtualSwing}%
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="80"
                    value={virtualSwing}
                    onChange={(e) => handleVirtualSwingChange(Number(e.target.value))}
                    className="w-full accent-pink-400 cursor-pointer h-1.5 bg-slate-900 rounded-lg"
                  />
                  <span className="text-[9px] font-mono text-slate-400 block">Skunky Swing</span>
                </div>

                {/* Knob 3: Filter Cutoff */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                  <span className="text-[10px] font-mono text-slate-400 block font-bold">
                    KNOB 3 (CC 3)
                  </span>
                  <div className="text-sm font-black font-mono text-yellow-300 truncate">
                    {virtualFilter} Hz
                  </div>
                  <input
                    type="range"
                    min="400"
                    max="18000"
                    step="100"
                    value={virtualFilter}
                    onChange={(e) => handleVirtualFilterChange(Number(e.target.value))}
                    className="w-full accent-yellow-400 cursor-pointer h-1.5 bg-slate-900 rounded-lg"
                  />
                  <span className="text-[9px] font-mono text-slate-400 block">Analog Cutoff</span>
                </div>
              </div>
            </div>

            {/* Hardware Transport & FX Buttons */}
            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="text-xs font-mono font-bold text-slate-300 flex items-center justify-between">
                <span>TRANSPORT & FX BUTTONS:</span>
                <span className="text-yellow-400">NOTES 48-56</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                <button
                  onClick={() => midiEngine.triggerVirtualMidi(1, 'note-on', 48, 127)}
                  className="p-2 rounded-xl bg-slate-950 hover:bg-pink-950 border border-pink-500/40 text-pink-300 font-bold flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>PLAY (N#48)</span>
                </button>

                <button
                  onClick={() => midiEngine.triggerVirtualMidi(1, 'note-on', 49, 127)}
                  className="p-2 rounded-xl bg-slate-950 hover:bg-rose-950 border border-rose-500/40 text-rose-300 font-bold flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>SEXY (N#49)</span>
                </button>

                <button
                  onClick={() => midiEngine.triggerVirtualMidi(1, 'note-on', 52, 127)}
                  className="p-2 rounded-xl bg-slate-950 hover:bg-purple-950 border border-purple-500/40 text-purple-300 font-bold flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <Disc className="w-3.5 h-3.5" />
                  <span>TAPE (N#52)</span>
                </button>

                <button
                  onClick={() => midiEngine.triggerVirtualMidi(1, 'note-on', 54, 127)}
                  className="p-2 rounded-xl bg-slate-950 hover:bg-cyan-950 border border-cyan-500/40 text-cyan-300 font-bold flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>808 (N#54)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PARAMETER MAPPING TABLE & MIDI LEARN MATRIX */}
      <div className="space-y-4">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
            {(['ALL', 'TRANSPORT', 'AVATAR_SOLOS', 'DJ_FX'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${
                  activeCategory === cat
                    ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-400/50'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat.replace('_', ' ')}
              </button>
            ))}
          </div>

          <div className="text-xs font-mono text-slate-400 flex items-center gap-2">
            <span>Click</span>
            <span className="px-2 py-0.5 rounded bg-pink-500/20 text-pink-300 border border-pink-500/40 font-bold">
              🎯 LEARN
            </span>
            <span>then strike any physical pad or turn a knob to bind.</span>
          </div>
        </div>

        {/* Mapping Rows */}
        <div className="overflow-x-auto">
          <div className="min-w-[720px] space-y-2">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-2 px-4 py-2 bg-slate-950/80 rounded-xl border border-slate-800 text-xs font-mono text-slate-400 font-bold">
              <div className="col-span-4">TARGET PARAMETER & ROLE</div>
              <div className="col-span-2">MESSAGE TYPE</div>
              <div className="col-span-2">CHANNEL</div>
              <div className="col-span-2">NOTE / CC #</div>
              <div className="col-span-2 text-right">MIDI LEARN / ACTION</div>
            </div>

            {/* Mappings */}
            {filteredMappings.map((m) => {
              const isLearningThis = learningTarget === m.target;
              const isRecentlyTriggered = lastTriggeredTarget?.target === m.target && Date.now() - lastTriggeredTarget.timestamp < 600;

              return (
                <div
                  key={m.id}
                  className={`grid grid-cols-12 gap-2 items-center px-4 py-2.5 rounded-xl border text-xs font-mono transition-all ${
                    isLearningThis
                      ? 'bg-pink-950/80 border-pink-500 text-white shadow-[0_0_20px_rgba(255,0,127,0.5)] animate-pulse'
                      : isRecentlyTriggered
                      ? 'bg-cyan-950/90 border-cyan-400 text-white shadow-[0_0_15px_rgba(0,243,255,0.4)] scale-101'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  {/* Target Parameter */}
                  <div className="col-span-4 flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: m.accentColor || '#00f3ff' }}
                    />
                    <div className="truncate">
                      <div className="font-bold text-white truncate">{m.targetLabel}</div>
                      <div className="text-[10px] text-slate-400 truncate">{m.description}</div>
                    </div>
                  </div>

                  {/* Message Type Badge */}
                  <div className="col-span-2">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        m.messageType === 'note-on'
                          ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                          : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/40'
                      }`}
                    >
                      {m.messageType === 'note-on' ? '🎹 NOTE ON' : '🎛️ CONTROL CHANGE'}
                    </span>
                  </div>

                  {/* MIDI Channel */}
                  <div className="col-span-2 text-slate-300 font-bold">
                    {m.channel === 0 ? 'OMNI (ALL)' : `CH ${m.channel}`}
                  </div>

                  {/* Control / Note Number */}
                  <div className="col-span-2 font-bold text-cyan-300">
                    {m.messageType === 'note-on' ? `Note #${m.controlNumber}` : `CC #${m.controlNumber}`}
                  </div>

                  {/* Action / Learn Button */}
                  <div className="col-span-2 flex items-center justify-end gap-1.5">
                    <button
                      onClick={() => toggleMidiLearn(m.target)}
                      className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center gap-1 active:scale-95 ${
                        isLearningThis
                          ? 'bg-rose-500 text-white shadow-[0_0_12px_#ff007f]'
                          : 'bg-slate-900 hover:bg-pink-600/30 text-pink-300 hover:text-white border border-pink-500/40'
                      }`}
                    >
                      <Zap className="w-3 h-3" />
                      <span>{isLearningThis ? 'LISTENING...' : 'LEARN'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* LIVE MIDI ACTIVITY TERMINAL STREAM */}
      <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-2.5">
        <div className="flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span className="text-slate-300 font-bold uppercase">
              LIVE INCOMING MIDI EVENT STREAM
            </span>
          </div>
          <span className="text-[10px] text-slate-400">Latest 20 Events</span>
        </div>

        <div className="h-28 overflow-y-auto font-mono text-[11px] space-y-1 p-2 rounded-xl bg-slate-900/60 border border-slate-900 text-slate-300 select-all">
          {activityLogs.length === 0 ? (
            <div className="text-slate-400 text-center py-6">
              Awaiting incoming MIDI messages from connected hardware controllers or virtual simulator...
            </div>
          ) : (
            activityLogs.map((log) => (
              <div
                key={log.id}
                className="flex items-center justify-between gap-2 px-2 py-0.5 rounded bg-slate-950/40 hover:bg-slate-950/80"
              >
                <div className="flex items-center gap-2">
                  <span className="text-cyan-400 font-bold">CH:{log.channel}</span>
                  <span className="text-yellow-300">[{log.type}]</span>
                  <span className="text-slate-200">
                    Num: {log.controlNumber} | Val: {log.value}
                  </span>
                </div>
                {log.mappedTarget && (
                  <span className="text-pink-400 font-bold truncate max-w-xs">
                    👉 {log.mappedTarget}
                  </span>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
