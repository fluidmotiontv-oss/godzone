import React, { useState, useEffect } from 'react';
import {
  Activity,
  Radio,
  Monitor,
  Laptop,
  Smartphone,
  Volume2,
  VolumeX,
  Flame,
  Zap,
  ShieldCheck,
  Cpu,
  Layers
} from 'lucide-react';
import { SyncNode } from '../types';
import { audioEngine } from '../utils/audioSynthesizer';

interface HeaderHUDProps {
  onLogEvent: (message: string, level: 'INFO' | 'SYNC' | 'KINETIC' | 'WARN' | 'OVERDRIVE' | 'AUDIO') => void;
  selectedFilter: string;
  onSelectFilter: (filter: string) => void;
}

export const HeaderHUD: React.FC<HeaderHUDProps> = ({
  onLogEvent,
  selectedFilter,
  onSelectFilter,
}) => {
  const [activeNode, setActiveNode] = useState<SyncNode>('Desktop');
  const [latency, setLatency] = useState<number>(3.8);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [fps, setFps] = useState<number>(60);

  useEffect(() => {
    const timer = setInterval(() => {
      // Starship rendering target (<8ms)
      const newLatency = Number((2.8 + Math.random() * 2.4).toFixed(1));
      setLatency(newLatency);
      setFps(Math.floor(59 + Math.random() * 2));
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  const handleNodeToggle = (node: SyncNode) => {
    setActiveNode(node);
    audioEngine.playInterfacePing(750);
    onLogEvent(`[NODE SYNC] Ecosystem node switched to "${node}". Low-latency WebSocket active.`, 'SYNC');
  };

  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    audioEngine.setMuted(nextMute);
    if (!nextMute) {
      audioEngine.playInterfacePing(900);
    }
  };

  return (
    <header
      id="nightfish-dragon9-header-hud"
      className="w-full holo-glass-panel rounded-2xl p-4 sm:p-5 border border-cyan-500/30 relative overflow-hidden"
    >
      {/* Decorative Cyber Top Edge */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-pink-500 via-yellow-400 to-cyan-400" />

      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        {/* Brand & Ecosystem Title */}
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-pink-600 via-yellow-500 to-cyan-500 p-0.5 shadow-[0_0_20px_rgba(255,0,127,0.4)] flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-pink-400 text-lg">
              D9NE
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black font-display tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 via-pink-400 to-yellow-300">
                DRAGON9NE
              </h1>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-pink-500/20 text-pink-300 border border-pink-500/40">
                3×3 TRIAD MATRIX
              </span>
            </div>
            <p className="text-xs font-mono text-slate-400 tracking-wide mt-0.5">
              54-Minute Quantum Horizon Combined :: 9-Avatar Unified Ecosystem
            </p>
          </div>
        </div>

        {/* Live Horizon Engine Latency & Telemetry */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
          {/* Engine Status */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950/80 border border-emerald-500/40 text-emerald-300 shadow-sm">
            <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span className="font-bold">HORIZON ENGINE: ONLINE</span>
          </div>

          {/* Starship Latency Counter */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950/80 border border-cyan-500/40 text-cyan-300">
            <Radio className="w-4 h-4 text-cyan-400" />
            <span>LATENCY: </span>
            <span className="font-bold text-pink-400">{latency} ms</span>
            <span className="text-[10px] text-slate-500">(Target &lt;8ms)</span>
          </div>

          {/* Node Sync Toggle: Desktop / Laptop / Phone */}
          <div className="flex items-center bg-slate-950/90 rounded-lg p-1 border border-cyan-500/30">
            <button
              id="node-toggle-desktop"
              onClick={() => handleNodeToggle('Desktop')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs cursor-pointer transition-all ${
                activeNode === 'Desktop'
                  ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-400/50 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop</span>
            </button>
            <button
              id="node-toggle-laptop"
              onClick={() => handleNodeToggle('Laptop')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs cursor-pointer transition-all ${
                activeNode === 'Laptop'
                  ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-400/50 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Laptop className="w-3.5 h-3.5" />
              <span>Laptop</span>
            </button>
            <button
              id="node-toggle-phone"
              onClick={() => handleNodeToggle('Phone')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs cursor-pointer transition-all ${
                activeNode === 'Phone'
                  ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-400/50 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Phone</span>
            </button>
          </div>

          {/* Audio Harmonics Mute Toggle */}
          <button
            id="btn-toggle-audio-mute"
            onClick={toggleMute}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${
              isMuted
                ? 'bg-red-950/50 border-red-500/40 text-red-400'
                : 'bg-slate-950/80 border-cyan-500/30 text-cyan-300 hover:border-cyan-400'
            }`}
            title={isMuted ? 'Harmonic Audio Muted' : 'Harmonic Audio Active'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Operational State Filter Tabs Bar */}
      <div className="mt-4 pt-3 border-t border-cyan-500/20 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="text-slate-400 text-[11px] uppercase tracking-wider">State Filter:</span>
          {[
            { id: 'ALL', label: 'All States' },
            { id: 'CALM', label: 'CALM' },
            { id: 'KINETIC_PUNCH', label: 'KINETIC' },
            { id: 'OVERDRIVE', label: 'OVERDRIVE' },
          ].map((tab) => (
            <button
              key={tab.id}
              id={`filter-tab-${tab.id}`}
              onClick={() => {
                onSelectFilter(tab.id);
                audioEngine.playInterfacePing(600);
              }}
              className={`px-3 py-1 rounded-lg border transition-all cursor-pointer uppercase font-mono ${
                selectedFilter === tab.id
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold shadow-[0_0_10px_rgba(0,243,255,0.2)]'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="text-[11px] text-slate-400 font-mono hidden md:flex items-center gap-3">
          <span className="flex items-center gap-1 text-cyan-300">
            <Cpu className="w-3.5 h-3.5" /> 9 Unified Quantum Cores
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-pink-400 font-semibold">{fps} FPS Horizon Render</span>
        </div>
      </div>
    </header>
  );
};
