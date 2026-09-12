import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as d3 from 'd3';
import {
  Activity,
  Zap,
  Radio,
  Gauge,
  Cpu,
  Flame,
  ShieldAlert,
  Sparkles,
  Maximize2,
  RefreshCw,
  Info
} from 'lucide-react';
import { AvatarData, AvatarId } from '../types';
import { INITIAL_AVATARS } from '../data/mockAvatars';
import { audioEngine } from '../utils/audioSynthesizer';

interface AvatarSystemLoadD3GridProps {
  onLogEvent?: (
    message: string,
    level: 'INFO' | 'SYNC' | 'KINETIC' | 'WARN' | 'OVERDRIVE' | 'AUDIO',
    avatarId?: AvatarId
  ) => void;
}

interface NodeFluxPoint {
  time: number;
  value: number;
}

export const AvatarSystemLoadD3Grid: React.FC<AvatarSystemLoadD3GridProps> = ({ onLogEvent }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // System states
  const [pulseSpeed, setPulseSpeed] = useState<'STANDARD' | 'SURGE' | 'OVERDRIVE'>('STANDARD');
  const [metricMode, setMetricMode] = useState<'COMPOSITE' | 'POWER' | 'COHERENCE' | 'PRESSURE'>('COMPOSITE');
  const [selectedAvatarId, setSelectedAvatarId] = useState<AvatarId | null>('dragon9-core');
  const [isSurging, setIsSurging] = useState<boolean>(false);
  const [surgeIntensity, setSurgeIntensity] = useState<number>(1.0);

  // Telemetry buffer for sparklines (24 historical points per avatar)
  const historyRef = useRef<Record<string, number[]>>({});

  // Initialize history buffers
  useEffect(() => {
    INITIAL_AVATARS.forEach((av) => {
      if (!historyRef.current[av.id]) {
        const base = (av.telemetry.powerOutputGW / 250) * 100;
        historyRef.current[av.id] = Array.from({ length: 24 }, (_, i) =>
          Math.max(20, Math.min(99, base + Math.sin(i * 0.5) * 15 + (Math.random() - 0.5) * 8))
        );
      }
    });
  }, []);

  const handleTriggerSurge = useCallback(() => {
    setIsSurging(true);
    setSurgeIntensity(2.4);
    audioEngine.playTriadSynergy(3);
    onLogEvent?.(
      '[QUANTUM LOAD SURGE] Injected high-frequency harmonic plasma surge across 3x3 D3 Load Matrix!',
      'OVERDRIVE'
    );

    setTimeout(() => {
      setSurgeIntensity(1.0);
      setIsSurging(false);
    }, 2800);
  }, [onLogEvent]);

  // Main D3 Rendering Loop driven by requestAnimationFrame & ResizeObserver
  useEffect(() => {
    let animationFrameId: number;
    let startTime = performance.now();

    const render = () => {
      const svgEl = svgRef.current;
      const containerEl = containerRef.current;
      if (!svgEl || !containerEl) return;

      const width = containerEl.clientWidth || 800;
      const height = Math.max(540, Math.min(760, width * 0.75));

      const svg = d3.select(svgEl);
      svg.attr('width', width).attr('height', height);

      const currentTime = performance.now();
      const elapsed = (currentTime - startTime) / 1000;

      // Speed multipliers based on mode
      const speedMult =
        pulseSpeed === 'OVERDRIVE' ? 4.2 : pulseSpeed === 'SURGE' ? 2.5 : 1.2;
      const pulsePhase = elapsed * speedMult * surgeIntensity;

      // Grid specifications (3x3 Matrix)
      const padding = 16;
      const cols = 3;
      const rows = 3;
      const cellWidth = (width - padding * (cols + 1)) / cols;
      const cellHeight = (height - padding * (rows + 1)) / rows;

      // Clear previous frame elements
      svg.selectAll('*').remove();

      // Definitions & Filters for holographic neon glow
      const defs = svg.append('defs');

      // Cyan Glow Filter
      const cyanFilter = defs.append('filter').attr('id', 'cyan-glow').attr('x', '-30%').attr('y', '-30%').attr('width', '160%').attr('height', '160%');
      cyanFilter.append('feGaussianBlur').attr('stdDeviation', '4').attr('result', 'blur');
      cyanFilter.append('feMerge').selectAll('feMergeNode').data(['blur', 'SourceGraphic']).enter().append('feMergeNode').attr('in', (d) => d);

      // Pink Glow Filter
      const pinkFilter = defs.append('filter').attr('id', 'pink-glow').attr('x', '-30%').attr('y', '-30%').attr('width', '160%').attr('height', '160%');
      pinkFilter.append('feGaussianBlur').attr('stdDeviation', '5').attr('result', 'blur');
      pinkFilter.append('feMerge').selectAll('feMergeNode').data(['blur', 'SourceGraphic']).enter().append('feMergeNode').attr('in', (d) => d);

      // Background ambient mesh
      const bg = svg.append('g').attr('class', 'background-grid');
      bg.append('rect')
        .attr('width', width)
        .attr('height', height)
        .attr('fill', '#020617')
        .attr('rx', 20);

      // Render the 9 Matrix Slots in 3x3 Grid
      INITIAL_AVATARS.forEach((avatar, index) => {
        const row = Math.floor(index / cols);
        const col = index % cols;
        const x = padding + col * (cellWidth + padding);
        const y = padding + row * (cellHeight + padding);

        const isSelected = selectedAvatarId === avatar.id;
        const baseTelemetry = avatar.telemetry;

        // Dynamic load calculation mirroring 54-min chronometer pulse harmonics
        const slotFreqOffset = (index + 1) * 0.73;
        const primaryWave = Math.sin(pulsePhase * 2.0 + slotFreqOffset);
        const microHarmonic = Math.cos(pulsePhase * 4.8 + index);
        const jitter = (Math.sin(elapsed * 12 + index * 3) * 2.5);

        let metricValue = 0;
        let metricLabel = '';
        let metricUnit = '';
        let maxRef = 100;

        if (metricMode === 'COMPOSITE') {
          const rawLoad = 55 + (baseTelemetry.powerOutputGW / 250) * 30 + primaryWave * 12 * surgeIntensity + microHarmonic * 4 + jitter;
          metricValue = Math.max(15, Math.min(99.8, rawLoad));
          metricLabel = 'COMPOSITE LOAD';
          metricUnit = '%';
          maxRef = 100;
        } else if (metricMode === 'POWER') {
          const rawPower = baseTelemetry.powerOutputGW * (1 + (primaryWave * 0.18 + jitter * 0.02) * surgeIntensity);
          metricValue = Math.max(5, rawPower);
          metricLabel = 'POWER OUTPUT';
          metricUnit = 'GW';
          maxRef = 280;
        } else if (metricMode === 'COHERENCE') {
          const rawCoh = baseTelemetry.quantumCoherencePct + primaryWave * 1.5 * surgeIntensity + jitter * 0.2;
          metricValue = Math.max(90, Math.min(100, rawCoh));
          metricLabel = 'QUANTUM COH.';
          metricUnit = '%';
          maxRef = 100;
        } else {
          const rawPress = baseTelemetry.plasmaPressureMPa * (1 + primaryWave * 0.15 * surgeIntensity);
          metricValue = Math.max(50, rawPress);
          metricLabel = 'PLASMA PRESS.';
          metricUnit = 'MPa';
          maxRef = 1400;
        }

        // Update history buffer smoothly
        if (Math.random() > 0.85) {
          const buf = historyRef.current[avatar.id] || [];
          buf.push(metricValue);
          if (buf.length > 24) buf.shift();
          historyRef.current[avatar.id] = buf;
        }

        // Cell Container Group
        const cellGroup = svg
          .append('g')
          .attr('transform', `translate(${x}, ${y})`)
          .attr('cursor', 'pointer')
          .on('click', () => {
            setSelectedAvatarId(avatar.id);
            audioEngine.playAvatarMusicianHit(avatar.id);
            onLogEvent?.(
              `[NODE INSPECTION] ${avatar.name} (${avatar.codename}) Load Metrics selected: ${metricValue.toFixed(1)}${metricUnit}`,
              'INFO',
              avatar.id
            );
          });

        // Cell Background & Border
        cellGroup
          .append('rect')
          .attr('width', cellWidth)
          .attr('height', cellHeight)
          .attr('rx', 12)
          .attr('fill', isSelected ? '#0b1329' : '#030712')
          .attr('fill-opacity', 0.85)
          .attr('stroke', isSelected ? '#ff007f' : avatar.accentColor)
          .attr('stroke-width', isSelected ? 2.5 : 1.2)
          .attr('stroke-opacity', isSelected ? 0.9 : 0.4)
          .attr('filter', isSelected ? 'url(#pink-glow)' : undefined);

        // Corner Tech Brackets (D3 Paths)
        const cornerSize = 8;
        const cornerPath = `
          M 2 ${cornerSize} L 2 2 L ${cornerSize} 2
          M ${cellWidth - cornerSize} 2 L ${cellWidth - 2} 2 L ${cellWidth - 2} ${cornerSize}
          M ${cellWidth - 2} ${cellHeight - cornerSize} L ${cellWidth - 2} ${cellHeight - 2} L ${cellWidth - cornerSize} ${cellHeight - 2}
          M ${cornerSize} ${cellHeight - 2} L 2 ${cellHeight - 2} L 2 ${cellHeight - cornerSize}
        `;
        cellGroup
          .append('path')
          .attr('d', cornerPath)
          .attr('stroke', avatar.accentColor)
          .attr('stroke-width', 1.5)
          .attr('fill', 'none')
          .attr('opacity', 0.8);

        // Slot Tag & Codename Header
        cellGroup
          .append('text')
          .attr('x', 12)
          .attr('y', 20)
          .attr('fill', avatar.accentColor)
          .attr('font-size', '10px')
          .attr('font-family', 'monospace')
          .attr('font-weight', 'bold')
          .text(`SLOT 0${avatar.matrixSlot} :: ${avatar.codename}`);

        // Avatar Name
        cellGroup
          .append('text')
          .attr('x', 12)
          .attr('y', 36)
          .attr('fill', '#ffffff')
          .attr('font-size', '12px')
          .attr('font-family', 'Orbitron, sans-serif')
          .attr('font-weight', 'bold')
          .text(avatar.name);

        // Triad Badge
        cellGroup
          .append('rect')
          .attr('x', cellWidth - 58)
          .attr('y', 10)
          .attr('width', 48)
          .attr('height', 16)
          .attr('rx', 4)
          .attr('fill', '#1e293b')
          .attr('stroke', avatar.secondaryColor)
          .attr('stroke-width', 0.8);

        cellGroup
          .append('text')
          .attr('x', cellWidth - 34)
          .attr('y', 21)
          .attr('fill', avatar.secondaryColor)
          .attr('font-size', '8.5px')
          .attr('font-family', 'monospace')
          .attr('font-weight', 'bold')
          .attr('text-anchor', 'middle')
          .text(`TRIAD ${avatar.triadNumber}`);

        // Reactive D3 Radial Gauge Arc (Center-Right)
        const gaugeCenterX = cellWidth - 52;
        const gaugeCenterY = cellHeight / 2 + 10;
        const gaugeRadius = Math.min(cellHeight * 0.28, 38);

        const gaugeGroup = cellGroup
          .append('g')
          .attr('transform', `translate(${gaugeCenterX}, ${gaugeCenterY})`);

        // Pulsing Concentric Quantum Rings mirroring chronometer
        const pulseExpansion = (Math.sin(pulsePhase * 3.0 + index * 0.8) + 1) * 0.5;
        const pulseRadius = gaugeRadius * (0.85 + pulseExpansion * 0.35 * surgeIntensity);

        gaugeGroup
          .append('circle')
          .attr('r', pulseRadius)
          .attr('fill', 'none')
          .attr('stroke', avatar.accentColor)
          .attr('stroke-width', 1)
          .attr('stroke-dasharray', '3,3')
          .attr('stroke-opacity', 0.3 + pulseExpansion * 0.5);

        // Gauge Background Track
        const arcGen = d3
          .arc()
          .innerRadius(gaugeRadius - 6)
          .outerRadius(gaugeRadius)
          .startAngle(-Math.PI * 0.75)
          .endAngle(Math.PI * 0.75)
          .cornerRadius(3);

        gaugeGroup
          .append('path')
          .attr('d', arcGen as unknown as string)
          .attr('fill', '#1e293b')
          .attr('opacity', 0.6);

        // Active Value Arc
        const normalizedRatio = Math.min(1, Math.max(0, metricValue / maxRef));
        const activeEndAngle = -Math.PI * 0.75 + normalizedRatio * (Math.PI * 1.5);

        const activeArcGen = d3
          .arc()
          .innerRadius(gaugeRadius - 6)
          .outerRadius(gaugeRadius)
          .startAngle(-Math.PI * 0.75)
          .endAngle(activeEndAngle)
          .cornerRadius(3);

        gaugeGroup
          .append('path')
          .attr('d', activeArcGen as unknown as string)
          .attr('fill', isSelected ? '#ff007f' : avatar.accentColor)
          .attr('filter', 'url(#cyan-glow)');

        // Inner Core Center Status Dot
        gaugeGroup
          .append('circle')
          .attr('r', 4)
          .attr('fill', isSelected ? '#ff007f' : '#00f3ff')
          .attr('opacity', 0.9);

        // Left Side: Prominent Live Numeric Readout
        cellGroup
          .append('text')
          .attr('x', 12)
          .attr('y', cellHeight / 2 + 12)
          .attr('fill', isSelected ? '#ff007f' : '#ffffff')
          .attr('font-size', '21px')
          .attr('font-family', 'Orbitron, sans-serif')
          .attr('font-weight', '900')
          .text(metricValue.toFixed(1));

        cellGroup
          .append('text')
          .attr('x', 12 + (metricValue >= 100 ? 64 : 52))
          .attr('y', cellHeight / 2 + 12)
          .attr('fill', avatar.accentColor)
          .attr('font-size', '11px')
          .attr('font-family', 'monospace')
          .attr('font-weight', 'bold')
          .text(metricUnit);

        cellGroup
          .append('text')
          .attr('x', 12)
          .attr('y', cellHeight / 2 + 26)
          .attr('fill', '#94a3b8')
          .attr('font-size', '9px')
          .attr('font-family', 'monospace')
          .text(metricLabel);

        // Bottom D3 Sparkline Waveform Trace
        const sparklineGroup = cellGroup
          .append('g')
          .attr('transform', `translate(12, ${cellHeight - 34})`);

        const sparkWidth = cellWidth - 110;
        const sparkHeight = 22;

        const dataPoints = historyRef.current[avatar.id] || [metricValue];
        const xScale = d3
          .scaleLinear()
          .domain([0, Math.max(1, dataPoints.length - 1)])
          .range([0, sparkWidth]);

        const yScale = d3
          .scaleLinear()
          .domain([0, maxRef * 1.1])
          .range([sparkHeight, 0]);

        const lineGenerator = d3
          .line<number>()
          .x((_, i) => xScale(i))
          .y((d) => yScale(d))
          .curve(d3.curveMonotoneX);

        // Area under sparkline
        const areaGenerator = d3
          .area<number>()
          .x((_, i) => xScale(i))
          .y0(sparkHeight)
          .y1((d) => yScale(d))
          .curve(d3.curveMonotoneX);

        sparklineGroup
          .append('path')
          .datum(dataPoints)
          .attr('d', areaGenerator as unknown as string)
          .attr('fill', avatar.accentColor)
          .attr('fill-opacity', 0.15);

        sparklineGroup
          .append('path')
          .datum(dataPoints)
          .attr('d', lineGenerator as unknown as string)
          .attr('fill', 'none')
          .attr('stroke', avatar.accentColor)
          .attr('stroke-width', 1.5)
          .attr('stroke-opacity', 0.85);

        // Live Endpoint Pulse Marker
        const lastIndex = dataPoints.length - 1;
        const lastVal = dataPoints[lastIndex];
        sparklineGroup
          .append('circle')
          .attr('cx', xScale(lastIndex))
          .attr('cy', yScale(lastVal))
          .attr('r', 3)
          .attr('fill', '#ff007f');

        // Status Indicator Mini Pill (CALM / KINETIC / OVERDRIVE)
        cellGroup
          .append('text')
          .attr('x', cellWidth - 14)
          .attr('y', cellHeight - 12)
          .attr('fill', avatar.status === 'OVERDRIVE' ? '#ff007f' : '#22c55e')
          .attr('font-size', '8.5px')
          .attr('font-family', 'monospace')
          .attr('font-weight', 'bold')
          .attr('text-anchor', 'end')
          .text(`● ${avatar.status}`);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [pulseSpeed, metricMode, selectedAvatarId, isSurging, surgeIntensity, onLogEvent]);

  const selectedAvatar = INITIAL_AVATARS.find((a) => a.id === selectedAvatarId);

  return (
    <div
      id="avatar-system-load-d3-grid"
      className="w-full holo-glass-panel rounded-3xl p-5 sm:p-7 border border-cyan-500/40 relative overflow-hidden space-y-5 shadow-[0_0_35px_rgba(0,243,255,0.15)]"
    >
      {/* Top Cybernetic Gradient Border */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-400 via-pink-500 via-yellow-400 to-cyan-400" />

      {/* Header HUD & Controls */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-cyan-500/20 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 flex items-center gap-1.5">
              <Activity className="w-3 h-3 text-cyan-400 animate-pulse" />
              <span>D3 REAL-TIME SYSTEM LOAD GRID</span>
            </span>
            <span className="text-xs font-mono text-pink-400 font-semibold">
              3×3 AVATAR TELEMETRY MATRIX
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black font-display text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-pink-300 mt-1">
            QUANTUM CHRONOMETER PULSE MIRROR
          </h3>
          <p className="text-xs font-mono text-slate-400">
            Real-time reactive D3 vector rendering synchronized to the 54-minute quantum horizon harmonics
          </p>
        </div>

        {/* Global Action Tools */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Harmonic Surge Trigger */}
          <button
            id="btn-trigger-harmonic-surge"
            onClick={handleTriggerSurge}
            disabled={isSurging}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer shadow-md active:scale-95 ${
              isSurging
                ? 'bg-pink-600 text-white animate-bounce shadow-[0_0_20px_#ff007f]'
                : 'bg-gradient-to-r from-cyan-500 to-pink-500 text-slate-950 hover:brightness-110 font-black'
            }`}
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>{isSurging ? 'SURGING IN PROGRESS...' : '⚡ INJECT HARMONIC SURGE'}</span>
          </button>

          {/* Pulse Speed Selector */}
          <div className="flex items-center bg-slate-950/90 rounded-xl p-1 border border-cyan-500/30 font-mono text-xs">
            <button
              onClick={() => setPulseSpeed('STANDARD')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer font-bold ${
                pulseSpeed === 'STANDARD'
                  ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-400/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              54-MIN SYNC
            </button>
            <button
              onClick={() => setPulseSpeed('SURGE')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer font-bold ${
                pulseSpeed === 'SURGE'
                  ? 'bg-pink-500/30 text-pink-200 border border-pink-400/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              SURGE
            </button>
            <button
              onClick={() => setPulseSpeed('OVERDRIVE')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer font-bold ${
                pulseSpeed === 'OVERDRIVE'
                  ? 'bg-yellow-500/30 text-yellow-200 border border-yellow-400/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              OVERDRIVE
            </button>
          </div>
        </div>
      </div>

      {/* Metric Mode Filter Chips */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="text-slate-400">TELEMETRY METRIC:</span>
          {(['COMPOSITE', 'POWER', 'COHERENCE', 'PRESSURE'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setMetricMode(mode)}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer border ${
                metricMode === mode
                  ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400 shadow-[0_0_10px_rgba(0,243,255,0.3)]'
                  : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              {mode === 'COMPOSITE' ? 'COMPOSITE LOAD %' : mode === 'POWER' ? 'POWER (GW)' : mode === 'COHERENCE' ? 'QUANTUM COHERENCE %' : 'PLASMA PRESSURE (MPa)'}
            </button>
          ))}
        </div>

        <div className="text-slate-400 flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-cyan-400" />
          <span>Click any 3x3 slot to inspect node telemetry</span>
        </div>
      </div>

      {/* D3 Vector SVG Canvas Container */}
      <div
        ref={containerRef}
        id="d3-avatar-matrix-stage"
        className="w-full relative rounded-2xl bg-slate-950/90 border border-cyan-500/20 p-1 flex items-center justify-center overflow-hidden"
      >
        <svg ref={svgRef} className="w-full h-auto select-none" />
      </div>

      {/* Selected Node Real-Time Diagnostics Panel */}
      {selectedAvatar && (
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-pink-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center border text-base font-bold shadow-lg"
              style={{
                borderColor: selectedAvatar.accentColor,
                background: `radial-gradient(circle, ${selectedAvatar.accentColor}33, #030712)`,
                color: selectedAvatar.accentColor,
              }}
            >
              0{selectedAvatar.matrixSlot}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-sm font-display">
                  {selectedAvatar.name}
                </span>
                <span className="text-pink-300 font-bold">
                  [{selectedAvatar.codename}]
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                {selectedAvatar.role} • {selectedAvatar.cartoonMusician.instrumentName}
              </p>
            </div>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full md:w-auto">
            <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
              <div className="text-[10px] text-slate-400">POWER FLUX</div>
              <div className="text-cyan-300 font-bold">{selectedAvatar.telemetry.powerOutputGW} GW</div>
            </div>
            <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
              <div className="text-[10px] text-slate-400">SYNC RATE</div>
              <div className="text-emerald-400 font-bold">{selectedAvatar.telemetry.syncRate}%</div>
            </div>
            <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
              <div className="text-[10px] text-slate-400">COHERENCE</div>
              <div className="text-yellow-400 font-bold">{selectedAvatar.telemetry.quantumCoherencePct}%</div>
            </div>
            <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
              <div className="text-[10px] text-slate-400">LATENCY</div>
              <div className="text-pink-400 font-bold">{selectedAvatar.telemetry.latencyMs} ms</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
