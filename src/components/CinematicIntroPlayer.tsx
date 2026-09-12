import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, RotateCcw, Sparkles, Video, Volume2, Shield, Radio } from 'lucide-react';
import { AvatarData } from '../types';
import { audioEngine } from '../utils/audioSynthesizer';

interface CinematicIntroPlayerProps {
  avatar: AvatarData;
  onClose?: () => void;
}

export const CinematicIntroPlayer: React.FC<CinematicIntroPlayerProps> = ({ avatar, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [playbackTime, setPlaybackTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setPlaybackTime((prev) => {
          if (prev >= 10.0) {
            return 0; // Loop or stay at 10
          }
          return Number((prev + 0.1).toFixed(1));
        });
      }, 100);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    audioEngine.playInterfacePing(700);
  };

  const restartVideo = () => {
    setPlaybackTime(0);
    setIsPlaying(true);
    if (avatar.id === 'night-fish') audioEngine.playNightFishVocal();
    else if (avatar.id === 'mantis-v1') audioEngine.playMantisVocal();
    else audioEngine.playDragon9Vocal();
  };

  return (
    <div
      id={`cinematic-player-${avatar.id}`}
      className="relative w-full rounded-xl overflow-hidden bg-black border-2 border-cyan-400/60 shadow-[0_0_30px_rgba(0,243,255,0.25)] flex flex-col"
    >
      {/* Top HUD bar */}
      <div className="bg-slate-950/90 px-3.5 py-2 border-b border-cyan-500/30 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-2 text-cyan-300">
          <Video className="w-3.5 h-3.5 text-pink-500 animate-pulse" />
          <span className="font-bold tracking-wider">VEO 2.0 CINEMATIC ENGINE</span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-300">{avatar.name} Intro Reel</span>
        </div>
        <div className="flex items-center gap-3 text-[11px]">
          <span className="text-pink-400 font-semibold flex items-center gap-1">
            <Radio className="w-3 h-3 animate-ping" /> 4K 60FPS HDR
          </span>
          <span className="text-cyan-400">
            {playbackTime.toFixed(1)}s / 10.0s
          </span>
        </div>
      </div>

      {/* Main Cinematic Video Stage */}
      <div className="relative w-full h-64 md:h-72 bg-gradient-to-b from-slate-950 via-slate-900 to-black overflow-hidden flex items-center justify-center">
        {/* Letterbox Cinema Bars */}
        <div className="absolute top-0 left-0 right-0 h-4 bg-black z-20" />
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-black z-20" />

        {/* Dynamic Holographic Visual Stage based on avatar */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {avatar.id === 'night-fish' && (
            <motion.div
              className="relative w-full h-full flex items-center justify-center"
              animate={{
                scale: isPlaying ? [1, 1.12, 1] : 1,
                rotate: isPlaying ? [0, 2, -2, 0] : 0,
              }}
              transition={{ repeat: Infinity, duration: 5 }}
            >
              {/* Deep sea trench light rays */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/40 via-blue-950/50 to-black" />
              {/* Neon particles */}
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-cyan-400"
                  style={{
                    left: `${(i * 23) % 90}%`,
                    top: `${(i * 31) % 85}%`,
                    boxShadow: '0 0 12px #00f3ff, 0 0 24px #ff007f',
                  }}
                  animate={{
                    y: isPlaying ? [-20, 20, -20] : 0,
                    opacity: [0.2, 0.9, 0.2],
                    scale: [0.8, 1.6, 0.8],
                  }}
                  transition={{ repeat: Infinity, duration: 2 + (i % 3) }}
                />
              ))}

              {/* Central Glowing Night Fish Titan Lure & Silhouette */}
              <div className="relative text-center z-10">
                <motion.div
                  className="w-28 h-28 mx-auto rounded-full border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_50px_#00f3ff]"
                  animate={{
                    boxShadow: ['0 0 30px #00f3ff', '0 0 70px #ff007f', '0 0 30px #00f3ff'],
                  }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <span className="text-4xl">🐉🐟</span>
                </motion.div>
                <div className="mt-3 font-display text-cyan-300 font-extrabold text-lg tracking-widest drop-shadow-[0_0_12px_#00f3ff]">
                  NIGHT FISH : DEEP SYNC
                </div>
                <div className="text-[11px] font-mono text-pink-400 tracking-wider">
                  SUB-BASS HARMONIC TRIGGER :: [32Hz - 60Hz]
                </div>
              </div>
            </motion.div>
          )}

          {avatar.id === 'mantis-v1' && (
            <motion.div
              className="relative w-full h-full flex items-center justify-center"
              animate={{
                scale: isPlaying ? [1, 1.08, 0.96, 1] : 1,
              }}
              transition={{ repeat: Infinity, duration: 3.5 }}
            >
              {/* Paua rainbow kinetic aurora */}
              <div className="absolute inset-0 paua-shimmer opacity-35" />
              {/* Kinetic Shockwave Concentric Rings */}
              {[1, 2, 3, 4].map((ring) => (
                <motion.div
                  key={ring}
                  className="absolute rounded-full border-2 border-emerald-400"
                  style={{
                    width: `${ring * 75}px`,
                    height: `${ring * 75}px`,
                    borderColor: ring % 2 === 0 ? '#38ef7d' : '#ff007f',
                  }}
                  animate={isPlaying ? {
                    scale: [0.6, 1.8],
                    opacity: [0.9, 0],
                  } : {}}
                  transition={{ repeat: Infinity, duration: 2.2, delay: ring * 0.4 }}
                />
              ))}

              <div className="relative text-center z-10">
                <motion.div
                  className="w-28 h-28 mx-auto rounded-full border-2 border-emerald-400 flex items-center justify-center shadow-[0_0_50px_#38ef7d]"
                  animate={{
                    rotate: isPlaying ? [0, 15, -15, 0] : 0,
                  }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <span className="text-4xl">🦗⚡</span>
                </motion.div>
                <div className="mt-3 font-display text-emerald-300 font-extrabold text-lg tracking-widest drop-shadow-[0_0_12px_#38ef7d]">
                  MANTIS v.1 : PAUA PUNCH
                </div>
                <div className="text-[11px] font-mono text-pink-400 tracking-wider">
                  HIGH-VELOCITY CODE CHIRP :: [8kHz - 12kHz]
                </div>
              </div>
            </motion.div>
          )}

          {avatar.id === 'dragon9-core' && (
            <motion.div
              className="relative w-full h-full flex items-center justify-center"
              animate={{
                scale: isPlaying ? [1, 1.15, 1] : 1,
              }}
              transition={{ repeat: Infinity, duration: 4 }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-pink-900/40 via-purple-950/60 to-black" />
              {/* Rotating Monolith Glyphs */}
              <motion.div
                className="absolute w-48 h-48 border border-pink-500/50 rounded-lg"
                animate={isPlaying ? { rotate: 360 } : {}}
                transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
              />
              <motion.div
                className="absolute w-36 h-36 border border-cyan-400/60 rounded-lg"
                animate={isPlaying ? { rotate: -360 } : {}}
                transition={{ repeat: Infinity, duration: 7, ease: 'linear' }}
              />

              <div className="relative text-center z-10">
                <div className="w-28 h-28 mx-auto rounded-2xl border-2 border-pink-500 bg-slate-950/80 flex items-center justify-center shadow-[0_0_50px_#ff007f]">
                  <span className="text-4xl">🌌💎</span>
                </div>
                <div className="mt-3 font-display text-pink-400 font-extrabold text-lg tracking-widest drop-shadow-[0_0_12px_#ff007f]">
                  DRAGON9 CORE : HORIZON STORM
                </div>
                <div className="text-[11px] font-mono text-cyan-300 tracking-wider">
                  MULTI-LAYER RESONANT CHORDS :: [440Hz + MATRIX]
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Scanlines Overlay */}
        <div className="absolute inset-0 holo-scanline opacity-60 pointer-events-none" />

        {/* Live Timeline Bar */}
        <div className="absolute bottom-2 left-4 right-4 z-30">
          <div className="w-full bg-slate-800/80 h-1.5 rounded-full overflow-hidden border border-cyan-500/30">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400"
              style={{ width: `${(playbackTime / 10.0) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Control Footer & Prompt Breakdown */}
      <div className="bg-slate-950 px-4 py-3 border-t border-cyan-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <button
            id={`btn-play-intro-${avatar.id}`}
            onClick={togglePlay}
            className="px-3 py-1.5 rounded bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/40 flex items-center gap-1.5 font-mono cursor-pointer transition-all active:scale-95"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'PAUSE' : 'PLAY'}</span>
          </button>
          <button
            id={`btn-restart-intro-${avatar.id}`}
            onClick={restartVideo}
            className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 flex items-center gap-1.5 font-mono cursor-pointer transition-all active:scale-95"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>RESTART</span>
          </button>
          <button
            id={`btn-audio-intro-${avatar.id}`}
            onClick={() => {
              if (avatar.id === 'night-fish') audioEngine.playNightFishVocal();
              else if (avatar.id === 'mantis-v1') audioEngine.playMantisVocal();
              else audioEngine.playDragon9Vocal();
            }}
            className="px-3 py-1.5 rounded bg-pink-500/20 hover:bg-pink-500/30 text-pink-300 border border-pink-500/40 flex items-center gap-1.5 font-mono cursor-pointer transition-all active:scale-95"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>VOCAL CHORD</span>
          </button>
        </div>

        <div className="text-[11px] font-mono text-slate-400 max-w-md line-clamp-1 italic">
          <span className="text-cyan-400 not-italic font-bold">PROMPT: </span>
          {avatar.videoIntro.prompt}
        </div>
      </div>
    </div>
  );
};
