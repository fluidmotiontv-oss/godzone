import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Keyboard,
  Zap,
  Flame,
  Music,
  Radio,
  X,
  Sparkles,
  Command,
  Disc,
  Layers,
  Volume2,
  VolumeX,
  Search,
  CheckCircle2,
  Activity
} from 'lucide-react';
import { GlobalSystemActionId, ShortcutDefinition } from '../types';
import { GLOBAL_SHORTCUTS } from '../data/shortcutsData';
import { ShortcutTriggerEvent } from '../hooks/useGlobalKeyboardShortcuts';

interface KeyboardShortcutManagerProps {
  isOpen: boolean;
  onClose: () => void;
  lastTriggered: ShortcutTriggerEvent | null;
  activeKeys: Set<string>;
  screenFlashColor: string | null;
  onExecuteAction: (actionId: GlobalSystemActionId) => void;
}

export const KeyboardShortcutManager: React.FC<KeyboardShortcutManagerProps> = ({
  isOpen,
  onClose,
  lastTriggered,
  activeKeys,
  screenFlashColor,
  onExecuteAction,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'ALL' | ShortcutDefinition['category']>('ALL');

  const filteredShortcuts = GLOBAL_SHORTCUTS.filter((s) => {
    const matchesCat = activeCategory === 'ALL' || s.category === activeCategory;
    const query = searchQuery.toLowerCase().trim();
    if (!query) return matchesCat;
    return (
      matchesCat &&
      (s.label.toLowerCase().includes(query) ||
        s.keyCombination.toLowerCase().includes(query) ||
        s.description.toLowerCase().includes(query) ||
        s.actionCode.toLowerCase().includes(query))
    );
  });

  return (
    <>
      {/* 1. Global Kinetic Screen Shockwave Aura Flash */}
      <AnimatePresence>
        {screenFlashColor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.35 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 pointer-events-none z-50 mix-blend-screen"
            style={{
              boxShadow: `inset 0 0 120px 20px ${screenFlashColor}`,
              border: `2px solid ${screenFlashColor}66`,
            }}
          />
        )}
      </AnimatePresence>

      {/* 2. Floating Cyberpunk HUD Trigger Notification Toast */}
      <AnimatePresence>
        {lastTriggered && (
          <motion.div
            initial={{ opacity: 0, y: -25, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 20, stiffness: 350 }}
            className="fixed top-5 right-5 sm:right-8 z-50 pointer-events-none"
          >
            <div
              className="px-4 py-2.5 rounded-2xl bg-slate-950/95 border backdrop-blur-xl shadow-2xl flex items-center gap-3.5"
              style={{
                borderColor: lastTriggered.badgeColor,
                boxShadow: `0 0 30px ${lastTriggered.badgeColor}55`,
              }}
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center font-mono font-black text-xs shadow-md"
                style={{
                  background: `linear-gradient(135deg, ${lastTriggered.badgeColor}, #020617)`,
                  color: '#ffffff',
                }}
              >
                <Zap className="w-4 h-4 fill-current" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-slate-400">
                    SHORTCUT EXECUTED
                  </span>
                  <span
                    className="px-1.5 py-0.2 rounded text-[9px] font-mono font-black"
                    style={{
                      backgroundColor: `${lastTriggered.badgeColor}22`,
                      color: lastTriggered.badgeColor,
                    }}
                  >
                    {lastTriggered.keyCombination}
                  </span>
                </div>
                <div className="text-xs sm:text-sm font-bold font-display text-white">
                  {lastTriggered.label}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Interactive Cyberpunk Keyboard Shortcuts Modal / Cheat Sheet */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-4xl max-h-[90vh] flex flex-col bg-slate-950 border border-cyan-500/40 rounded-3xl shadow-[0_0_60px_rgba(0,243,255,0.2)] overflow-hidden"
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-cyan-500/20 bg-slate-900/60 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-[0_0_15px_rgba(0,243,255,0.3)]">
                    <Keyboard className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                        GLOBAL KEYBOARD MANAGER
                      </span>
                      <span className="text-xs font-mono text-pink-400 font-bold">
                        18 HARDWARE COMMANDS
                      </span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-black font-display text-white mt-0.5">
                      HOTKEY COMMAND MATRIX & ACTION DISPATCHER
                    </h2>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-pink-600/30 text-slate-400 hover:text-pink-300 border border-slate-700 hover:border-pink-500 flex items-center justify-center transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Sub-Header: Search + Categories */}
              <div className="px-6 py-3.5 bg-slate-950/80 border-b border-cyan-500/10 flex flex-col sm:flex-row items-center justify-between gap-3">
                {/* Search Input */}
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search hotkeys or actions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-900 border border-cyan-500/30 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                  />
                </div>

                {/* Category Pills */}
                <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs w-full sm:w-auto">
                  {(['ALL', 'CORE_SYNTHESIS', 'BEAT_ENGINE', 'DJ_LAUNCHPAD', 'NAVIGATION'] as const).map(
                    (cat) => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                          activeCategory === cat
                            ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-400 shadow-[0_0_10px_rgba(0,243,255,0.2)]'
                            : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                        }`}
                      >
                        {cat === 'ALL'
                          ? 'ALL (18)'
                          : cat === 'CORE_SYNTHESIS'
                          ? 'SYNTHESIS'
                          : cat === 'BEAT_ENGINE'
                          ? 'BEAT ENGINE'
                          : cat === 'DJ_LAUNCHPAD'
                          ? 'DJ FX'
                          : 'NAV'}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Shortcuts Cards Grid */}
              <div className="p-6 overflow-y-auto max-h-[60vh] space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {filteredShortcuts.map((shortcut) => {
                    const isKeyCurrentlyPressed = shortcut.keys.some((k) =>
                      activeKeys.has(k.toUpperCase())
                    );

                    return (
                      <motion.div
                        key={shortcut.id}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onExecuteAction(shortcut.id)}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 select-none ${
                          isKeyCurrentlyPressed
                            ? 'bg-cyan-950/80 border-cyan-400 shadow-[0_0_20px_rgba(0,243,255,0.4)]'
                            : 'bg-slate-900/60 hover:bg-slate-900 border-slate-800/80 hover:border-cyan-500/40'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: shortcut.badgeColor }}
                            />
                            <span className="text-xs font-mono text-slate-400 font-bold">
                              {shortcut.actionCode}
                            </span>
                          </div>
                          <div className="text-sm font-bold font-display text-white">
                            {shortcut.label}
                          </div>
                          <p className="text-[11px] text-slate-400 leading-relaxed">
                            {shortcut.description}
                          </p>
                        </div>

                        {/* Interactive Key Chip */}
                        <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                          <kbd
                            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-black tracking-wide border shadow-md flex items-center gap-1 transition-all ${
                              isKeyCurrentlyPressed
                                ? 'bg-pink-500 text-white border-white scale-105 shadow-[0_0_15px_#ff007f]'
                                : 'bg-slate-950 text-cyan-300 border-cyan-500/40 hover:border-cyan-400'
                            }`}
                            style={{
                              boxShadow: isKeyCurrentlyPressed
                                ? undefined
                                : `0 0 10px ${shortcut.badgeColor}33`,
                            }}
                          >
                            {shortcut.keyCombination}
                          </kbd>
                          <span className="text-[9px] font-mono text-slate-500">
                            CLICK TO RUN
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {filteredShortcuts.length === 0 && (
                  <div className="text-center py-12 text-slate-500 font-mono text-sm">
                    No keyboard shortcuts matched &quot;{searchQuery}&quot;
                  </div>
                )}
              </div>

              {/* Footer Hardware Status */}
              <div className="px-6 py-3.5 bg-slate-900/80 border-t border-cyan-500/20 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                  <span>
                    Hardware Listener: <span className="text-emerald-400 font-bold">ACTIVE (window)</span>
                  </span>
                  {activeKeys.size > 0 && (
                    <span className="text-pink-300 font-bold ml-2">
                      Pressed: [{Array.from(activeKeys).join(', ')}]
                    </span>
                  )}
                </div>
                <div>
                  Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 border border-slate-700">ESC</kbd> or click outside to dismiss
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
