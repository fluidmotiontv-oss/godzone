import React, { useState, useEffect } from 'react';
import { HeaderHUD } from './components/HeaderHUD';
import { AvatarRegistry } from './components/AvatarRegistry';
import { TerminalFeed } from './components/TerminalFeed';
import { TerminalLogEntry, AvatarId } from './types';

export default function App() {
  const [filterMode, setFilterMode] = useState<string>('ALL');
  const [logs, setLogs] = useState<TerminalLogEntry[]>([
    {
      id: 'log-1',
      timestamp: '14:52:01.204',
      node: 'spectral_engine.py',
      level: 'INFO',
      message: 'Unified ecosystem boot sequence initiated. Horizon Engine 9.4 online.',
    },
    {
      id: 'log-2',
      timestamp: '14:52:01.380',
      node: 'avatar_registry.ts',
      level: 'SYNC',
      message: 'Discovered 3 core nodes: [Night Fish, Mantis v.1, Dragon9 Core]. State: CALM.',
    },
    {
      id: 'log-3',
      timestamp: '14:52:01.492',
      node: 'audio_harmonics.rs',
      level: 'AUDIO',
      message: 'Calibrated acoustic profiles: 32Hz-60Hz Sub-bass, 8kHz-12kHz Mantis chirps, Dragon9 Chords.',
    },
    {
      id: 'log-4',
      timestamp: '14:52:01.610',
      node: 'starship_render.cpp',
      level: 'INFO',
      message: 'Starship rendering target latency locked at <8ms. Quantum coherence at 99.8%.',
    }
  ]);

  const handleLogEvent = (
    message: string,
    level: 'INFO' | 'SYNC' | 'KINETIC' | 'WARN' | 'OVERDRIVE' | 'AUDIO',
    avatarId?: AvatarId
  ) => {
    const now = new Date();
    const timestamp = `${now.toTimeString().split(' ')[0]}.${String(now.getMilliseconds()).padStart(3, '0')}`;
    const newEntry: TerminalLogEntry = {
      id: `log-${Date.now()}-${Math.random()}`,
      timestamp,
      node: avatarId ? `avatar_${avatarId}` : 'spectral_engine.py',
      level,
      message,
      avatarId,
    };
    setLogs((prev) => [...prev.slice(-49), newEntry]);
  };

  const handleClearLogs = () => {
    setLogs([]);
  };

  return (
    <div id="night-fish-dragon9-app" className="min-h-screen bg-[#030712] text-slate-100 holo-grid-bg relative flex flex-col justify-between selection:bg-pink-500 selection:text-white">
      {/* Background Ambient Glow Accents */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Main Container */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6 flex-1">
        {/* Header HUD */}
        <HeaderHUD
          onLogEvent={handleLogEvent}
          selectedFilter={filterMode}
          onSelectFilter={setFilterMode}
        />

        {/* Central Avatar Registry & Matrix */}
        <AvatarRegistry
          onLogEvent={handleLogEvent}
          filterMode={filterMode}
        />

        {/* Terminal Telemetry Feed (Warp / Kitty style) */}
        <TerminalFeed
          logs={logs}
          onClearLogs={handleClearLogs}
        />
      </main>

      {/* Footer System Status */}
      <footer className="w-full border-t border-cyan-500/20 bg-slate-950/80 backdrop-blur py-3 px-6 text-center text-xs font-mono text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-cyan-300 font-semibold">NIGHT FISH DRAGON9</span>
          <span className="text-slate-600">|</span>
          <span>Holographic Unified System Matrix</span>
        </div>
        <div className="text-slate-400">
          Aesthetic Engine: <span className="text-pink-400 font-bold">night-fish-holo.css</span> | Google Veo 2.0 Ready
        </div>
      </footer>
    </div>
  );
}
