import React, { useState, useCallback } from 'react';
import { HeaderHUD } from './components/HeaderHUD';
import { QuantumChronometer } from './components/QuantumChronometer';
import { AvatarRegistry } from './components/AvatarRegistry';
import { Dragon9neBeatMatrix } from './components/Dragon9neBeatMatrix';
import { AvatarSystemLoadD3Grid } from './components/AvatarSystemLoadD3Grid';
import { MidiControllerMappingPanel } from './components/MidiControllerMappingPanel';
import { TerminalFeed } from './components/TerminalFeed';
import { TerminalLogEntry, AvatarId } from './types';
import { audioEngine } from './utils/audioSynthesizer';
import { Music, Grid3X3, Disc, Activity, Sliders } from 'lucide-react';

export default function App() {
  const [filterMode, setFilterMode] = useState<string>('ALL');
  const [activeMainTab, setActiveMainTab] = useState<'BEAT_MATRIX' | 'AVATAR_MATRIX' | 'ALL_IN_ONE'>('BEAT_MATRIX');
  const [logs, setLogs] = useState<TerminalLogEntry[]>([
    {
      id: 'log-1',
      timestamp: '15:42:01.102',
      node: 'spectral_engine.py',
      level: 'INFO',
      message: 'Unified ecosystem boot sequence initiated. Horizon Engine 9.4 online.',
    },
    {
      id: 'log-2',
      timestamp: '15:42:01.240',
      node: 'quantum_chronometer.ts',
      level: 'SYNC',
      message: '54-Minute Quantum Horizon Chronometer locked. Cycles unified across 9 nodes.',
    },
    {
      id: 'log-3',
      timestamp: '15:42:01.390',
      node: 'd3_load_grid.ts',
      level: 'SYNC',
      message: 'D3 real-time 3x3 telemetry load matrix mounted. Waveform sparklines calibrated to chronometer pulse harmonics.',
    },
    {
      id: 'log-4',
      timestamp: '15:42:01.512',
      node: 'dragon9ne_beat_matrix.ts',
      level: 'OVERDRIVE',
      message: 'Automated 9 D\'s a Bar Funk Musician Engine online. Cartoon smart object band calibrated for #1 worldwide hit.',
    }
  ]);

  const handleLogEvent = useCallback((
    message: string,
    level: 'INFO' | 'SYNC' | 'KINETIC' | 'WARN' | 'OVERDRIVE' | 'AUDIO',
    avatarId?: AvatarId
  ) => {
    const now = new Date();
    const timestamp = `${now.toTimeString().split(' ')[0]}.${String(now.getMilliseconds()).padStart(3, '0')}`;
    const newEntry: TerminalLogEntry = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp,
      node: avatarId ? `avatar_${avatarId}` : 'spectral_engine.py',
      level,
      message,
      avatarId,
    };
    queueMicrotask(() => {
      setLogs((prev) => [...prev.slice(-49), newEntry]);
    });
  }, []);

  const handleClearLogs = useCallback(() => {
    setLogs([]);
  }, []);

  const handleDragon9neSynthesis = useCallback(() => {
    audioEngine.playDragon9neAllCoreSynthesis();
    handleLogEvent(
      '[DRAGON9NE HARMONIC RESYNC] Universal 54-minute hour resonance pulse triggered across all 9 matrix cores!',
      'OVERDRIVE'
    );
  }, [handleLogEvent]);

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

        {/* 54-Minute Quantum Horizon Chronometer */}
        <QuantumChronometer
          onLogEvent={handleLogEvent}
          onTriggerDragon9neSynthesis={handleDragon9neSynthesis}
        />

        {/* Master Navigation Tabs: Beat Matrix vs Avatar Matrix vs All-In-One */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-2 rounded-2xl bg-slate-950/80 border border-cyan-500/30">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-pink-500 animate-ping" />
            <span className="text-xs font-mono font-bold text-slate-300">
              ECOSYSTEM WORKSPACE:
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            <button
              id="tab-btn-beat-matrix"
              onClick={() => setActiveMainTab('BEAT_MATRIX')}
              className={`px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeMainTab === 'BEAT_MATRIX'
                  ? 'bg-gradient-to-r from-pink-600 to-yellow-500 text-slate-950 font-black shadow-[0_0_18px_rgba(255,0,127,0.5)] border border-white'
                  : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              <Music className="w-4 h-4 fill-current" />
              <span>9 D'S A BAR BEAT MATRIX & BAND</span>
            </button>

            <button
              id="tab-btn-avatar-matrix"
              onClick={() => setActiveMainTab('AVATAR_MATRIX')}
              className={`px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeMainTab === 'AVATAR_MATRIX'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-black shadow-[0_0_18px_rgba(0,243,255,0.4)] border border-cyan-300'
                  : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
              <span>3×3 TRIAD AVATAR REGISTRY</span>
            </button>

            <button
              id="tab-btn-all-in-one"
              onClick={() => setActiveMainTab('ALL_IN_ONE')}
              className={`px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeMainTab === 'ALL_IN_ONE'
                  ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-500 text-white font-black shadow-[0_0_18px_rgba(168,85,247,0.5)] border border-pink-300'
                  : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>UNIFIED ALL-IN-ONE (D3 & MIDI)</span>
            </button>
          </div>
        </div>

        {/* Dynamic Workspace Views */}
        {activeMainTab === 'BEAT_MATRIX' && (
          <Dragon9neBeatMatrix onLogEvent={handleLogEvent} />
        )}

        {activeMainTab === 'AVATAR_MATRIX' && (
          <AvatarRegistry
            onLogEvent={handleLogEvent}
            filterMode={filterMode}
          />
        )}

        {/* ALL-IN-ONE VIEW: Features the D3 Real-Time Reactive 3x3 Load Grid alongside MIDI Mapping & the Matrix */}
        {activeMainTab === 'ALL_IN_ONE' && (
          <div className="space-y-6">
            {/* D3 Real-Time Reactive 3x3 Load Matrix Visualizer */}
            <AvatarSystemLoadD3Grid onLogEvent={handleLogEvent} />

            {/* Hardware MIDI Controller Mapping Interface */}
            <MidiControllerMappingPanel onLogEvent={handleLogEvent} />

            {/* Beat Matrix Sequencer & Cartoon Musician Band */}
            <Dragon9neBeatMatrix onLogEvent={handleLogEvent} />

            {/* 3x3 Triad Avatar Registry */}
            <AvatarRegistry
              onLogEvent={handleLogEvent}
              filterMode={filterMode}
            />
          </div>
        )}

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
          <span className="text-cyan-300 font-semibold">DRAGON9NE</span>
          <span className="text-slate-600">|</span>
          <span>54-Minute Hours Combined • D3 System Load Matrix • 9 D's a Bar Sequencer</span>
        </div>
        <div className="text-slate-400">
          Aesthetic Engine: <span className="text-pink-400 font-bold">night-fish-holo.css</span> | D3.js & Web Audio API
        </div>
      </footer>
    </div>
  );
}
