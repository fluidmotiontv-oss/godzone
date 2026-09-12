import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, Sparkles, Zap, Flame, Radio, Edit3, Glasses, Eye, Shield } from 'lucide-react';
import { AvatarId, CartoonMusician, GameFaceStyle, InstrumentSkin, StageAura } from '../types';

interface CartoonMusicianRigProps {
  avatarId: AvatarId;
  name: string;
  codename: string;
  accentColor: string;
  secondaryColor: string;
  cartoonMusician: CartoonMusician;
  isActiveStep: boolean;
  isPlaying: boolean;
  sexyBandMode?: boolean;
  onTriggerSolo: () => void;
  onOpenVisualEditor?: () => void;
}

export const CartoonMusicianRig: React.FC<CartoonMusicianRigProps> = ({
  avatarId,
  name,
  codename,
  accentColor,
  secondaryColor,
  cartoonMusician,
  isActiveStep,
  isPlaying,
  sexyBandMode = false,
  onTriggerSolo,
  onOpenVisualEditor,
}) => {
  const customization = cartoonMusician.visualCustomization;
  const activeGameFace: GameFaceStyle = sexyBandMode
    ? (customization?.gameFace || 'SEXY_FIERCE')
    : (customization?.gameFace || 'CALM_GROOVER');

  const activeSkin: InstrumentSkin = customization?.instrumentSkin || 'NEON_HOLOGRAM';
  const activeAura: StageAura = customization?.stageAura || 'LASER_SHOW';
  const headbangIntensity = customization?.headbangIntensity || 3;
  const comicBubbleText = customization?.customComicBubble || cartoonMusician.comicBubble;

  // Determine skin colors
  const skinStroke =
    activeSkin === 'GOLD_TITANIUM'
      ? '#ffd700'
      : activeSkin === 'CHROME_OBSIDIAN'
      ? '#e2e8f0'
      : activeSkin === 'ACID_TOXIC'
      ? '#39ff14'
      : activeSkin === 'HYPER_PINK'
      ? '#ff007f'
      : accentColor;

  return (
    <div
      id={`cartoon-musician-card-${avatarId}`}
      className={`relative w-full rounded-2xl p-4 transition-all duration-200 border flex flex-col justify-between overflow-hidden select-none group ${
        isActiveStep
          ? 'bg-slate-900/95 border-pink-400 shadow-[0_0_30px_rgba(255,0,127,0.5)] scale-[1.02]'
          : sexyBandMode
          ? 'bg-slate-950/90 border-pink-500/30 hover:border-pink-400 shadow-[0_0_15px_rgba(255,0,127,0.15)]'
          : 'bg-slate-950/80 border-cyan-500/20 hover:border-cyan-400/50'
      }`}
    >
      {/* Background Animated Stage Aura / Lasers */}
      {sexyBandMode && (
        <div className="absolute inset-0 pointer-events-none opacity-40 overflow-hidden">
          {activeAura === 'LASER_SHOW' && (
            <motion.div
              className="absolute -top-10 left-1/2 w-48 h-48 bg-cyan-500/30 rounded-full blur-2xl"
              animate={{ x: [-40, 40, -40], opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
          {activeAura === 'SMOKE_VOLCANO' && (
            <motion.div
              className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-orange-600/30 to-transparent blur-lg"
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}
          {activeAura === 'SPARK_CASCADE' && (
            <motion.div
              className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-yellow-400/20 to-transparent"
              animate={{ opacity: [0.2, 0.6, 0.2] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          )}
        </div>
      )}

      {/* Background Step Flash */}
      {isActiveStep && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-pink-600/25 via-yellow-400/15 to-cyan-400/25 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.4, 0.8, 0.3] }}
          transition={{ duration: 0.22 }}
        />
      )}

      {/* Top Banner: Musician Role & Game Face Tag */}
      <div className="flex items-start justify-between gap-2 z-10">
        <div>
          <div className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: skinStroke }}
            />
            <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-300">
              {codename}
            </span>
            {sexyBandMode && (
              <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-black bg-pink-500/20 text-pink-300 border border-pink-500/40">
                {activeGameFace === 'SEXY_FIERCE' ? '🔥 FIERCE' : activeGameFace === 'CYBER_SHADES' ? '🕶️ SHADES' : activeGameFace === 'BEAST_HYPER' ? '💀 OVERDRIVE' : activeGameFace === 'WAR_PAINT' ? '⚡ WAR' : '😎 GROOVE'}
              </span>
            )}
          </div>
          <h4 className="text-base font-bold font-display text-white mt-0.5 tracking-wide flex items-center gap-1.5">
            <span>{name}</span>
          </h4>
        </div>

        {/* Dynamic Comic Action Sound Bubble */}
        <AnimatePresence>
          {isActiveStep && (
            <motion.div
              initial={{ scale: 0.5, y: 10, opacity: 0 }}
              animate={{ scale: 1.15, y: -4, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
              className="px-2.5 py-1 rounded-lg font-black font-display text-[11px] uppercase tracking-wider text-slate-950 shadow-[0_0_15px_rgba(255,255,255,0.7)] border-2 border-white"
              style={{
                background: `linear-gradient(135deg, ${accentColor}, ${secondaryColor})`,
              }}
            >
              {comicBubbleText}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Center Cartoon Smart Object Stage & Instrument Rig */}
      <div className="relative my-3 w-full h-40 flex items-center justify-center overflow-hidden rounded-xl bg-slate-950/90 border border-slate-800">
        {/* Floating Musical Notes when active */}
        {isActiveStep && (
          <div className="absolute inset-0 pointer-events-none">
            {[1, 2, 3].map((n) => (
              <motion.span
                key={n}
                className="absolute text-sm font-bold text-yellow-300 drop-shadow-[0_0_8px_#ffd700]"
                style={{
                  left: `${25 + n * 22}%`,
                  bottom: '20%',
                }}
                initial={{ y: 0, opacity: 1, scale: 0.8 }}
                animate={{ y: -65, opacity: 0, scale: 1.4, x: (n % 2 === 0 ? 1 : -1) * 18 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
              >
                {n === 1 ? '♪' : n === 2 ? '♫' : '⚡'}
              </motion.span>
            ))}
          </div>
        )}

        {/* Headbanging & Grooving Animated Character Body Rig */}
        <motion.div
          className="relative w-32 h-32 flex items-center justify-center"
          animate={{
            y: isActiveStep
              ? [0, -6 * headbangIntensity, 2 * headbangIntensity, 0]
              : isPlaying
              ? [0, -2 * headbangIntensity, 0]
              : 0,
            rotate: isActiveStep
              ? [0, -3 * headbangIntensity, 3 * headbangIntensity, 0]
              : isPlaying
              ? [0, -1.2 * headbangIntensity, 1.2 * headbangIntensity, 0]
              : 0,
            scale: isActiveStep ? 1.14 : isPlaying ? 1.03 : 1.0,
          }}
          transition={{
            duration: isActiveStep ? 0.2 : 0.55,
            repeat: isPlaying ? Infinity : 0,
            ease: 'easeInOut',
          }}
        >
          {/* 1. NIGHT FISH - 808 BASS RIG */}
          {avatarId === 'night-fish' && (
            <svg viewBox="0 0 160 160" className="w-full h-full filter drop-shadow-[0_0_14px_#00f3ff]">
              <ellipse cx="80" cy="80" rx="45" ry="32" fill="#0c233c" stroke={skinStroke} strokeWidth="3" />
              {/* Game Face Layer */}
              {activeGameFace === 'CYBER_SHADES' ? (
                <rect x="92" y="65" width="28" height="14" rx="3" fill="#00f3ff" stroke="#ffffff" strokeWidth="1.5" />
              ) : activeGameFace === 'WAR_PAINT' ? (
                <>
                  <line x1="90" y1="78" x2="115" y2="85" stroke="#39ff14" strokeWidth="2.5" />
                  <circle cx="105" cy="72" r="8" fill="#030712" stroke="#39ff14" strokeWidth="2" />
                  <circle cx="107" cy="71" r="3" fill="#39ff14" />
                </>
              ) : activeGameFace === 'BEAST_HYPER' ? (
                <>
                  <polygon points="70,48 60,30 80,42" fill="#ffd700" />
                  <circle cx="105" cy="72" r="9" fill="#ff0000" stroke="#ffd700" strokeWidth="2.5" />
                  <circle cx="107" cy="71" r="4" fill="#ffffff" />
                </>
              ) : (
                <>
                  <circle cx="105" cy="72" r="10" fill="#030712" stroke="#ff007f" strokeWidth="2.5" />
                  <circle cx="107" cy="71" r="4" fill="#00f3ff" />
                </>
              )}
              {/* Angler Lure */}
              <path d="M 95 50 Q 120 20 130 15" fill="none" stroke={skinStroke} strokeWidth="2.5" />
              <circle cx="130" cy="15" r="6" fill="#ff007f" className="animate-ping" />
              {/* Slap Bass */}
              <rect x="40" y="85" width="75" height="12" rx="4" fill={skinStroke} transform="rotate(-25 40 85)" stroke="#ffffff" strokeWidth="2" />
              <circle cx="48" cy="88" r="14" fill="#00f3ff" opacity="0.8" />
              <line x1="45" y1="88" x2="115" y2="55" stroke="#ffffff" strokeWidth="1.5" />
            </svg>
          )}

          {/* 2. LEVIATHAN HYDRA - DUB ORGAN KEYBOARD RIG */}
          {avatarId === 'leviathan-hydra' && (
            <svg viewBox="0 0 160 160" className="w-full h-full filter drop-shadow-[0_0_14px_#00d2ff]">
              <path d="M 50 85 Q 80 40 110 85 Q 120 115 80 115 Q 40 115 50 85 Z" fill="#240046" stroke={skinStroke} strokeWidth="3" />
              {/* Game Face Eyes */}
              {activeGameFace === 'CYBER_SHADES' ? (
                <rect x="62" y="70" width="36" height="10" rx="3" fill="#00f3ff" stroke="#ffffff" strokeWidth="1.5" />
              ) : (
                <>
                  <circle cx="70" cy="75" r="5" fill="#00f3ff" />
                  <circle cx="90" cy="75" r="5" fill="#00f3ff" />
                </>
              )}
              <rect x="35" y="105" width="90" height="18" rx="4" fill="#030712" stroke={skinStroke} strokeWidth="2" />
              {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
                <rect key={k} x={42 + k * 10} y="107" width="7" height="14" fill={k % 2 === 0 ? skinStroke : '#ffffff'} />
              ))}
            </svg>
          )}

          {/* 3. NAUTILUS-X - FIBONACCI PERCUSSION ROTOR */}
          {avatarId === 'nautilus-x' && (
            <svg viewBox="0 0 160 160" className="w-full h-full filter drop-shadow-[0_0_14px_#ffd700]">
              <circle cx="80" cy="80" r="50" fill="#0c1f24" stroke={skinStroke} strokeWidth="3" />
              <path d="M 80 80 Q 110 80 110 110 Q 110 130 80 130 Q 45 130 45 80 Q 45 35 90 35 Q 135 35 135 95" fill="none" stroke={skinStroke} strokeWidth="3.5" />
              <line x1="35" y1="120" x2="80" y2="80" stroke="#00f3ff" strokeWidth="3" strokeLinecap="round" />
              <line x1="125" y1="120" x2="80" y2="80" stroke="#00f3ff" strokeWidth="3" strokeLinecap="round" />
              <circle cx="80" cy="80" r="16" fill={skinStroke} />
            </svg>
          )}

          {/* 4. MANTIS V.1 - PAUA TURNTABLE VINYL RIG */}
          {avatarId === 'mantis-v1' && (
            <svg viewBox="0 0 160 160" className="w-full h-full filter drop-shadow-[0_0_14px_#38ef7d]">
              <polygon points="80,30 105,65 55,65" fill="#0d2e26" stroke={skinStroke} strokeWidth="2.5" />
              {activeGameFace === 'CYBER_SHADES' ? (
                <polygon points="60,48 100,48 90,56 70,56" fill="#00f3ff" />
              ) : (
                <>
                  <circle cx="65" cy="50" r="6" fill="#ff007f" />
                  <circle cx="95" cy="50" r="6" fill="#ff007f" />
                </>
              )}
              <circle cx="50" cy="105" r="24" fill="#030712" stroke={skinStroke} strokeWidth="2" />
              <circle cx="50" cy="105" r="10" fill="#38ef7d" />
              <circle cx="110" cy="105" r="24" fill="#030712" stroke={skinStroke} strokeWidth="2" />
              <circle cx="110" cy="105" r="10" fill="#38ef7d" />
            </svg>
          )}

          {/* 5. VIPER-9 - ACID KEYTAR LEAD */}
          {avatarId === 'viper-9' && (
            <svg viewBox="0 0 160 160" className="w-full h-full filter drop-shadow-[0_0_14px_#39ff14]">
              <path d="M 30 120 Q 60 70 80 100 Q 110 130 130 70 Q 140 40 100 40" fill="none" stroke={skinStroke} strokeWidth="4" strokeLinecap="round" />
              <circle cx="100" cy="40" r="12" fill="#0d2e10" stroke={skinStroke} strokeWidth="2" />
              <circle cx="96" cy="38" r="3" fill="#00f3ff" />
              <circle cx="104" cy="38" r="3" fill="#00f3ff" />
              <rect x="45" y="80" width="70" height="16" rx="3" fill="#030712" stroke={skinStroke} strokeWidth="2" transform="rotate(-15 45 80)" />
              <line x1="50" y1="85" x2="105" y2="70" stroke="#ffffff" strokeWidth="2" />
            </svg>
          )}

          {/* 6. SCARAB AEGIS - TRIP-CROP SNARE RIG */}
          {avatarId === 'scarab-aegis' && (
            <svg viewBox="0 0 160 160" className="w-full h-full filter drop-shadow-[0_0_14px_#ff0055]">
              <polygon points="80,30 120,60 120,110 80,135 40,110 40,60" fill="#1f0714" stroke={skinStroke} strokeWidth="3" />
              <line x1="80" y1="30" x2="80" y2="135" stroke="#ffd700" strokeWidth="2" />
              <circle cx="80" cy="85" r="28" fill="none" stroke={skinStroke} strokeWidth="3" strokeDasharray="6 4" />
              <circle cx="80" cy="85" r="12" fill="#ff0055" />
            </svg>
          )}

          {/* 7. DRAGON9 CORE - MASTER MPC SAMPLER */}
          {avatarId === 'dragon9-core' && (
            <svg viewBox="0 0 160 160" className="w-full h-full filter drop-shadow-[0_0_16px_#ff007f]">
              <polygon points="50,40 110,40 135,65 135,115 110,140 50,140 25,115 25,65" fill="#120524" stroke={skinStroke} strokeWidth="2.5" />
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => (
                  <rect
                    key={`${r}-${c}`}
                    x={48 + c * 24}
                    y={58 + r * 24}
                    width="18"
                    height="18"
                    rx="3"
                    fill={isActiveStep ? '#ff007f' : skinStroke}
                    opacity="0.9"
                  />
                ))
              )}
            </svg>
          )}

          {/* 8. SOLAR WYRM - TRIPLE-BELL HORN SECTION */}
          {avatarId === 'solar-wyrm' && (
            <svg viewBox="0 0 160 160" className="w-full h-full filter drop-shadow-[0_0_16px_#ffaa00]">
              <circle cx="80" cy="80" r="45" fill="#2e1403" stroke={skinStroke} strokeWidth="2.5" />
              <path d="M 55 90 L 30 60 L 45 45 Z" fill={skinStroke} stroke="#ffffff" strokeWidth="1.5" />
              <path d="M 80 85 L 80 40 L 95 40 Z" fill={skinStroke} stroke="#ffffff" strokeWidth="1.5" />
              <path d="M 105 90 L 130 60 L 115 45 Z" fill={skinStroke} stroke="#ffffff" strokeWidth="1.5" />
              <circle cx="80" cy="80" r="18" fill="#ff0055" />
            </svg>
          )}

          {/* 9. ZERO MATRIX - SINGULARITY DJ PAD */}
          {avatarId === 'zero-matrix' && (
            <svg viewBox="0 0 160 160" className="w-full h-full filter drop-shadow-[0_0_18px_#b5179e]">
              <circle cx="80" cy="80" r="55" fill="#030712" stroke={skinStroke} strokeWidth="1.5" strokeDasharray="5 5" />
              <circle cx="80" cy="80" r="40" fill="#1c0529" stroke="#b5179e" strokeWidth="3" />
              <circle cx="80" cy="80" r="16" fill="#000000" stroke={skinStroke} strokeWidth="2" />
              <text x="74" y="85" fill={skinStroke} fontSize="14" fontFamily="monospace" fontWeight="bold">Ω</text>
            </svg>
          )}
        </motion.div>
      </div>

      {/* Instrument Title & Funk Role */}
      <div className="space-y-1 text-xs font-mono">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-slate-400">INSTRUMENT:</span>
          <span className="text-pink-300 font-bold truncate max-w-[170px]">
            {cartoonMusician.instrumentName}
          </span>
        </div>
        <p className="text-[11px] text-slate-300 line-clamp-2 leading-tight">
          {cartoonMusician.funkRole}
        </p>
      </div>

      {/* Action Buttons: Solo Riff + Visual Customizer */}
      <div className="mt-3 pt-2.5 border-t border-slate-800/80 grid grid-cols-2 gap-2">
        <button
          id={`btn-musician-solo-${avatarId}`}
          onClick={onTriggerSolo}
          className="py-1.5 px-2 rounded-lg bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-200 hover:text-white flex items-center justify-center gap-1 text-[11px] font-mono font-bold transition-all cursor-pointer active:scale-95 shadow-sm"
        >
          <Volume2 className="w-3 h-3 text-cyan-400" />
          <span>SOLO HIT</span>
        </button>

        <button
          id={`btn-musician-edit-${avatarId}`}
          onClick={onOpenVisualEditor}
          className="py-1.5 px-2 rounded-lg bg-pink-950/70 hover:bg-pink-900 border border-pink-500/40 text-pink-200 hover:text-white flex items-center justify-center gap-1 text-[11px] font-mono font-bold transition-all cursor-pointer active:scale-95 shadow-sm"
        >
          <Edit3 className="w-3 h-3 text-pink-400" />
          <span>GAME FACE</span>
        </button>
      </div>
    </div>
  );
};
