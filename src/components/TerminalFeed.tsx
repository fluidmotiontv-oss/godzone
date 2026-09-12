import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Copy, Check, Trash2, Shield, Radio, Sparkles } from 'lucide-react';
import { TerminalLogEntry } from '../types';

interface TerminalFeedProps {
  logs: TerminalLogEntry[];
  onClearLogs: () => void;
}

export const TerminalFeed: React.FC<TerminalFeedProps> = ({ logs, onClearLogs }) => {
  const [copied, setCopied] = useState(false);
  const logContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  const copyAllLogs = () => {
    const text = logs.map((l) => `[${l.timestamp}] [${l.level}] [${l.node}] ${l.message}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getLevelBadgeClass = (level: TerminalLogEntry['level']) => {
    switch (level) {
      case 'KINETIC':
        return 'text-pink-400 bg-pink-950/80 border-pink-500/50';
      case 'OVERDRIVE':
        return 'text-yellow-300 bg-yellow-950/80 border-yellow-500/50';
      case 'SYNC':
        return 'text-cyan-300 bg-cyan-950/80 border-cyan-500/50';
      case 'AUDIO':
        return 'text-purple-300 bg-purple-950/80 border-purple-500/50';
      case 'WARN':
        return 'text-red-400 bg-red-950/80 border-red-500/50';
      default:
        return 'text-slate-300 bg-slate-900 border-slate-700';
    }
  };

  return (
    <div
      id="warp-kitty-terminal-feed"
      className="w-full holo-glass-panel rounded-2xl overflow-hidden border border-cyan-500/30 flex flex-col font-mono"
    >
      {/* Terminal Titlebar (Warp / Kitty style) */}
      <div className="bg-slate-950 px-4 py-3 border-b border-cyan-500/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-bold text-cyan-300">spectral_engine.py</span>
            <span className="text-slate-600">::</span>
            <span className="text-slate-400">NightFish-Dragon9-Telemetry-Stream</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <button
            id="btn-copy-terminal-logs"
            onClick={copyAllLogs}
            className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 hover:border-cyan-400/50 flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
            title="Copy logs"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-cyan-400" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <button
            id="btn-clear-terminal-logs"
            onClick={onClearLogs}
            className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-red-400 border border-slate-700 hover:border-red-500/40 flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
            title="Clear logs"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Terminal Output Log Stream */}
      <div
        ref={logContainerRef}
        className="p-4 bg-slate-950/95 h-56 md:h-64 overflow-y-auto space-y-2 text-xs leading-relaxed holo-scanline select-text"
      >
        {logs.length === 0 ? (
          <div className="text-slate-500 text-center py-8 italic">
            No telemetry records in buffer. Awaiting next cycle...
          </div>
        ) : (
          logs.map((log) => (
            <div
              key={log.id}
              className="flex items-start gap-2.5 text-slate-300 hover:bg-slate-900/40 px-2 py-0.5 rounded transition-colors"
            >
              <span className="text-slate-500 text-[11px] shrink-0">{log.timestamp}</span>
              <span
                className={`px-1.5 py-0.2 rounded text-[10px] font-bold border shrink-0 ${getLevelBadgeClass(
                  log.level
                )}`}
              >
                {log.level}
              </span>
              <span className="text-cyan-400 font-semibold shrink-0">[{log.node}]</span>
              <span className="text-slate-200 break-words">{log.message}</span>
            </div>
          ))
        )}
      </div>

      {/* Terminal Status Footer */}
      <div className="bg-slate-950 px-4 py-2 border-t border-cyan-500/20 flex items-center justify-between text-[11px] text-slate-400">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>WebSocket: wss://horizon-core.nightfish.internal/v1/stream</span>
        </div>
        <div className="text-cyan-400 font-semibold">
          BUFFER: {logs.length} EVENTS
        </div>
      </div>
    </div>
  );
};
