import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Sparkles,
  Flame,
  Zap,
  Glasses,
  Sliders,
  Palette,
  Shuffle,
  Check,
  Music,
  Radio,
  Eye,
  Smile,
  Shield,
  Layers,
  Wand2
} from 'lucide-react';
import {
  AvatarData,
  AvatarId,
  GameFaceStyle,
  InstrumentSkin,
  StageAura,
  AvatarVisualCustomization,
} from '../types';
import { CartoonMusicianRig } from './CartoonMusicianRig';
import { audioEngine } from '../utils/audioSynthesizer';

interface AvatarVisualEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  avatars: AvatarData[];
  onUpdateAvatarCustomization: (avatarId: AvatarId, customization: AvatarVisualCustomization) => void;
  onBatchApplyCustomization: (customization: Partial<AvatarVisualCustomization>) => void;
  onLogEvent?: (
    message: string,
    level: 'INFO' | 'SYNC' | 'KINETIC' | 'WARN' | 'OVERDRIVE' | 'AUDIO',
    avatarId?: AvatarId
  ) => void;
}

const GAME_FACE_OPTIONS: { id: GameFaceStyle; label: string; icon: string; description: string; color: string }[] = [
  {
    id: 'SEXY_FIERCE',
    label: '🔥 SEXY FIERCE',
    icon: '🔥',
    description: 'Glowing predator slit eyes, laser smirk, hot chromatic stage sweat shine',
    color: '#ff007f',
  },
  {
    id: 'CYBER_SHADES',
    label: '🕶️ CYBER SHADES',
    icon: '🕶️',
    description: 'Holographic cyberpunk visor, wrap-around neon sunglasses with scrolling LED equalizer',
    color: '#00f3ff',
  },
  {
    id: 'WAR_PAINT',
    label: '⚡ WAR PAINT',
    icon: '⚡',
    description: 'Bioluminescent neon tribal stripes and tactical combat cheek glow',
    color: '#39ff14',
  },
  {
    id: 'BEAST_HYPER',
    label: '💀 BEAST OVERDRIVE',
    icon: '💀',
    description: 'Blazing dragon horns, fire eyes, lightning arcs, and kinetic fangs',
    color: '#f97316',
  },
  {
    id: 'CALM_GROOVER',
    label: '😎 CALM GROOVER',
    icon: '😎',
    description: 'Gold-rim aviators, chill pocket groove grin, backstage VIP chain',
    color: '#38bdf8',
  },
];

const INSTRUMENT_SKIN_OPTIONS: { id: InstrumentSkin; label: string; color: string; desc: string }[] = [
  { id: 'NEON_HOLOGRAM', label: 'NEON HOLOGRAM', color: '#00f3ff', desc: 'Pulsing laser wireframes' },
  { id: 'GOLD_TITANIUM', label: '24K GOLD TITANIUM', color: '#ffd700', desc: 'Solid brushed gold with diamond inlays' },
  { id: 'CHROME_OBSIDIAN', label: 'CHROME OBSIDIAN', color: '#94a3b8', desc: 'Iridescent oil-slick carbon fiber' },
  { id: 'ACID_TOXIC', label: 'ACID TOXIC', color: '#39ff14', desc: 'Radioactive green plasma fluids' },
  { id: 'HYPER_PINK', label: 'HYPER PINK SYNTH', color: '#ff007f', desc: 'Hot magenta 80s arcade glitter' },
];

const STAGE_AURA_OPTIONS: { id: StageAura; label: string; icon: string; color: string }[] = [
  { id: 'LASER_SHOW', label: 'LASER SHOW', icon: '✨', color: '#00f3ff' },
  { id: 'SMOKE_VOLCANO', label: 'PYRO SMOKE', icon: '🌋', color: '#f97316' },
  { id: 'SPARK_CASCADE', label: 'SPARK CASCADE', icon: '⚡', color: '#ffd700' },
  { id: 'DISCO_SINGULARITY', label: 'SINGULARITY ORB', icon: '🔮', color: '#a855f7' },
  { id: 'LIGHTNING_STRIKE', label: 'TESLA LIGHTNING', icon: '🌩️', color: '#38bdf8' },
];

