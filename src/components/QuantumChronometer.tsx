import React, { useState, useEffect } from 'react';
import { Clock, Zap, Waves, Flame, Sparkles, RefreshCw, Radio } from 'lucide-react';
import { FiftyFourMinuteChronometer } from '../types';
import { audioEngine } from '../utils/audioSynthesizer';

interface QuantumChronometerProps {
  onLogEvent: (message: string, level: 'INFO' | 'SYNC' | 'KINETIC' | 'WARN' | 'OVERDRIVE' | 'AUDIO') => void;
  onTriggerDragon9neSynthesis: () => void;
}

export const QuantumChronometer: React.FC<QuantumChronometerProps> = ({
  onLogEvent,
  onTriggerDragon9neSynthesis,
}) => {
  const [secondsElapsed, setSecondsElapsed] = useState(42 * 60 + 18); // default to ~42 min into 54 min cycle
  const [cycleCount, setCycleCount] = useState(9);

  // 54-minute hour cycle = 54 * 60 = 3240 seconds
  const CYCLE_TOTAL_SECONDS = 54 * 60;

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsElapsed((prev) => {
        if (prev + 1 >= CYCLE_TOTAL_SECONDS) {
          setCycleCount((c) => c + 1);
          audioEngine.playDragon9neAllCoreSynthesis();
          onLogEvent('[54-MIN CHRONOMETER] 54-Minute Hour Cycle Completed! Universal DRAGON9NE Resync Initiated.', 'OVERDRIVE');
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onLogEvent]);

  const currentMin = Math.floor(secondsElapsed / 60);
  const currentSec = secondsElapsed % 60;
  const progressPct = Number(((secondsElapsed / CYCLE_TOTAL_SECONDS) * 100).toFixed(1));

  // Determine current 54-minute phase
  let phase: FiftyFourMinuteChronometer['phaseName'] = 'HARMONIC_INGRESS';
  let phaseColor = 'text-cyan-400 border-cyan-500/40 bg-cyan-950/60';
  let phaseLabel = 'TRIAD I : ABYSSAL INGRESS';

  if (currentMin >= 48) {
    phase = 'OVERDRIVE_CYCLE';
    phaseColor = 'text-yellow-300 border-yellow-500/60 bg-yellow-950/80 animate-pulse';
    phaseLabel = 'DRAGON9NE : 54-MIN ALL-CORE OVERDRIVE';
  } else if (currentMin >= 36) {
    phase = 'SINGULARITY_PEAK';
    phaseColor = 'text-pink-300 border-pink-500/50 bg-pink-950/70';
    phaseLabel = 'TRIAD III : HORIZON SINGULARITY PEAK';
  } else if (currentMin >= 18) {
    phase = 'KINETIC_CONVERGENCE';
    phaseColor = 'text-emerald-300 border-emerald-500/50 bg-emerald-950/70';
    phaseLabel = 'TRIAD II : KINETIC CONVERGENCE';
  }

  const handleManualCyclePulse = () => {
    audioEngine.playInterfacePing(1080);
    onTriggerDragon9neSynthesis();
    onLogEvent('[DRAGON9NE CHRONOMETER] Manual 54-Minute Harmonic Pulse Dispatched across all 9 nodes.', 'SYNC');
  };

  return (
    <div
      id="quantum-horizon-chronometer"
      className="w-full holo-glass-panel rounded-2xl p-4 sm:p-5 border border-pink-500/30 relative overflow-hidden"
    >
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        {/* Title & 54-Minute Philosophy */}
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-gradient-to-tr from-pink-600 to-cyan-500 text-white shadow-[0_0_15px_rgba(255,0,127,0.4)]">
            <Clock className="w-5 h-5 animate-spin" style={{ animationDuration: '54s' }} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold font-display tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-yellow-300 to-cyan-300">
                54-MINUTE HOURS QUANTUM CHRONOMETER
              </h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-pink-500/20 text-pink-300 border border-pink-500/40">
                CYCLE #{cycleCount}
              </span>
            </div>
            <p className="text-xs font-mono text-slate-400 mt-0.5">
              &quot;With fifty-four minute hours combined... we are DRAGON9NE.&quot;
            </p>
          </div>
        </div>

        {/* Live 54-Min Timer Display & Phase Tag */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
          <div className="px-3.5 py-2 rounded-xl bg-slate-950/90 border border-pink-500/40 text-pink-300 flex items-center gap-2 shadow-inner">
            <Radio className="w-4 h-4 text-cyan-400 animate-ping" />
            <span className="text-slate-400 text-[11px]">NEURAL TIME:</span>
            <span className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-pink-400 font-mono tracking-widest">
              {String(currentMin).padStart(2, '0')}:{String(currentSec).padStart(2, '0')}
            </span>
            <span className="text-slate-500 text-xs">/ 54:00</span>
          </div>

          <div className={`px-3 py-1.5 rounded-xl border text-[11px] font-mono font-bold ${phaseColor}`}>
            {phaseLabel}
          </div>

          <button
            id="btn-pulse-54min-chronometer"
            onClick={handleManualCyclePulse}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-pink-600 hover:from-cyan-500 hover:to-pink-500 text-white font-mono text-xs font-bold border border-cyan-400/50 flex items-center gap-1.5 cursor-pointer transition-all active:scale-95 shadow-[0_0_15px_rgba(0,243,255,0.3)]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>HARMONIZE D9</span>
          </button>
        </div>
      </div>

      {/* Progress Track for 54-Minute Hour */}
      <div className="mt-4 pt-3 border-t border-cyan-500/20 space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>00:00 (Triad I Ingress)</span>
          <span className="text-cyan-300 font-semibold">{progressPct}% Neural Cycle Complete</span>
          <span>54:00 (DRAGON9NE Convergence)</span>
        </div>
        <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-cyan-500/30 p-0.5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-pink-500 via-yellow-400 to-fuchsia-500 transition-all duration-300 shadow-[0_0_12px_#ff007f]"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>
    </div>
  );
};
