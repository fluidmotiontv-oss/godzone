import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { AvatarId, OperationalMode } from '../types';

interface AvatarVisualizerProps {
  avatarId: AvatarId;
  mode: OperationalMode;
  isHovered: boolean;
  accentColor: string;
  secondaryColor: string;
}

export const AvatarVisualizer: React.FC<AvatarVisualizerProps> = ({
  avatarId,
  mode,
  isHovered,
  accentColor,
  secondaryColor,
}) => {
  const isKinetic = mode === 'KINETIC_PUNCH';
  const isOverdrive = mode === 'OVERDRIVE';
  const isSyncing = mode === 'SYNCING';

  // Generate dynamic particles for morphing residue effect
  const residueParticles = useMemo(() => {
    return Array.from({ length: 14 }).map((_, i) => ({
      id: i,
      x: (i * 19) % 90 + 5,
      y: (i * 27) % 85 + 8,
      size: ((i % 4) + 1) * 6,
      rotate: (i * 47) % 360,
      delay: (i * 0.08) % 1.2,
      duration: 1.5 + (i % 3) * 0.5,
    }));
  }, []);

  return (
    <div
      id={`avatar-canvas-${avatarId}`}
      className="relative w-full h-56 md:h-60 rounded-xl overflow-hidden bg-slate-950/80 border border-cyan-500/20 flex items-center justify-center select-none"
    >
      {/* Background Holographic Grid / Radar Scanlines */}
      <div className="absolute inset-0 holo-grid-bg opacity-35" />
      <div className="holo-scanline absolute inset-0 pointer-events-none opacity-40" />

      {/* Kinetic / Overdrive Ambient Flash Background */}
      {isKinetic && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-pink-600/30 via-cyan-500/20 to-purple-600/30"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.2, 0.65, 0.2] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
        />
      )}

      {isOverdrive && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-cyan-500/30 via-yellow-400/20 to-pink-500/30"
          animate={{ opacity: [0.3, 0.8, 0.3], scale: [1, 1.02, 1] }}
          transition={{ repeat: Infinity, duration: 0.5 }}
        />
      )}

      {/* Morphing Residue Overlays */}
      {(isHovered || isKinetic || isOverdrive) && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Shards and particles customized per avatar */}
          {residueParticles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: `${p.size}px`,
                height: `${p.size * (avatarId === 'viper-9' ? 2.5 : 1.2)}px`,
                background: p.id % 2 === 0 ? accentColor : secondaryColor,
                opacity: 0.45,
                borderRadius: avatarId === 'leviathan-hydra' || avatarId === 'zero-matrix' ? '50%' : '2px',
                clipPath:
                  avatarId === 'night-fish' || avatarId === 'scarab-aegis'
                    ? 'polygon(50% 0%, 0% 100%, 100% 70%)'
                    : undefined,
                boxShadow: `0 0 10px ${accentColor}`,
              }}
              animate={{
                y: [0, -25, 5],
                x: [0, p.id % 2 === 0 ? 15 : -15, 0],
                rotate: [p.rotate, p.rotate + 180],
                opacity: [0.2, 0.85, 0.2],
                scale: isKinetic ? [1, 1.8, 1] : [1, 1.2, 1],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}

      {/* Main Avatar SVG Holographic Vector Rig */}
      <motion.div
        className="relative z-10 w-44 h-44 flex items-center justify-center"
        animate={{
          y: isKinetic ? [0, -6, 4, 0] : [0, -4, 0],
          scale: isKinetic ? [1, 1.08, 0.98, 1] : isOverdrive ? [1, 1.05, 1] : isHovered ? 1.04 : 1,
        }}
        transition={{
          duration: isKinetic ? 0.35 : 3.0,
          repeat: isKinetic ? 3 : Infinity,
          ease: 'easeInOut',
        }}
      >
        {/* 1. NIGHT FISH */}
        {avatarId === 'night-fish' && (
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_0_15px_#00f3ff]">
            <defs>
              <linearGradient id="nf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00f3ff" />
                <stop offset="60%" stopColor="#0e3a66" />
                <stop offset="100%" stopColor="#ff007f" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="85" fill="none" stroke="#00f3ff" strokeWidth="1" strokeDasharray="4 6" opacity="0.4" />
            <path d="M 60 110 L 80 90 L 100 110 L 80 130 Z" fill="#00f3ff" opacity="0.75" />
            <path d="M 90 110 L 110 90 L 130 110 L 110 130 Z" fill="#ff007f" opacity="0.6" />
            <path d="M 40 100 Q 70 50 130 65 Q 170 80 160 120 Q 140 155 80 145 Q 40 135 40 100 Z" fill="url(#nf-grad)" stroke="#00f3ff" strokeWidth="2.5" />
            <path d="M 40 100 L 15 70 L 25 100 L 10 130 Z" fill="#ff007f" stroke="#00f3ff" strokeWidth="1.5" />
            <path d="M 145 75 Q 175 40 180 25 Q 190 20 185 35" fill="none" stroke="#00f3ff" strokeWidth="2.5" />
            <circle cx="185" cy="25" r="7" fill="#00f3ff" />
            <circle cx="132" cy="85" r="8" fill="#030712" stroke="#00f3ff" strokeWidth="2" />
            <circle cx="132" cy="85" r="3.5" fill="#ff007f" />
          </svg>
        )}

        {/* 2. LEVIATHAN HYDRA */}
        {avatarId === 'leviathan-hydra' && (
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_0_15px_#00d2ff]">
            <defs>
              <linearGradient id="lvh-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00d2ff" />
                <stop offset="50%" stopColor="#3a0ca3" />
                <stop offset="100%" stopColor="#9d4edd" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="80" fill="none" stroke="#9d4edd" strokeWidth="1.5" strokeDasharray="8 6" opacity="0.5" />
            <path d="M 60 140 Q 30 110 45 70 Q 60 30 85 60 Q 95 85 75 120" fill="none" stroke="#00d2ff" strokeWidth="3" />
            <path d="M 100 145 Q 100 90 100 45 Q 110 30 115 50 Q 115 90 105 130" fill="none" stroke="#00d2ff" strokeWidth="3.5" />
            <path d="M 140 140 Q 170 110 155 70 Q 140 30 115 60 Q 105 85 125 120" fill="none" stroke="#00d2ff" strokeWidth="3" />
            <ellipse cx="100" cy="135" rx="45" ry="32" fill="url(#lvh-grad)" stroke="#00d2ff" strokeWidth="2" />
            <circle cx="85" cy="125" r="5" fill="#00f3ff" />
            <circle cx="115" cy="125" r="5" fill="#00f3ff" />
          </svg>
        )}

        {/* 3. NAUTILUS-X */}
        {avatarId === 'nautilus-x' && (
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_0_15px_#ffd700]">
            <defs>
              <linearGradient id="ntl-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffd700" />
                <stop offset="60%" stopColor="#0e3a66" />
                <stop offset="100%" stopColor="#00f3ff" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="75" fill="none" stroke="#ffd700" strokeWidth="1" strokeDasharray="5 5" opacity="0.4" />
            <path d="M 100 100 Q 140 100 140 140 Q 140 170 100 170 Q 50 170 50 110 Q 50 50 110 50 Q 170 50 170 120" fill="none" stroke="#ffd700" strokeWidth="3" strokeLinecap="round" />
            <circle cx="100" cy="100" r="28" fill="url(#ntl-grad)" stroke="#00f3ff" strokeWidth="2" />
            <polygon points="100,80 118,100 100,120 82,100" fill="#ffd700" opacity="0.85" />
          </svg>
        )}

        {/* 4. MANTIS V.1 */}
        {avatarId === 'mantis-v1' && (
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_0_15px_#38ef7d]">
            <defs>
              <linearGradient id="paua-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00f3ff" />
                <stop offset="30%" stopColor="#38ef7d" />
                <stop offset="70%" stopColor="#ff007f" />
                <stop offset="100%" stopColor="#9d4edd" />
              </linearGradient>
            </defs>
            <polygon points="100,20 170,60 170,140 100,180 30,140 30,60" fill="none" stroke="#38ef7d" strokeWidth="1" strokeDasharray="6 4" opacity="0.45" />
            <polygon points="100,60 125,95 75,95" fill="url(#paua-grad)" stroke="#38ef7d" strokeWidth="2" />
            <circle cx="82" cy="78" r="7" fill="#ff007f" stroke="#00f3ff" strokeWidth="1.5" />
            <circle cx="118" cy="78" r="7" fill="#ff007f" stroke="#00f3ff" strokeWidth="1.5" />
            <path d="M 85 95 L 115 95 L 120 145 L 80 145 Z" fill="#071a1e" stroke="#38ef7d" strokeWidth="2" />
            <path d="M 75 105 Q 40 115 35 150 Q 55 135 68 115" fill="#0d2e26" stroke="#00f3ff" strokeWidth="2.5" />
            <path d="M 125 105 Q 160 115 165 150 Q 145 135 132 115" fill="#0d2e26" stroke="#ff007f" strokeWidth="2.5" />
          </svg>
        )}

        {/* 5. VIPER-9 */}
        {avatarId === 'viper-9' && (
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_0_15px_#39ff14]">
            <path d="M 30 160 Q 70 120 80 150 Q 90 180 130 140 Q 170 100 150 60 Q 130 30 100 45 Q 80 60 90 90" fill="none" stroke="#39ff14" strokeWidth="4" strokeLinecap="round" />
            <polygon points="90,90 110,65 125,90" fill="#0d2e10" stroke="#39ff14" strokeWidth="2" />
            <circle cx="102" cy="76" r="3.5" fill="#00f3ff" />
            <circle cx="114" cy="76" r="3.5" fill="#00f3ff" />
            <path d="M 98 90 L 95 108" stroke="#ff007f" strokeWidth="2" strokeLinecap="round" />
            <path d="M 116 90 L 119 108" stroke="#ff007f" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}

        {/* 6. SCARAB AEGIS */}
        {avatarId === 'scarab-aegis' && (
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_0_15px_#ff0055]">
            <polygon points="100,40 145,75 145,135 100,165 55,135 55,75" fill="#15050f" stroke="#ff0055" strokeWidth="2.5" />
            <line x1="100" y1="40" x2="100" y2="165" stroke="#ffd700" strokeWidth="2" />
            <polygon points="100,60 130,85 100,110 70,85" fill="#ff0055" opacity="0.7" stroke="#ffd700" strokeWidth="1.5" />
            <circle cx="100" cy="130" r="10" fill="#ffd700" />
          </svg>
        )}

        {/* 7. DRAGON9 CORE */}
        {avatarId === 'dragon9-core' && (
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_0_20px_#ff007f]">
            <defs>
              <linearGradient id="d9-monolith" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff007f" />
                <stop offset="50%" stopColor="#120524" />
                <stop offset="100%" stopColor="#00f3ff" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="80" fill="none" stroke="#ff007f" strokeWidth="1.5" strokeDasharray="12 18" />
            <polygon points="70,40 130,40 160,70 160,130 130,160 70,160 40,130 40,70" fill="url(#d9-monolith)" stroke="#00f3ff" strokeWidth="2.5" />
            <polygon points="100,55 135,100 100,145 65,100" fill="#ff007f" stroke="#ffffff" strokeWidth="1.5" />
            <text x="80" y="105" fill="#00f3ff" fontSize="13" fontFamily="monospace" fontWeight="bold">D9</text>
          </svg>
        )}

        {/* 8. SOLAR WYRM */}
        {avatarId === 'solar-wyrm' && (
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_0_20px_#ffaa00]">
            <defs>
              <linearGradient id="solar-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffaa00" />
                <stop offset="50%" stopColor="#ff0055" />
                <stop offset="100%" stopColor="#ffd700" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="75" fill="none" stroke="#ffaa00" strokeWidth="2" strokeDasharray="10 5" opacity="0.6" />
            <circle cx="100" cy="100" r="42" fill="url(#solar-grad)" stroke="#ffffff" strokeWidth="2" />
            <path d="M 100 45 Q 130 20 145 45 Q 160 70 140 90" fill="none" stroke="#ffaa00" strokeWidth="3" />
            <path d="M 100 155 Q 70 180 55 155 Q 40 130 60 110" fill="none" stroke="#ffaa00" strokeWidth="3" />
            <circle cx="100" cy="100" r="15" fill="#ffffff" />
          </svg>
        )}

        {/* 9. ZERO MATRIX */}
        {avatarId === 'zero-matrix' && (
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_0_25px_#b5179e]">
            <circle cx="100" cy="100" r="78" fill="none" stroke="#00f3ff" strokeWidth="1" strokeDasharray="4 8" opacity="0.4" />
            <circle cx="100" cy="100" r="62" fill="none" stroke="#b5179e" strokeWidth="2" strokeDasharray="16 6" />
            <circle cx="100" cy="100" r="40" fill="#030712" stroke="#b5179e" strokeWidth="3" />
            <circle cx="100" cy="100" r="12" fill="#000000" stroke="#00f3ff" strokeWidth="1.5" />
            <text x="94" y="104" fill="#00f3ff" fontSize="11" fontFamily="monospace" fontWeight="bold">Ω</text>
          </svg>
        )}
      </motion.div>

      {/* Live Tactical HUD Corner Indicators */}
      <div className="absolute top-2.5 left-3 text-[10px] font-mono uppercase tracking-widest text-cyan-400/90 flex items-center gap-1.5">
        <span className={`w-1.5 h-1.5 rounded-full ${isKinetic ? 'bg-pink-500 animate-ping' : isSyncing ? 'bg-yellow-400 animate-pulse' : 'bg-cyan-400'}`} />
        <span>SYS.{avatarId.replace('-', '_').toUpperCase()}</span>
      </div>

      <div className="absolute top-2.5 right-3 text-[10px] font-mono tracking-widest text-pink-400/90 bg-slate-900/80 px-2 py-0.5 rounded border border-pink-500/30">
        {mode}
      </div>

      <div className="absolute bottom-2 left-3 text-[9px] font-mono text-slate-400">
        RESIDUE: <span className="text-cyan-300 font-semibold">{avatarId.toUpperCase().replace('-', '_')}</span>
      </div>

      <div className="absolute bottom-2 right-3 text-[9px] font-mono text-cyan-400/80">
        SLOT: #{avatarId}
      </div>
    </div>
  );
};
