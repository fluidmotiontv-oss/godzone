import React, { useEffect, useState, useCallback, useRef, Dispatch, SetStateAction } from 'react';
import { GlobalSystemActionId, ShortcutDefinition } from '../types';
import { GLOBAL_SHORTCUTS } from '../data/shortcutsData';
import { audioEngine } from '../utils/audioSynthesizer';

export interface ShortcutTriggerEvent {
  actionId: GlobalSystemActionId;
  label: string;
  badgeColor: string;
  timestamp: number;
  keyCombination: string;
}

export interface UseGlobalKeyboardShortcutsProps {
  onTriggerKineticPunch?: () => void;
  onTriggerDragon9neSynthesis?: () => void;
  onTriggerHarmonicSurge?: () => void;
  onToggleSequencer?: () => void;
  onSelectPreset?: (presetId: string) => void;
  onTriggerDjFx?: (fxType: 'tape-stop' | 'scratch' | 'bass-drop' | 'solar-brass') => void;
  onCycleWorkspaceView?: () => void;
  onClearLogs?: () => void;
  onLogEvent?: (message: string, level: 'INFO' | 'SYNC' | 'KINETIC' | 'WARN' | 'OVERDRIVE' | 'AUDIO') => void;
  isHelpOpen: boolean;
  setIsHelpOpen: Dispatch<SetStateAction<boolean>>;
}

