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

  // Generate dynamic shards for morphing residue effect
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
      className="relative w-full h-56 md:h-64 rounded-xl overflow-hidden bg-slate-950/80 border border-cyan-500/20 flex items-center justify-center select-none"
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

      {/* Morphing Residue Overlays (Street Fighter Shard Previews on Hover / Kinetic) */}
      {(isHovered || isKinetic || isOverdrive) && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {avatarId === 'night-fish' && (
            // Shattered glass shards & oceanic circuit traces
            residueParticles.map((p) => (
              <motion.div
                key={p.id}
                className="absolute"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: `${p.size}px`,
                  height: `${p.size * 1.5}px`,
                  background: p.id % 2 === 0 ? 'rgba(0, 243, 255, 0.45)' : 'rgba(255, 0, 127, 0.45)',
                  clipPath: 'polygon(50% 0%, 0% 100%, 100% 70%)',
                  boxShadow: `0 0 10px ${accentColor}`,
                }}
                animate={{
                  y: [0, -25, 5],
                  x: [0, (p.id % 2 === 0 ? 15 : -15), 0],
                  rotate: [p.rotate, p.rotate + 180],
                  opacity: [0.3, 0.9, 0.2],
                  scale: isKinetic ? [1, 1.8, 1] : [1, 1.2, 1],
                }}
                transition={{
                  duration: p.duration,
                  repeat: Infinity,
                  delay: p.delay,
                  ease: 'easeInOut',
                }}
              />
            ))
          )}

          {avatarId === 'mantis-v1' && (
            // Crystalized plasma rings & Paua shards
            <div className="absolute inset-0 flex items-center justify-center">
              {[1, 2, 3].map((ring) => (
                <motion.div
                  key={ring}
                  className="absolute rounded-full border-2 border-emerald-400/60"
                  style={{
                    borderColor: ring === 1 ? '#00f3ff' : ring === 2 ? '#38ef7d' : '#ff007f',
                    width: `${ring * 65}px`,
                    height: `${ring * 65}px`,
                  }}
                  animate={{
                    scale: [0.8, 1.4, 0.8],
                    opacity: [0.8, 0.1, 0.8],
                    rotate: ring % 2 === 0 ? [0, 360] : [360, 0],
                  }}
                  transition={{
                    duration: 1.8 - ring * 0.3,
                    repeat: Infinity,
                    ease: 'easeOut',
                  }}
                />
              ))}
            </div>
          )}

          {avatarId === 'dragon9-core' && (
            // Dimensional folding matrix cubes & stardust
            residueParticles.slice(0, 8).map((cube) => (
              <motion.div
                key={cube.id}
                className="absolute border border-cyan-400/70 bg-cyan-900/30"
                style={{
                  left: `${cube.x}%`,
                  top: `${cube.y}%`,
                  width: `${cube.size * 1.8}px`,
                  height: `${cube.size * 1.8}px`,
                  boxShadow: '0 0 15px rgba(0, 243, 255, 0.4)',
                }}
                animate={{
                  rotateX: [0, 180, 360],
                  rotateY: [0, 180, 360],
                  scale: isKinetic ? [1, 2, 0.8] : [0.9, 1.2, 0.9],
                  opacity: [0.2, 0.85, 0.2],
                }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  delay: cube.delay,
                }}
              />
            ))
          )}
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
        {avatarId === 'night-fish' && (
          // Night Fish Vector Model (Angler-Dragon Form)
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_0_15px_#00f3ff]">
            <defs>
              <linearGradient id="nf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00f3ff" />
                <stop offset="60%" stopColor="#0e3a66" />
                <stop offset="100%" stopColor="#ff007f" />
              </linearGradient>
              <linearGradient id="nf-scales" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00f3ff" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#ff007f" stopOpacity="0.8" />
              </linearGradient>
              <filter id="nf-glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Tactical deep sea radar ring */}
            <circle cx="100" cy="100" r="85" fill="none" stroke="#00f3ff" strokeWidth="1" strokeDasharray="4 6" opacity="0.4" />
            <circle cx="100" cy="100" r="68" fill="none" stroke="#ff007f" strokeWidth="0.8" strokeDasharray="8 4" opacity="0.3" />

            {/* Dragon Scale Segments */}
            <path d="M 60 110 L 80 90 L 100 110 L 80 130 Z" fill="url(#nf-scales)" opacity="0.75" />
            <path d="M 90 110 L 110 90 L 130 110 L 110 130 Z" fill="url(#nf-scales)" opacity="0.6" />
            <path d="M 120 110 L 140 90 L 160 110 L 140 130 Z" fill="url(#nf-scales)" opacity="0.45" />

            {/* Anglerfish Body Shell */}
            <path
              d="M 40 100 Q 70 50 130 65 Q 170 80 160 120 Q 140 155 80 145 Q 40 135 40 100 Z"
              fill="url(#nf-grad)"
              stroke="#00f3ff"
              strokeWidth="2.5"
            />

            {/* Tail Fin with Cyber Fin Radians */}
            <path d="M 40 100 L 15 70 L 25 100 L 10 130 Z" fill="#ff007f" stroke="#00f3ff" strokeWidth="1.5" opacity="0.85" />

            {/* Dorsal Spine Fins */}
            <path d="M 80 60 L 95 35 L 110 60 L 125 40 L 140 68" fill="none" stroke="#00f3ff" strokeWidth="2" strokeLinecap="round" />

            {/* Angler Bioluminescent Esca (Lure) Stalk & Bulb */}
            <motion.path
              d="M 145 75 Q 175 40 180 25 Q 190 20 185 35"
              fill="none"
              stroke="#00f3ff"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <motion.circle
              cx="185"
              cy="25"
              r="7"
              fill="#00f3ff"
              filter="url(#nf-glow)"
              animate={{
                r: [6, 9.5, 6],
                fill: isKinetic ? ['#ff007f', '#00f3ff', '#ff007f'] : ['#00f3ff', '#ffffff', '#00f3ff'],
              }}
              transition={{ repeat: Infinity, duration: 1.2 }}
            />
            {/* Esca light rays */}
            <line x1="185" y1="12" x2="185" y2="38" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
            <line x1="172" y1="25" x2="198" y2="25" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />

            {/* Dragon Jaw with Neon Teeth */}
            <path d="M 125 118 Q 155 120 160 100 Q 140 95 125 105" fill="#030712" stroke="#ff007f" strokeWidth="2" />
            <path d="M 132 105 L 136 112 L 140 105 L 144 112 L 148 105 L 152 112" stroke="#00f3ff" strokeWidth="1.5" strokeLinecap="round" />

            {/* Cybernetic Eye HUD */}
            <circle cx="132" cy="85" r="9" fill="#030712" stroke="#00f3ff" strokeWidth="2" />
            <circle cx="132" cy="85" r="4" fill="#ff007f" />
            <circle cx="134" cy="83" r="1.5" fill="#ffffff" />
          </svg>
        )}

        {avatarId === 'mantis-v1' && (
          // Mantis v.1 Bio-Mechanical Exoskeleton with Paua Shell
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_0_15px_#38ef7d]">
            <defs>
              <linearGradient id="paua-exoskeleton" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00f3ff" />
                <stop offset="30%" stopColor="#38ef7d" />
                <stop offset="70%" stopColor="#ff007f" />
                <stop offset="100%" stopColor="#9d4edd" />
              </linearGradient>
            </defs>

            {/* Hexagonal Kinetic Shield Grid */}
            <polygon points="100,20 170,60 170,140 100,180 30,140 30,60" fill="none" stroke="#38ef7d" strokeWidth="1" strokeDasharray="6 4" opacity="0.45" />

            {/* Mantis Head Structure */}
            <polygon points="100,60 125,95 75,95" fill="url(#paua-exoskeleton)" stroke="#38ef7d" strokeWidth="2" />

            {/* Compound Optical Nodes */}
            <circle cx="82" cy="78" r="7" fill="#ff007f" stroke="#00f3ff" strokeWidth="1.5" />
            <circle cx="118" cy="78" r="7" fill="#ff007f" stroke="#00f3ff" strokeWidth="1.5" />
            <circle cx="83" cy="76" r="2.5" fill="#ffffff" />
            <circle cx="119" cy="76" r="2.5" fill="#ffffff" />

            {/* Antennae with High Freq Nodes */}
            <path d="M 92 60 Q 70 30 55 25" fill="none" stroke="#00f3ff" strokeWidth="2" strokeLinecap="round" />
            <path d="M 108 60 Q 130 30 145 25" fill="none" stroke="#00f3ff" strokeWidth="2" strokeLinecap="round" />
            <circle cx="55" cy="25" r="3.5" fill="#38ef7d" />
            <circle cx="145" cy="25" r="3.5" fill="#38ef7d" />

            {/* Bio-mechanical Thorax & Paua Plate Armor */}
            <path d="M 85 95 L 115 95 L 120 145 L 80 145 Z" fill="#071a1e" stroke="#38ef7d" strokeWidth="2" />
            <path d="M 90 105 L 110 105 L 115 135 L 85 135 Z" fill="url(#paua-exoskeleton)" opacity="0.9" />

            {/* Kinetic Punch Scythe Forearms */}
            <motion.path
              d="M 75 105 Q 40 115 35 150 Q 55 135 68 115"
              fill="#0d2e26"
              stroke="#00f3ff"
              strokeWidth="2.5"
              animate={isKinetic ? { x: [-10, 20, 0], rotate: [-15, 25, 0] } : { rotate: [0, 3, 0] }}
              transition={{ repeat: Infinity, duration: isKinetic ? 0.25 : 2 }}
            />
            <motion.path
              d="M 125 105 Q 160 115 165 150 Q 145 135 132 115"
              fill="#0d2e26"
              stroke="#ff007f"
              strokeWidth="2.5"
              animate={isKinetic ? { x: [10, -20, 0], rotate: [15, -25, 0] } : { rotate: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: isKinetic ? 0.25 : 2 }}
            />

            {/* Kinetic Punch Scythe Blade Edges */}
            <path d="M 35 150 L 50 170 L 60 155" fill="#ff007f" stroke="#00f3ff" strokeWidth="1.5" />
            <path d="M 165 150 L 150 170 L 140 155" fill="#ff007f" stroke="#38ef7d" strokeWidth="1.5" />
          </svg>
        )}

        {avatarId === 'dragon9-core' && (
          // Dragon9 Core UI Monolith & Plasma Storm Matrix
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_0_20px_#ff007f]">
            <defs>
              <linearGradient id="d9-monolith" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff007f" />
                <stop offset="50%" stopColor="#120524" />
                <stop offset="100%" stopColor="#00f3ff" />
              </linearGradient>
              <linearGradient id="d9-core-plasma" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#00f3ff" />
                <stop offset="50%" stopColor="#ff007f" />
                <stop offset="100%" stopColor="#ffd700" />
              </linearGradient>
            </defs>

            {/* Rotating Horizon Plasma Storm Rings */}
            <motion.circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke="#ff007f"
              strokeWidth="1.5"
              strokeDasharray="12 18"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
            />
            <motion.circle
              cx="100"
              cy="100"
              r="62"
              fill="none"
              stroke="#00f3ff"
              strokeWidth="1.5"
              strokeDasharray="20 10"
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 6, ease: 'linear' }}
            />

            {/* Monolith Container Octagon */}
            <polygon
              points="70,40 130,40 160,70 160,130 130,160 70,160 40,130 40,70"
              fill="url(#d9-monolith)"
              stroke="#00f3ff"
              strokeWidth="2.5"
            />

            {/* Inner Floating Dragon Core Crystal */}
            <motion.polygon
              points="100,55 135,100 100,145 65,100"
              fill="url(#d9-core-plasma)"
              stroke="#ffffff"
              strokeWidth="1.5"
              animate={{
                scale: isKinetic ? [1, 1.25, 0.9, 1] : [0.95, 1.05, 0.95],
                rotate: isOverdrive ? [0, 90, 180, 270, 360] : 0,
              }}
              transition={{ repeat: Infinity, duration: isKinetic ? 0.4 : 2 }}
            />

            {/* Encrypted Monolith Glyphs */}
            <text x="75" y="85" fill="#00f3ff" fontSize="10" fontFamily="monospace" fontWeight="bold">D9</text>
            <text x="110" y="85" fill="#ff007f" fontSize="9" fontFamily="monospace">9.0</text>
            <text x="80" y="125" fill="#ffd700" fontSize="8" fontFamily="monospace">Ω-CORE</text>

            {/* Horizon Engine Axis Crosshair */}
            <line x1="100" y1="30" x2="100" y2="50" stroke="#00f3ff" strokeWidth="2" />
            <line x1="100" y1="150" x2="100" y2="170" stroke="#00f3ff" strokeWidth="2" />
            <line x1="30" y1="100" x2="50" y2="100" stroke="#ff007f" strokeWidth="2" />
            <line x1="150" y1="100" x2="170" y2="100" stroke="#ff007f" strokeWidth="2" />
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
        RESIDUE: <span className="text-cyan-300 font-semibold">{avatarId === 'night-fish' ? 'SHATTERED_GLASS' : avatarId === 'mantis-v1' ? 'PAUA_RINGS' : 'MATRIX_CUBES'}</span>
      </div>

      <div className="absolute bottom-2 right-3 text-[9px] font-mono text-cyan-400/80">
        LAT: {avatarId === 'night-fish' ? '4.2ms' : avatarId === 'mantis-v1' ? '3.8ms' : '2.1ms'}
      </div>
    </div>
  );
};
