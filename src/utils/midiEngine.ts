import {
  MidiDevice,
  MidiMapping,
  MidiActivityLog,
  MidiParameterTarget,
  AvatarId,
} from '../types';

export const DEFAULT_MIDI_MAPPINGS: MidiMapping[] = [
  // Transport & Master FX
  {
    id: 'map-play-pause',
    target: 'TRANSPORT_PLAY_PAUSE',
    targetLabel: 'Master Play / Pause',
    targetCategory: 'TRANSPORT',
    description: 'Toggle 9-D Poly-Meter Funk Matrix playback',
    channel: 0,
    messageType: 'note-on',
    controlNumber: 48, // C3
    accentColor: '#ff007f',
  },
  {
    id: 'map-tempo-bpm',
    target: 'TEMPO_BPM',
    targetLabel: 'Tempo (BPM)',
    targetCategory: 'TRANSPORT',
    description: 'CC Knob mapping for 60-160 BPM',
    channel: 0,
    messageType: 'control-change',
    controlNumber: 1, // CC 1 (Modulation Wheel or Knob 1)
    minValue: 60,
    maxValue: 160,
    accentColor: '#00f3ff',
  },
  {
    id: 'map-swing-pct',
    target: 'SWING_PCT',
    targetLabel: 'Skunky Swing %',
    targetCategory: 'TRANSPORT',
    description: 'CC Knob mapping for 0-80% swing timing',
    channel: 0,
    messageType: 'control-change',
    controlNumber: 2, // CC 2 (Knob 2)
    minValue: 0,
    maxValue: 80,
    accentColor: '#ffd700',
  },
  {
    id: 'map-filter-cutoff',
    target: 'FILTER_CUTOFF',
    targetLabel: 'Master Filter Cutoff',
    targetCategory: 'TRANSPORT',
    description: 'CC Knob mapping for 400Hz - 18,000Hz analog lowpass filter',
    channel: 0,
    messageType: 'control-change',
    controlNumber: 3, // CC 3 (Knob 3)
    minValue: 400,
    maxValue: 18000,
    accentColor: '#a855f7',
  },
  {
    id: 'map-sexy-band-toggle',
    target: 'SEXY_BAND_TOGGLE',
    targetLabel: '🔥 Sexy Band Mode Toggle',
    targetCategory: 'TRANSPORT',
    description: 'Trigger fierce Game Faces on all 9 musicians',
    channel: 0,
    messageType: 'note-on',
    controlNumber: 49, // C#3
    accentColor: '#ff007f',
  },
  {
    id: 'map-randomize-groove',
    target: 'RANDOMIZE_GROOVE',
    targetLabel: 'Randomize 9-D Groove',
    targetCategory: 'TRANSPORT',
    description: 'Generate Fibonacci poly-meter sequence',
    channel: 0,
    messageType: 'note-on',
    controlNumber: 50, // D3
    accentColor: '#eab308',
  },

  // 9 AVATAR DRUM PADS / SOLO RIFFS (3x3 Grid :: General MIDI Drum Standard 36-44)
  {
    id: 'map-solo-1',
    target: 'SOLO_AVATAR_1',
    targetLabel: 'Night Fish (808 Sub-Bass)',
    targetCategory: 'AVATAR_SOLOS',
    description: 'Pad 1: Infrasonic 808 Sub Slap Riff',
    channel: 0,
    messageType: 'note-on',
    controlNumber: 36, // C1 (Standard Kick)
    avatarId: 'night-fish',
    accentColor: '#00f3ff',
  },
  {
    id: 'map-solo-2',
    target: 'SOLO_AVATAR_2',
    targetLabel: 'Leviathan Hydra (Dub Keys)',
    targetCategory: 'AVATAR_SOLOS',
    description: 'Pad 2: Oceanic Wurlitzer Dub Chords',
    channel: 0,
    messageType: 'note-on',
    controlNumber: 37, // C#1
    avatarId: 'leviathan-hydra',
    accentColor: '#0066ff',
  },
  {
    id: 'map-solo-3',
    target: 'SOLO_AVATAR_3',
    targetLabel: 'Nautilus-X (Submarine Rimshot)',
    targetCategory: 'AVATAR_SOLOS',
    description: 'Pad 3: Titanium Sonar Clave Click',
    channel: 0,
    messageType: 'note-on',
    controlNumber: 38, // D1 (Standard Snare)
    avatarId: 'nautilus-x',
    accentColor: '#00ffff',
  },
  {
    id: 'map-solo-4',
    target: 'SOLO_AVATAR_4',
    targetLabel: 'Mantis v.1 (Vinyl Turntable)',
    targetCategory: 'AVATAR_SOLOS',
    description: 'Pad 4: Paua Shell Slipmat Scratch',
    channel: 0,
    messageType: 'note-on',
    controlNumber: 39, // D#1
    avatarId: 'mantis-v1',
    accentColor: '#10b981',
  },
  {
    id: 'map-solo-5',
    target: 'SOLO_AVATAR_5',
    targetLabel: 'Viper-9 (Acid Keytar)',
    targetCategory: 'AVATAR_SOLOS',
    description: 'Pad 5: 303 Resonant Slime Lead Riff',
    channel: 0,
    messageType: 'note-on',
    controlNumber: 40, // E1
    avatarId: 'viper-9',
    accentColor: '#84cc16',
  },
  {
    id: 'map-solo-6',
    target: 'SOLO_AVATAR_6',
    targetLabel: 'Scarab Aegis (Trip-Crop Snare)',
    targetCategory: 'AVATAR_SOLOS',
    description: 'Pad 6: Gold-Plated Trap Crack',
    channel: 0,
    messageType: 'note-on',
    controlNumber: 41, // F1
    avatarId: 'scarab-aegis',
    accentColor: '#eab308',
  },
  {
    id: 'map-solo-7',
    target: 'SOLO_AVATAR_7',
    targetLabel: 'Dragon9 Core (MPC Sampler)',
    targetCategory: 'AVATAR_SOLOS',
    description: 'Pad 7: 12-Bit Grimy Boom-Bap Chop',
    channel: 0,
    messageType: 'note-on',
    controlNumber: 42, // F#1 (Closed HiHat)
    avatarId: 'dragon9-core',
    accentColor: '#ff007f',
  },
  {
    id: 'map-solo-8',
    target: 'SOLO_AVATAR_8',
    targetLabel: 'Solar Wyrm (Brass Corona)',
    targetCategory: 'AVATAR_SOLOS',
    description: 'Pad 8: 528Hz Solfeggio Horn Blast',
    channel: 0,
    messageType: 'note-on',
    controlNumber: 43, // G1
    avatarId: 'solar-wyrm',
    accentColor: '#f97316',
  },
  {
    id: 'map-solo-9',
    target: 'SOLO_AVATAR_9',
    targetLabel: 'Zero Matrix (Singularity Scratch)',
    targetCategory: 'AVATAR_SOLOS',
    description: 'Pad 9: Event-Horizon Time-Warp Cut',
    channel: 0,
    messageType: 'note-on',
    controlNumber: 44, // G#1
    avatarId: 'zero-matrix',
    accentColor: '#9333ea',
  },

  // DJ ONE-SHOT LAUNCHPAD
  {
    id: 'map-fx-tape-stop',
    target: 'FX_TAPE_STOP',
    targetLabel: 'Tape Stop FX',
    targetCategory: 'DJ_FX',
    description: 'Spin down master tape pitch',
    channel: 0,
    messageType: 'note-on',
    controlNumber: 52, // E3
    accentColor: '#d946ef',
  },
  {
    id: 'map-fx-scratch',
    target: 'FX_VINYL_SCRATCH',
    targetLabel: 'Vinyl Scratch FX',
    targetCategory: 'DJ_FX',
    description: 'Turntable chirp scratch cut',
    channel: 0,
    messageType: 'note-on',
    controlNumber: 53, // F3
    accentColor: '#10b981',
  },
  {
    id: 'map-fx-bass-drop',
    target: 'FX_BASS_DROP',
    targetLabel: '808 Sub Bomb FX',
    targetCategory: 'DJ_FX',
    description: 'Massive sub-bass pitch envelope drop',
    channel: 0,
    messageType: 'note-on',
    controlNumber: 54, // F#3
    accentColor: '#06b6d4',
  },
  {
    id: 'map-fx-vox',
    target: 'FX_D9_VOX',
    targetLabel: 'D9 Vocal Chop FX',
    targetCategory: 'DJ_FX',
    description: 'Dragon9 signature vox chop',
    channel: 0,
    messageType: 'note-on',
    controlNumber: 55, // G3
    accentColor: '#ec4899',
  },
  {
    id: 'map-fx-solar-brass',
    target: 'FX_SOLAR_BRASS',
    targetLabel: 'Solar Brass Horn FX',
    targetCategory: 'DJ_FX',
    description: '528Hz horn stab one-shot',
    channel: 0,
    messageType: 'note-on',
    controlNumber: 56, // G#3
    accentColor: '#f59e0b',
  },
];