export function useGlobalKeyboardShortcuts({
  onTriggerKineticPunch,
  onTriggerDragon9neSynthesis,
  onTriggerHarmonicSurge,
  onToggleSequencer,
  onSelectPreset,
  onTriggerDjFx,
  onCycleWorkspaceView,
  onClearLogs,
  onLogEvent,
  isHelpOpen,
  setIsHelpOpen,
}: UseGlobalKeyboardShortcutsProps) {
  const [lastTriggered, setLastTriggered] = useState<ShortcutTriggerEvent | null>(null);
  const [activeKeys, setActiveKeys] = useState<Set<string>>(new Set());
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [screenFlashColor, setScreenFlashColor] = useState<string | null>(null);

  const timeoutRef = useRef<number | null>(null);
  const flashTimeoutRef = useRef<number | null>(null);

  const notifyTrigger = useCallback(
    (actionId: GlobalSystemActionId) => {
      const shortcutDef = GLOBAL_SHORTCUTS.find((s) => s.id === actionId);
      if (!shortcutDef) return;

      const event: ShortcutTriggerEvent = {
        actionId,
        label: shortcutDef.label,
        badgeColor: shortcutDef.badgeColor,
        timestamp: Date.now(),
        keyCombination: shortcutDef.keyCombination,
      };

      setLastTriggered(event);

      // Trigger temporary screen shockwave flash
      setScreenFlashColor(shortcutDef.badgeColor);
      if (flashTimeoutRef.current) clearTimeout(flashTimeoutRef.current);
      flashTimeoutRef.current = window.setTimeout(() => {
        setScreenFlashColor(null);
      }, 450);

      // Clear last triggered badge after 2.8s
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => {
        setLastTriggered(null);
      }, 2800);
    },
    []
  );

  // Core execution dispatcher
  const executeAction = useCallback(
    (actionId: GlobalSystemActionId) => {
      notifyTrigger(actionId);

      switch (actionId) {
        case 'KINETIC_PUNCH':
          audioEngine.playKineticPunchAcoustic();
          onTriggerKineticPunch?.();
          onLogEvent?.(
            '[KEYBOARD ACTION: K] Relativistic Kinetic Punch shockwave fired across all avatar cores!',
            'KINETIC'
          );
          break;

        case 'DRAGON9NE_SYNTHESIS':
          audioEngine.playDragon9neAllCoreSynthesis();
          onTriggerDragon9neSynthesis?.();
          onLogEvent?.(
            '[KEYBOARD ACTION: D] Universal 54-Minute Dragon9ne Harmonic Synthesis pulse triggered!',
            'OVERDRIVE'
          );
          break;

        case 'HARMONIC_SURGE':
          audioEngine.playTriadSynergy(3);
          onTriggerHarmonicSurge?.();
          onLogEvent?.(
            '[KEYBOARD ACTION: S] High-frequency Harmonic Plasma Surge injected across D3 load grid!',
            'OVERDRIVE'
          );
          break;

        case 'TOGGLE_SEQUENCER':
          onToggleSequencer?.();
          audioEngine.playInterfacePing(960);
          onLogEvent?.(
            '[KEYBOARD ACTION: Space] 9 D\'s a Bar Poly-Meter Sequencer state toggled.',
            'SYNC'
          );
          break;

        case 'PRESET_WORLDWIDE_1':
          onSelectPreset?.('world-wide-no1-hit');
          audioEngine.playInterfacePing(1100);
          onLogEvent?.(
            '[KEYBOARD ACTION: 1] Loaded Preset #1: "WORLD WIDE #1 NO LIMIT HIT"',
            'SYNC'
          );
          break;

        case 'PRESET_SKUNKY_TRIP':
          onSelectPreset?.('skunky-trip-crop');
          audioEngine.playInterfacePing(1050);
          onLogEvent?.(
            '[KEYBOARD ACTION: 2] Loaded Preset #2: "SKUNKY TRIP-CROP GROOVE"',
            'SYNC'
          );
          break;

        case 'PRESET_HOP_SCOT':
          onSelectPreset?.('hop-scot-storch');
          audioEngine.playInterfacePing(1180);
          onLogEvent?.(
            '[KEYBOARD ACTION: 3] Loaded Preset #3: "HOP-SCOT-STORCH DRIFT"',
            'SYNC'
          );
          break;

        case 'PRESET_ABYSSAL_SUB':
          onSelectPreset?.('abyssal-sub-slap');
          audioEngine.playInterfacePing(880);
          onLogEvent?.(
            '[KEYBOARD ACTION: 4] Loaded Preset #4: "ABYSSAL SUB-SLAP VANGUARD"',
            'SYNC'
          );
          break;

        case 'PRESET_DRAGON9_OVERDRIVE':
          onSelectPreset?.('dragon9ne-overdrive');
          audioEngine.playInterfacePing(1320);
          onLogEvent?.(
            '[KEYBOARD ACTION: 5] Loaded Preset #5: "DRAGON9NE ALL-CORE OVERDRIVE"',
            'OVERDRIVE'
          );
          break;

        case 'TAPE_STOP_FX':
          audioEngine.triggerTapeStopOneShot();
          onTriggerDjFx?.('tape-stop');
          onLogEvent?.(
            '[KEYBOARD ACTION: T] Zero Matrix Spacetime Tape-Stop Spinback executed!',
            'AUDIO'
          );
          break;

        case 'SCRATCH_FX':
          audioEngine.triggerVinylScratchOneShot();
          onTriggerDjFx?.('scratch');
          onLogEvent?.(
            '[KEYBOARD ACTION: W] Mantis v.1 Paua Vinyl Scratch chirp triggered!',
            'AUDIO'
          );
          break;

        case 'BASS_BOMB_FX':
          audioEngine.triggerBassDropOneShot();
          onTriggerDjFx?.('bass-drop');
          onLogEvent?.(
            '[KEYBOARD ACTION: B] Night Fish Deep-Sea 808 Sub-Bomb launched!',
            'AUDIO'
          );
          break;

        case 'SOLAR_BRASS_FX':
          audioEngine.triggerSolarBrassOneShot();
          onTriggerDjFx?.('solar-brass');
          onLogEvent?.(
            '[KEYBOARD ACTION: R] Solar Wyrm Triple-Bell Plasma Horn blast fired!',
            'AUDIO'
          );
          break;

        case 'SWITCH_TAB_NEXT':
          onCycleWorkspaceView?.();
          audioEngine.playInterfacePing(780);
          onLogEvent?.(
            '[KEYBOARD ACTION: V] Cycled ecosystem workspace view.',
            'SYNC'
          );
          break;

        case 'CLEAR_TERMINAL_LOGS':
          onClearLogs?.();
          audioEngine.playInterfacePing(650);
          break;

        case 'TOGGLE_AUDIO_MUTE': {
          const nextMute = !isMuted;
          audioEngine.setMuted(nextMute);
          setIsMuted(nextMute);
          onLogEvent?.(
            `[KEYBOARD ACTION: M] Audio Master Output ${nextMute ? 'MUTED' : 'UNMUTED'}`,
            'INFO'
          );
          break;
        }

        case 'TOGGLE_SHORTCUTS_HELP':
          setIsHelpOpen((prev) => !prev);
          audioEngine.playInterfacePing(880);
          break;

        default:
          break;
      }
    },
    [
      notifyTrigger,
      onTriggerKineticPunch,
      onTriggerDragon9neSynthesis,
      onTriggerHarmonicSurge,
      onToggleSequencer,
      onSelectPreset,
      onTriggerDjFx,
      onCycleWorkspaceView,
      onClearLogs,
      onLogEvent,
      isMuted,
      setIsHelpOpen,
    ]
  );

  // Global keydown event listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Record currently active key for visual HUD tester
      const keyUpper = e.key.toUpperCase();
      setActiveKeys((prev) => new Set(prev).add(keyUpper));

      // Don't intercept when user is typing into input, textarea, or contentEditable
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        if (e.key === 'Escape') {
          target.blur();
        }
        return;
      }

      // 1. Kinetic Punch: 'k' or 'K'
      if (e.key === 'k' || e.key === 'K') {
        e.preventDefault();
        executeAction('KINETIC_PUNCH');
        return;
      }

      // 2. Dragon9ne Synthesis: 'd' or 'D'
      if (e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        executeAction('DRAGON9NE_SYNTHESIS');
        return;
      }

      // 3. Harmonic Surge: 's' or 'S'
      if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        executeAction('HARMONIC_SURGE');
        return;
      }

      // 4. Sequencer Play/Stop: Space
      if (e.code === 'Space') {
        e.preventDefault();
        executeAction('TOGGLE_SEQUENCER');
        return;
      }

      // 5. Number Presets: 1 to 5
      if (e.key === '1') {
        e.preventDefault();
        executeAction('PRESET_WORLDWIDE_1');
        return;
      }
      if (e.key === '2') {
        e.preventDefault();
        executeAction('PRESET_SKUNKY_TRIP');
        return;
      }
      if (e.key === '3') {
        e.preventDefault();
        executeAction('PRESET_HOP_SCOT');
        return;
      }
      if (e.key === '4') {
        e.preventDefault();
        executeAction('PRESET_ABYSSAL_SUB');
        return;
      }
      if (e.key === '5') {
        e.preventDefault();
        executeAction('PRESET_DRAGON9_OVERDRIVE');
        return;
      }

      // 6. DJ FX: T (Tape Stop), W (Vinyl Scratch), B (808 Bass), R (Solar Horn)
      if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        executeAction('TAPE_STOP_FX');
        return;
      }
      if (e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        executeAction('SCRATCH_FX');
        return;
      }
      if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        executeAction('BASS_BOMB_FX');
        return;
      }
      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        executeAction('SOLAR_BRASS_FX');
        return;
      }

      // 7. Navigation: V or Tab
      if (e.key === 'v' || e.key === 'V') {
        e.preventDefault();
        executeAction('SWITCH_TAB_NEXT');
        return;
      }

      // 8. Clear Logs: C
      if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        executeAction('CLEAR_TERMINAL_LOGS');
        return;
      }

      // 9. Mute Audio: M
      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        executeAction('TOGGLE_AUDIO_MUTE');
        return;
      }

      // 10. Help HUD: ? or H or (Cmd/Ctrl + K)
      if (
        e.key === '?' ||
        e.key === 'h' ||
        e.key === 'H' ||
        ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K'))
      ) {
        e.preventDefault();
        executeAction('TOGGLE_SHORTCUTS_HELP');
        return;
      }

      // Escape closes help modal if open
      if (e.key === 'Escape' && isHelpOpen) {
        e.preventDefault();
        setIsHelpOpen(false);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const keyUpper = e.key.toUpperCase();
      setActiveKeys((prev) => {
        const next = new Set(prev);
        next.delete(keyUpper);
        return next;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (flashTimeoutRef.current) clearTimeout(flashTimeoutRef.current);
    };
  }, [executeAction, isHelpOpen, setIsHelpOpen]);

  return {
    lastTriggered,
    activeKeys,
    isMuted,
    screenFlashColor,
    executeAction,
  };
}