export const AvatarVisualEditorModal: React.FC<AvatarVisualEditorModalProps> = ({
  isOpen,
  onClose,
  avatars,
  onUpdateAvatarCustomization,
  onBatchApplyCustomization,
  onLogEvent,
}) => {
  const [selectedAvatarId, setSelectedAvatarId] = useState<AvatarId>('night-fish');
  const selectedAvatar = avatars.find((a) => a.id === selectedAvatarId) || avatars[0];

  // Active avatar custom settings
  const currentCustom = selectedAvatar.cartoonMusician.visualCustomization || {
    gameFace: 'SEXY_FIERCE',
    instrumentSkin: 'NEON_HOLOGRAM',
    stageAura: 'LASER_SHOW',
    headbangIntensity: 3,
    customComicBubble: selectedAvatar.cartoonMusician.comicBubble,
  };

  const handleUpdateField = <K extends keyof AvatarVisualCustomization>(
    field: K,
    value: AvatarVisualCustomization[K]
  ) => {
    const updated: AvatarVisualCustomization = {
      ...currentCustom,
      [field]: value,
    };
    onUpdateAvatarCustomization(selectedAvatar.id, updated);
    audioEngine.playInterfacePing(980);
  };

  const handleApplyToAllBand = () => {
    onBatchApplyCustomization({
      gameFace: currentCustom.gameFace,
      instrumentSkin: currentCustom.instrumentSkin,
      stageAura: currentCustom.stageAura,
      headbangIntensity: currentCustom.headbangIntensity,
    });
    audioEngine.playTriadSynergy(3);
    onLogEvent?.(
      `[BAND VISUAL UNIFICATION] Applied "${currentCustom.gameFace}" Game Face & ${currentCustom.instrumentSkin} skin to all 9 band members!`,
      'OVERDRIVE'
    );
  };

  const handleRandomizeBand = () => {
    const gameFaces: GameFaceStyle[] = ['SEXY_FIERCE', 'CYBER_SHADES', 'WAR_PAINT', 'BEAST_HYPER', 'CALM_GROOVER'];
    const skins: InstrumentSkin[] = ['NEON_HOLOGRAM', 'GOLD_TITANIUM', 'CHROME_OBSIDIAN', 'ACID_TOXIC', 'HYPER_PINK'];
    const auras: StageAura[] = ['LASER_SHOW', 'SMOKE_VOLCANO', 'SPARK_CASCADE', 'DISCO_SINGULARITY', 'LIGHTNING_STRIKE'];

    avatars.forEach((av) => {
      const randFace = gameFaces[Math.floor(Math.random() * gameFaces.length)];
      const randSkin = skins[Math.floor(Math.random() * skins.length)];
      const randAura = auras[Math.floor(Math.random() * auras.length)];
      const randHeadbang = Math.floor(Math.random() * 4) + 2;

      onUpdateAvatarCustomization(av.id, {
        gameFace: randFace,
        instrumentSkin: randSkin,
        stageAura: randAura,
        headbangIntensity: randHeadbang,
        customComicBubble: av.cartoonMusician.comicBubble,
      });
    });

    audioEngine.playDragon9neAllCoreSynthesis();
    onLogEvent?.(
      '[BAND RANDOMIZER] Shuffled high-fashion Game Faces, instruments, and neon auras across all 9 musicians!',
      'SYNC'
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="w-full max-w-5xl max-h-[92vh] flex flex-col bg-slate-950 border border-pink-500/40 rounded-3xl shadow-[0_0_60px_rgba(255,0,127,0.25)] overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-pink-500/20 bg-slate-900/80 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-pink-500/20 border border-pink-400/50 flex items-center justify-center text-pink-300 shadow-[0_0_15px_rgba(255,0,127,0.4)]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-pink-500/20 text-pink-300 border border-pink-500/40">
                  BAND VISUAL & GAME FACE STUDIO
                </span>
                <span className="text-xs font-mono text-cyan-300 font-bold">
                  9 CARTOON RIGS
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black font-display text-white mt-0.5">
                AVATAR VISUAL CUSTOMIZER & SEXY GAME FACE CONTROLLER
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

        {/* 9-Avatar Selection Strip */}
        <div className="px-6 py-3 bg-slate-950/90 border-b border-cyan-500/10 flex items-center gap-2 overflow-x-auto select-none">
          <span className="text-[11px] font-mono text-slate-400 font-bold whitespace-nowrap mr-1">
            SELECT BAND MEMBER:
          </span>
          {avatars.map((avatar) => {
            const isSelected = avatar.id === selectedAvatarId;
            const custom = avatar.cartoonMusician.visualCustomization;
            return (
              <button
                key={avatar.id}
                onClick={() => setSelectedAvatarId(avatar.id)}
                className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap border ${
                  isSelected
                    ? 'bg-gradient-to-r from-pink-600 to-cyan-600 text-white border-white shadow-[0_0_12px_rgba(255,0,127,0.5)]'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border-slate-800'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: avatar.accentColor }}
                />
                <span>0{avatar.matrixSlot} {avatar.name}</span>
                {custom?.gameFace && (
                  <span className="text-[10px] px-1 rounded bg-black/40 text-yellow-300">
                    {custom.gameFace === 'SEXY_FIERCE' ? '🔥' : custom.gameFace === 'CYBER_SHADES' ? '🕶️' : custom.gameFace === 'BEAST_HYPER' ? '💀' : '⚡'}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Main Editor Body: 2 Columns (Left: Live Avatar Preview, Right: Visual Controls) */}
        <div className="p-6 overflow-y-auto max-h-[65vh] grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Live Character Rig Preview */}
          <div className="lg:col-span-5 flex flex-col items-center justify-between p-5 rounded-2xl bg-slate-900/50 border border-cyan-500/30 space-y-4">
            <div className="w-full flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-cyan-300">
                LIVE STAGE PREVIEW: {selectedAvatar.codename}
              </span>
              <span
                className="px-2 py-0.5 rounded text-[10px] font-mono font-black"
                style={{
                  backgroundColor: `${selectedAvatar.accentColor}22`,
                  color: selectedAvatar.accentColor,
                  border: `1px solid ${selectedAvatar.accentColor}55`,
                }}
              >
                SLOT 0{selectedAvatar.matrixSlot}
              </span>
            </div>

            {/* Live Interactive Cartoon Rig Component */}
            <div className="w-full max-w-sm">
              <CartoonMusicianRig
                avatarId={selectedAvatar.id}
                name={selectedAvatar.name}
                codename={selectedAvatar.codename}
                accentColor={selectedAvatar.accentColor}
                secondaryColor={selectedAvatar.secondaryColor}
                cartoonMusician={{
                  ...selectedAvatar.cartoonMusician,
                  visualCustomization: currentCustom,
                  comicBubble: currentCustom.customComicBubble || selectedAvatar.cartoonMusician.comicBubble,
                }}
                isActiveStep={true}
                isPlaying={true}
                sexyBandMode={true}
                onTriggerSolo={() => {
                  audioEngine.playAvatarMusicianHit(selectedAvatar.id);
                }}
              />
            </div>

            {/* Quick Summary Pill */}
            <div className="w-full p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs font-mono space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">GAME FACE:</span>
                <span className="text-pink-300 font-bold">{currentCustom.gameFace}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">INSTRUMENT SKIN:</span>
                <span className="text-cyan-300 font-bold">{currentCustom.instrumentSkin}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">STAGE AURA:</span>
                <span className="text-yellow-300 font-bold">{currentCustom.stageAura}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Customization Controls */}
          <div className="lg:col-span-7 space-y-5">
            {/* 1. Game Face Selector */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono font-bold text-slate-200 flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-pink-400" />
                  <span>GAME FACE EXPRESSION / BAND MODE</span>
                </label>
                <span className="text-[10px] font-mono text-pink-400 font-bold">
                  SEXY STAGE CONFIDENCE
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {GAME_FACE_OPTIONS.map((face) => {
                  const isSelected = currentCustom.gameFace === face.id;
                  return (
                    <button
                      key={face.id}
                      onClick={() => handleUpdateField('gameFace', face.id)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between select-none ${
                        isSelected
                          ? 'bg-pink-950/70 border-pink-400 shadow-[0_0_15px_rgba(255,0,127,0.35)]'
                          : 'bg-slate-900/60 hover:bg-slate-900 border-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold font-display text-white">
                          {face.label}
                        </span>
                        {isSelected && <Check className="w-4 h-4 text-pink-400" />}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                        {face.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Instrument Rig Skin */}
            <div className="space-y-2">
              <label className="text-xs font-mono font-bold text-slate-200 flex items-center gap-1.5">
                <Music className="w-4 h-4 text-cyan-400" />
                <span>INSTRUMENT & RIG MATERIAL SKIN</span>
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {INSTRUMENT_SKIN_OPTIONS.map((skin) => {
                  const isSelected = currentCustom.instrumentSkin === skin.id;
                  return (
                    <button
                      key={skin.id}
                      onClick={() => handleUpdateField('instrumentSkin', skin.id)}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer select-none ${
                        isSelected
                          ? 'bg-cyan-950/70 border-cyan-400 shadow-[0_0_12px_rgba(0,243,255,0.3)]'
                          : 'bg-slate-900/60 hover:bg-slate-900 border-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: skin.color }}
                        />
                        <span className="text-[11px] font-mono font-bold text-white truncate">
                          {skin.label}
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-400 truncate mt-0.5">
                        {skin.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Stage Aura & Special FX */}
            <div className="space-y-2">
              <label className="text-xs font-mono font-bold text-slate-200 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span>STAGE LIGHTING & PYRO AURA</span>
              </label>

              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {STAGE_AURA_OPTIONS.map((aura) => {
                  const isSelected = currentCustom.stageAura === aura.id;
                  return (
                    <button
                      key={aura.id}
                      onClick={() => handleUpdateField('stageAura', aura.id)}
                      className={`p-2 rounded-xl border text-center transition-all cursor-pointer select-none ${
                        isSelected
                          ? 'bg-yellow-950/60 border-yellow-400 text-yellow-200 shadow-[0_0_10px_rgba(234,179,8,0.3)]'
                          : 'bg-slate-900/60 hover:bg-slate-900 text-slate-400 border-slate-800'
                      }`}
                    >
                      <div className="text-base">{aura.icon}</div>
                      <div className="text-[10px] font-mono font-bold truncate mt-0.5">
                        {aura.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Headbanging & Groove Intensity Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-300 font-bold">GROOVE & HEADBANG INTENSITY:</span>
                <span className="text-pink-400 font-bold">LEVEL {currentCustom.headbangIntensity} / 5</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={currentCustom.headbangIntensity}
                onChange={(e) => handleUpdateField('headbangIntensity', Number(e.target.value))}
                className="w-full accent-pink-500 cursor-pointer h-2 bg-slate-900 rounded-lg"
              />
            </div>

            {/* 5. Custom Comic Action Sound Bubble Text */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold text-slate-200">
                CUSTOM COMIC ACTION SOUND BUBBLE:
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={currentCustom.customComicBubble}
                  onChange={(e) => handleUpdateField('customComicBubble', e.target.value)}
                  placeholder="e.g. *SLAP-808!*, *STORCH-BITE!*"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-cyan-500/30 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
                <button
                  onClick={() => handleUpdateField('customComicBubble', selectedAvatar.cartoonMusician.comicBubble)}
                  className="px-3 py-2 rounded-xl bg-slate-800 text-xs font-mono font-bold text-slate-300 hover:text-white cursor-pointer whitespace-nowrap"
                >
                  RESET
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Global Batch Controls Footer */}
        <div className="px-6 py-4 bg-slate-900/90 border-t border-pink-500/20 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleApplyToAllBand}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 hover:brightness-110 text-white text-xs font-mono font-black flex items-center gap-2 transition-all cursor-pointer shadow-md active:scale-95"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>APPLY THIS GAME FACE TO ALL 9 BAND MEMBERS</span>
            </button>

            <button
              onClick={handleRandomizeBand}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer active:scale-95 border border-cyan-500/30"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>🎲 RANDOMIZE SEXY BAND STYLING</span>
            </button>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-pink-500 text-slate-950 text-xs font-mono font-black flex items-center gap-2 transition-all cursor-pointer hover:brightness-110 shadow-lg"
          >
            <Check className="w-4 h-4" />
            <span>SAVE & RETURN TO BEAT MATRIX</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