export type MidiActionCallback = (
  target: MidiParameterTarget,
  value: number,
  normalizedValue: number,
  mapping: MidiMapping
) => void;

class MidiEngineManager {
  private midiAccess: any = null;
  private isSupported: boolean = false;
  private connectedDevices: MidiDevice[] = [];
  private mappings: MidiMapping[] = [];
  private listeners: Set<MidiActionCallback> = new Set();
  private activityListeners: Set<(log: MidiActivityLog) => void> = new Set();
  private deviceListeners: Set<(devices: MidiDevice[]) => void> = new Set();

  // Learning state
  private learningTarget: MidiParameterTarget | null = null;
  private onLearnCompletedCallback: ((mapping: MidiMapping) => void) | null = null;

  constructor() {
    this.loadMappings();
  }

  public async initMidiAccess(): Promise<{ supported: boolean; devices: MidiDevice[] }> {
    if (typeof window === 'undefined') {
      return { supported: false, devices: [] };
    }

    if (navigator.requestMIDIAccess) {
      try {
        this.midiAccess = await navigator.requestMIDIAccess({ sysex: false });
        this.isSupported = true;
        this.scanDevices();

        // Listen for device connects / disconnects
        this.midiAccess.onstatechange = () => {
          this.scanDevices();
        };

        return { supported: true, devices: this.connectedDevices };
      } catch (err) {
        console.warn('[MIDI Engine] Web MIDI Access permission denied or unavailable:', err);
        this.isSupported = false;
        return { supported: false, devices: [] };
      }
    } else {
      console.warn('[MIDI Engine] Web MIDI API not supported in this browser environment.');
      this.isSupported = false;
      return { supported: false, devices: [] };
    }
  }

  private scanDevices() {
    if (!this.midiAccess) return;
    const inputs: MidiDevice[] = [];

    const inputIter = this.midiAccess.inputs.values();
    for (const input of inputIter) {
      inputs.push({
        id: input.id,
        name: input.name || `MIDI Device ${input.id}`,
        manufacturer: input.manufacturer || 'Hardware MIDI Controller',
        state: input.state || 'connected',
        connection: input.connection || 'open',
      });

      // Attach message listener to input port
      input.onmidimessage = (event: any) => this.handleMidiMessage(event);
    }

    this.connectedDevices = inputs;
    this.deviceListeners.forEach((fn) => fn(this.connectedDevices));
  }

  public handleMidiMessage(event: any) {
    const data = event.data;
    if (!data || data.length < 2) return;

    const statusByte = data[0];
    const channel = (statusByte & 0x0f) + 1; // 1 - 16
    const command = statusByte >> 4; // 8 = note off, 9 = note on, 11 (0xB) = CC

    let messageType: 'note-on' | 'control-change' | 'note-off' | null = null;
    let controlNumber = data[1];
    let value = data[2] !== undefined ? data[2] : 0;

    if (command === 9) {
      messageType = value > 0 ? 'note-on' : 'note-off';
    } else if (command === 8) {
      messageType = 'note-off';
    } else if (command === 11) {
      messageType = 'control-change';
    }

    if (!messageType || messageType === 'note-off') return;

    // Log Activity
    const activityLog: MidiActivityLog = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      timestamp: Date.now(),
      channel,
      type: messageType === 'note-on' ? 'Note On' : 'Control Change',
      controlNumber,
      value,
    };

    // If in Learn Mode, bind this message to target!
    if (this.learningTarget) {
      this.completeLearn(channel, messageType, controlNumber);
      activityLog.mappedTarget = `[BOUND TO: ${this.learningTarget}]`;
      this.activityListeners.forEach((fn) => fn(activityLog));
      return;
    }

    // Match mapping
    const matched = this.mappings.find((m) => {
      const channelMatches = m.channel === 0 || m.channel === channel;
      const typeMatches = m.messageType === messageType;
      const controlMatches = m.controlNumber === controlNumber;
      return channelMatches && typeMatches && controlMatches;
    });

    if (matched) {
      activityLog.mappedTarget = matched.targetLabel;

      let normalized = value / 127;
      let calculatedVal = value;

      if (matched.minValue !== undefined && matched.maxValue !== undefined) {
        calculatedVal = matched.minValue + normalized * (matched.maxValue - matched.minValue);
      }

      this.listeners.forEach((callback) => {
        callback(matched.target, calculatedVal, normalized, matched);
      });
    }

    this.activityListeners.forEach((fn) => fn(activityLog));
  }

  // Virtual MIDI Controller Dispatcher (Simulates hardware MIDI in browser)
  public triggerVirtualMidi(
    channel: number,
    messageType: 'note-on' | 'control-change',
    controlNumber: number,
    value: number = 127
  ) {
    const statusByte = messageType === 'note-on' ? 0x90 | (channel - 1) : 0xb0 | (channel - 1);
    const mockEvent = {
      data: new Uint8Array([statusByte, controlNumber, value]),
    };
    this.handleMidiMessage(mockEvent);
  }

  // MIDI Learn Start & Complete
  public startLearn(
    target: MidiParameterTarget,
    onCompleted?: (mapping: MidiMapping) => void
  ) {
    this.learningTarget = target;
    this.onLearnCompletedCallback = onCompleted || null;
  }

  public cancelLearn() {
    this.learningTarget = null;
    this.onLearnCompletedCallback = null;
  }

  public getLearningTarget(): MidiParameterTarget | null {
    return this.learningTarget;
  }

  private completeLearn(
    channel: number,
    messageType: 'note-on' | 'control-change',
    controlNumber: number
  ) {
    if (!this.learningTarget) return;

    const target = this.learningTarget;
    let updatedMapping: MidiMapping | null = null;

    this.mappings = this.mappings.map((m) => {
      if (m.target === target) {
        updatedMapping = {
          ...m,
          channel: 0, // Match any or specific
          messageType,
          controlNumber,
        };
        return updatedMapping;
      }
      return m;
    });

    this.saveMappings();
    if (updatedMapping && this.onLearnCompletedCallback) {
      this.onLearnCompletedCallback(updatedMapping);
    }
    this.learningTarget = null;
    this.onLearnCompletedCallback = null;
  }

  // Mapping Persistence & Preset Loading
  public getMappings(): MidiMapping[] {
    return this.mappings;
  }

  public updateMapping(updated: MidiMapping) {
    this.mappings = this.mappings.map((m) => (m.id === updated.id ? updated : m));
    this.saveMappings();
  }

  public resetToDefaultMappings() {
    this.mappings = [...DEFAULT_MIDI_MAPPINGS];
    this.saveMappings();
  }

  public loadHardwarePreset(presetName: 'DRAGON9NE_3X3' | 'AKAI_MPK_MINI' | 'NOVATION_LAUNCHPAD' | 'KORG_NANOKONTROL') {
    switch (presetName) {
      case 'DRAGON9NE_3X3':
        this.resetToDefaultMappings();
        break;

      case 'AKAI_MPK_MINI':
        this.mappings = DEFAULT_MIDI_MAPPINGS.map((m) => {
          // Pads 1-8 on Akai MPK are typically Notes 36-43 (Pad Bank A)
          if (m.targetCategory === 'AVATAR_SOLOS') {
            const index = ['night-fish', 'leviathan-hydra', 'nautilus-x', 'mantis-v1', 'viper-9', 'scarab-aegis', 'dragon9-core', 'solar-wyrm', 'zero-matrix'].indexOf(m.avatarId || '');
            return { ...m, controlNumber: 36 + (index % 16), messageType: 'note-on' };
          }
          // Knobs K1-K8 CC 70-77
          if (m.target === 'TEMPO_BPM') return { ...m, controlNumber: 70, messageType: 'control-change' };
          if (m.target === 'SWING_PCT') return { ...m, controlNumber: 71, messageType: 'control-change' };
          if (m.target === 'FILTER_CUTOFF') return { ...m, controlNumber: 72, messageType: 'control-change' };
          return m;
        });
        this.saveMappings();
        break;

      case 'NOVATION_LAUNCHPAD':
        // Grid buttons Notes 64-72
        this.mappings = DEFAULT_MIDI_MAPPINGS.map((m) => {
          if (m.targetCategory === 'AVATAR_SOLOS') {
            const index = ['night-fish', 'leviathan-hydra', 'nautilus-x', 'mantis-v1', 'viper-9', 'scarab-aegis', 'dragon9-core', 'solar-wyrm', 'zero-matrix'].indexOf(m.avatarId || '');
            return { ...m, controlNumber: 64 + index, messageType: 'note-on' };
          }
          if (m.target === 'TRANSPORT_PLAY_PAUSE') return { ...m, controlNumber: 89, messageType: 'control-change' };
          return m;
        });
        this.saveMappings();
        break;

      case 'KORG_NANOKONTROL':
        // Faders CC 0-8, Knobs CC 16-24
        this.mappings = DEFAULT_MIDI_MAPPINGS.map((m) => {
          if (m.target === 'TEMPO_BPM') return { ...m, controlNumber: 16, messageType: 'control-change' };
          if (m.target === 'SWING_PCT') return { ...m, controlNumber: 17, messageType: 'control-change' };
          if (m.target === 'FILTER_CUTOFF') return { ...m, controlNumber: 18, messageType: 'control-change' };
          if (m.target === 'TRANSPORT_PLAY_PAUSE') return { ...m, controlNumber: 41, messageType: 'control-change' };
          return m;
        });
        this.saveMappings();
        break;
    }
  }

  private loadMappings() {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('dragon9ne_midi_mappings_v2');
        if (saved) {
          this.mappings = JSON.parse(saved);
          return;
        }
      } catch (e) {
        console.warn('Failed to parse saved MIDI mappings, using defaults.');
      }
    }
    this.mappings = [...DEFAULT_MIDI_MAPPINGS];
  }

  private saveMappings() {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('dragon9ne_midi_mappings_v2', JSON.stringify(this.mappings));
      } catch (e) {
        console.error('Failed to save MIDI mappings to localStorage:', e);
      }
    }
  }

  // Listener registrations
  public addActionListener(callback: MidiActionCallback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  public addActivityListener(callback: (log: MidiActivityLog) => void) {
    this.activityListeners.add(callback);
    return () => this.activityListeners.delete(callback);
  }

  public addDeviceListener(callback: (devices: MidiDevice[]) => void) {
    this.deviceListeners.add(callback);
    return () => this.deviceListeners.delete(callback);
  }

  public getConnectedDevices(): MidiDevice[] {
    return this.connectedDevices;
  }

  public getIsSupported(): boolean {
    return this.isSupported;
  }
}

export const midiEngine = new MidiEngineManager();
