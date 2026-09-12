import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Download,
  Music,
  Image as ImageIcon,
  FileCode,
  Sparkles,
  Check,
  Copy,
  Flame,
  Volume2,
  Disc,
  Layers,
  Radio,
  Share2,
  Upload,
  Play,
  Pause,
  Sliders,
  Activity,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { AvatarData, BeatMatrixTrack, GameFaceStyle } from '../types';
import { renderBeatToWav } from '../utils/wavExporter';
import { generateConcertTourPoster } from '../utils/posterRenderer';
import { audioEngine } from '../utils/audioSynthesizer';

interface BeatExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  tracks: BeatMatrixTrack[];
  bpm: number;
  swingPct: number;
  avatars: AvatarData[];
  sexyBandMode: boolean;
  onImportBandPreset?: (importedData: {
    bpm?: number;
    swingPct?: number;
    tracks?: Partial<BeatMatrixTrack>[];
    avatarsVisualData?: any[];
  }) => void;
  onLogEvent?: (
    message: string,
    level: 'INFO' | 'SYNC' | 'KINETIC' | 'WARN' | 'OVERDRIVE' | 'AUDIO'
  ) => void;
}

export const BeatExportModal: React.FC<BeatExportModalProps> = ({
  isOpen,
  onClose,
  tracks,
  bpm,
  swingPct,
  avatars,
  sexyBandMode,
  onImportBandPreset,
  onLogEvent,
}) => {
  const [activeTab, setActiveTab] = useState<'AUDIO_WAV' | 'BEAT_JSON' | 'BAND_POSTER'>('AUDIO_WAV');

  // WAV Exporter state
  const [wavLoops, setWavLoops] = useState<number>(4);
  const [isRenderingWav, setIsRenderingWav] = useState<boolean>(false);
  const [wavDownloadUrl, setWavDownloadUrl] = useState<string | null>(null);
  const [isPlayingWavPreview, setIsPlayingWavPreview] = useState<boolean>(false);

  // Poster Exporter state
  const [posterTitle, setPosterTitle] = useState<string>('DRAGON9NE • WORLD WIDE #1 HIT');
  const [posterSubtitle, setPosterSubtitle] = useState<string>('NO LIMIT 9-D POLY-METER CONCERT TOUR');
  const [posterCredits, setPosterCredits] = useState<string>('PRODUCED BY DRAGON9NE & NIGHT FISH');
  const [posterPreviewUrl, setPosterPreviewUrl] = useState<string | null>(null);

  // JSON Exporter & Importer state
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [importJsonText, setImportJsonText] = useState<string>('');
  const [importStatus, setImportStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Trigger WAV Render & Download
  const handleExportWav = async (autoDownload: boolean = true) => {
    setIsRenderingWav(true);
    try {
      const blob = await renderBeatToWav(tracks, bpm, swingPct, wavLoops);
      const url = URL.createObjectURL(blob);
      setWavDownloadUrl(url);

      if (autoDownload) {
        const link = document.createElement('a');
        link.href = url;
        link.download = `Dragon9ne_Beat_Master_${bpm}BPM_${Date.now()}.wav`;
        link.click();
      }

      audioEngine.playTriadSynergy(3);
      onLogEvent?.(
        `[AUDIO EXPORT SUCCESS] Rendered ${wavLoops} loops of 9-D Poly-Meter Funk Matrix to 44.1kHz 16-bit WAV!`,
        'AUDIO'
      );
    } catch (err) {
      console.error('Failed to render WAV:', err);
      onLogEvent?.('[AUDIO EXPORT ERROR] Failed to synthesize WAV master.', 'WARN');
    } finally {
      setIsRenderingWav(false);
    }
  };

  // Generate Poster Preview & Download
  const handleGeneratePoster = () => {
    const { dataUrl, download } = generateConcertTourPoster(avatars, {
      title: posterTitle,
      subtitle: posterSubtitle,
      bpm,
      sexyBandMode,
      customCredits: posterCredits,
    });
    setPosterPreviewUrl(dataUrl);
    download();
    audioEngine.playDragon9neAllCoreSynthesis();
    onLogEvent?.(
      `[POSTER EXPORT] Rendered 1920x1080 Sexy Band Concert Tour Poster with all 9 Game Faces!`,
      'OVERDRIVE'
    );
  };

  // Build Serialized Band Preset JSON Data
  const serializedBandPreset = {
    format: 'dragon9ne-band-preset',
    version: '2.0',
    exportDate: new Date().toISOString(),
    presetTitle: posterTitle,
    tempoBpm: bpm,
    swingPercentage: swingPct,
    timeSignature: "9 D's a Bar Poly-Meter",
    sexyBandModeActive: sexyBandMode,
    tracks: tracks.map((t) => ({
      avatarId: t.avatarId,
      name: t.name,
      codename: t.codename,
      instrumentName: t.instrumentName,
      volume: t.volume,
      isMuted: t.isMuted,
      isSolo: t.isSolo,
      steps: t.steps,
      comicHitText: t.comicHitText,
    })),
    avatarsVisualData: avatars.map((a) => ({
      avatarId: a.id,
      name: a.name,
      codename: a.codename,
      matrixSlot: a.matrixSlot,
      accentColor: a.accentColor,
      visualCustomization: a.cartoonMusician.visualCustomization,
    })),
  };

  const jsonString = JSON.stringify(serializedBandPreset, null, 2);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(jsonString);
    setIsCopied(true);
    audioEngine.playInterfacePing(1100);
    setTimeout(() => setIsCopied(false), 2400);
    onLogEvent?.('[BAND PRESET EXPORT] Copied serialized Band Preset JSON string to clipboard.', 'SYNC');
  };

  const handleDownloadJson = () => {
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Dragon9ne_Band_Preset_${bpm}BPM_${Date.now()}.json`;
    link.click();
    audioEngine.playInterfacePing(980);
    onLogEvent?.('[BAND PRESET EXPORT] Downloaded serialized Band Preset .json file.', 'INFO');
  };

  // Import JSON String Handler
  const handleImportJson = () => {
    setImportStatus(null);
    if (!importJsonText.trim()) {
      setImportStatus({ type: 'error', message: 'Please paste a valid JSON string first.' });
      return;
    }

    try {
      const parsed = JSON.parse(importJsonText);
      if (!parsed.tracks && !parsed.songMetadata && !parsed.avatarsVisualData) {
        throw new Error('Unrecognized preset schema format.');
      }

      onImportBandPreset?.(parsed);
      setImportStatus({ type: 'success', message: 'Band Preset successfully loaded into the 9-Avatar Matrix!' });
      audioEngine.playDragon9neAllCoreSynthesis();
      onLogEvent?.('[BAND PRESET IMPORTED] Successfully restored 9-avatar musical sequence and styling!', 'OVERDRIVE');
    } catch (err: any) {
      setImportStatus({ type: 'error', message: `Invalid JSON format: ${err.message}` });
      audioEngine.playInterfacePing(300);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.93, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="w-full max-w-4xl max-h-[92vh] flex flex-col bg-slate-950 border-2 border-pink-500/50 rounded-3xl shadow-[0_0_70px_rgba(255,0,127,0.35)] overflow-hidden relative"
      >
        {/* Neon Shimmer Top Border */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-yellow-400 via-pink-500 via-cyan-400 to-yellow-400 animate-pulse" />

        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-pink-500/20 bg-slate-900/90 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-pink-500/30 to-cyan-500/30 border border-pink-400/60 flex items-center justify-center text-pink-300 shadow-[0_0_20px_rgba(255,0,127,0.5)]">
              <Disc className="w-6 h-6 text-yellow-300 animate-spin" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-black bg-pink-500/20 text-pink-300 border border-pink-500/40 animate-pulse">
                  🔥 SEXY BAND MODE :: MASTER EXPORT HUB
                </span>
                <span className="text-xs font-mono text-cyan-300 font-bold">
                  9-AVATAR BEAT SEQUENCE
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black font-display text-white mt-0.5 tracking-wide">
                DOWNLOAD AUDIO FILE & SERIALIZED BAND PRESET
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

        {/* Export Mode Tabs with Sexy Band Shimmer */}
        <div className="px-6 py-3 bg-slate-950 border-b border-cyan-500/15 flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveTab('AUDIO_WAV')}
            className={`px-4 py-2.5 rounded-xl text-xs font-mono font-black flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'AUDIO_WAV'
                ? 'bg-gradient-to-r from-cyan-500 via-blue-600 to-pink-600 text-white shadow-[0_0_20px_rgba(0,243,255,0.5)] border border-white scale-102'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Music className="w-4 h-4 fill-current" />
            <span>🎵 DOWNLOAD AUDIO FILE (.WAV)</span>
          </button>

          <button
            onClick={() => setActiveTab('BEAT_JSON')}
            className={`px-4 py-2.5 rounded-xl text-xs font-mono font-black flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'BEAT_JSON'
                ? 'bg-gradient-to-r from-yellow-500 via-pink-600 to-purple-600 text-white shadow-[0_0_20px_rgba(234,179,8,0.5)] border border-white scale-102'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <FileCode className="w-4 h-4" />
            <span>📄 SERIALIZED BAND PRESET (.JSON)</span>
          </button>

          <button
            onClick={() => setActiveTab('BAND_POSTER')}
            className={`px-4 py-2.5 rounded-xl text-xs font-mono font-black flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'BAND_POSTER'
                ? 'bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-500 text-white shadow-[0_0_20px_rgba(255,0,127,0.5)] border border-white scale-102'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>🎨 SEXY BAND CONCERT POSTER (PNG)</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto max-h-[65vh] space-y-6">
          {/* TAB 1: AUDIO FILE (.WAV) DOWNLOAD */}
          {activeTab === 'AUDIO_WAV' && (
            <div className="space-y-5">
              {/* Broadcast Master Hero Banner */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900/90 via-cyan-950/40 to-pink-950/40 border border-cyan-500/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-[0_0_25px_rgba(0,243,255,0.15)]">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-black bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                      44.1 kHz • 16-BIT PCM WAV
                    </span>
                    <span className="text-xs font-mono text-yellow-300 font-bold flex items-center gap-1">
                      <Activity className="w-3.5 h-3.5 animate-pulse" />
                      {bpm} BPM • {swingPct}% SKUNKY SWING • 9 D's/BAR
                    </span>
                  </div>
                  <h3 className="text-lg font-bold font-display text-white">
                    Synthesize & Download Master Audio Track
                  </h3>
                  <p className="text-xs font-mono text-slate-300 max-w-xl leading-relaxed">
                    Renders the exact 9-avatar poly-meter musical sequence into an uncompressed studio-grade WAV audio master, complete with 808 sub slaps, dub keys, rimshots, vinyl scratches, 303 acid leads, trip-crop snares, and solar horn blasts.
                  </p>
                </div>

                {/* Primary Action Button */}
                <button
                  id="btn-download-wav-master"
                  onClick={() => handleExportWav(true)}
                  disabled={isRenderingWav}
                  className="w-full md:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400 hover:brightness-110 text-slate-950 font-mono font-black text-sm flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-[0_0_25px_rgba(0,243,255,0.5)] active:scale-95 whitespace-nowrap border border-white"
                >
                  <Music className="w-4 h-4 fill-current" />
                  <span>
                    {isRenderingWav ? 'SYNTHESIZING WAV AUDIO...' : '🔥 DOWNLOAD .WAV AUDIO FILE'}
                  </span>
                </button>
              </div>

              {/* Loop Length & Playback Duration Selector */}
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono font-bold text-slate-200 flex items-center gap-1.5">
                    <Sliders className="w-4 h-4 text-pink-400" />
                    <span>AUDIO LOOP DURATION & REPETITIONS:</span>
                  </label>
                  <span className="text-xs font-mono text-cyan-300 font-bold">
                    Estimated Length: ~{((wavLoops * 9 * (60 / bpm)) / 2).toFixed(1)} Seconds
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
                  {[2, 4, 8, 16].map((loops) => (
                    <button
                      key={loops}
                      onClick={() => setWavLoops(loops)}
                      className={`p-3 rounded-xl font-bold transition-all cursor-pointer border flex flex-col items-center justify-center gap-1 ${
                        wavLoops === loops
                          ? 'bg-gradient-to-r from-cyan-600 to-pink-600 text-white border-white shadow-[0_0_15px_rgba(0,243,255,0.4)]'
                          : 'bg-slate-950 text-slate-400 hover:text-white border-slate-800'
                      }`}
                    >
                      <span className="text-sm font-black">{loops} Full Loops</span>
                      <span className="text-[10px] opacity-80">
                        {((loops * 9 * (60 / bpm)) / 2).toFixed(1)}s • 9-step cycles
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Audio Stem Checklist */}
              <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-2.5">
                <div className="text-xs font-mono font-bold text-slate-300 flex items-center justify-between">
                  <span>9 AVATAR AUDIO STEMS INCLUDED IN MIX:</span>
                  <span className="text-pink-400">POLY-METER SUMMED</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
                  {tracks.map((t) => (
                    <div
                      key={t.avatarId}
                      className={`p-2.5 rounded-xl border flex items-center justify-between ${
                        t.isMuted
                          ? 'bg-slate-950/40 border-slate-900 text-slate-600'
                          : 'bg-slate-950 border-slate-800 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <span
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ backgroundColor: t.color }}
                        />
                        <span className="truncate font-bold">{t.name}</span>
                      </div>
                      <span className="text-[10px] font-mono font-bold text-cyan-400">
                        {t.isMuted ? 'MUTED' : `${Math.round(t.volume * 100)}%`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SERIALIZED 'BAND PRESET' JSON STRING (.JSON) */}
          {activeTab === 'BEAT_JSON' && (
            <div className="space-y-5">
              {/* Header Info Banner */}
              <div className="p-4 rounded-2xl bg-slate-900/70 border border-yellow-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-black bg-yellow-500/20 text-yellow-300 border border-yellow-500/40">
                      PORTABLE BAND PRESET
                    </span>
                    <span className="text-xs font-mono text-pink-300 font-bold">
                      SCHEMA V2.0 JSON
                    </span>
                  </div>
                  <h3 className="text-base font-bold font-display text-white">
                    Export or Import Complete Band Preset Configuration
                  </h3>
                  <p className="text-xs font-mono text-slate-400">
                    Serializes the entire 9-avatar musical sequence, step timings, track volumes, Game Faces, and visual rigs for seamless sharing.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                  <button
                    id="btn-copy-preset-json"
                    onClick={handleCopyJson}
                    className="flex-1 md:flex-initial px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-mono font-bold text-slate-200 hover:text-white flex items-center justify-center gap-2 transition-all cursor-pointer border border-slate-700 active:scale-95"
                  >
                    {isCopied ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-400">PRESET COPIED!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-cyan-400" />
                        <span>COPY PRESET STRING</span>
                      </>
                    )}
                  </button>

                  <button
                    id="btn-download-preset-json"
                    onClick={handleDownloadJson}
                    className="flex-1 md:flex-initial px-5 py-2.5 rounded-xl bg-gradient-to-r from-yellow-500 to-pink-500 text-slate-950 text-xs font-mono font-black flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg hover:brightness-110 active:scale-95"
                  >
                    <Download className="w-4 h-4" />
                    <span>DOWNLOAD .JSON FILE</span>
                  </button>
                </div>
              </div>

              {/* JSON String Preview Area */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                  <span className="font-bold">SERIALIZED BAND PRESET JSON STRING:</span>
                  <span className="text-cyan-400">READ-ONLY OUTPUT PREVIEW</span>
                </div>
                <pre className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-cyan-300/90 overflow-x-auto max-h-56 select-all font-mono">
                  {jsonString}
                </pre>
              </div>

              {/* Import Band Preset String Section */}
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-cyan-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono font-bold text-slate-200 flex items-center gap-1.5">
                    <Upload className="w-4 h-4 text-cyan-400" />
                    <span>LOAD / RESTORE SERIALIZED BAND PRESET JSON:</span>
                  </label>
                  <span className="text-[10px] font-mono text-slate-400">
                    Paste external JSON to load sequence
                  </span>
                </div>

                <textarea
                  value={importJsonText}
                  onChange={(e) => setImportJsonText(e.target.value)}
                  placeholder='Paste serialized Band Preset JSON string here (e.g. {"format": "dragon9ne-band-preset", ...})...'
                  className="w-full h-24 px-3 py-2 rounded-xl bg-slate-950 border border-cyan-500/30 text-xs font-mono text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 resize-none"
                />

                {importStatus && (
                  <div
                    className={`p-2.5 rounded-xl text-xs font-mono flex items-center gap-2 ${
                      importStatus.type === 'success'
                        ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40'
                        : 'bg-rose-950/80 text-rose-300 border border-rose-500/40'
                    }`}
                  >
                    {importStatus.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    )}
                    <span>{importStatus.message}</span>
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    id="btn-apply-import-preset"
                    onClick={handleImportJson}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:brightness-110 text-white font-mono font-bold text-xs flex items-center gap-2 transition-all cursor-pointer active:scale-95 shadow-md"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>LOAD & APPLY PRESET TO MATRIX</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: BAND POSTER / ALBUM ART (PNG) */}
          {activeTab === 'BAND_POSTER' && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-pink-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-pink-500/20 text-pink-300 border border-pink-500/40">
                      1920×1080 ULTRA-HD
                    </span>
                    <span className="text-xs font-mono text-yellow-300 font-bold">
                      {sexyBandMode ? '🔥 SEXY BAND GAME FACES ACTIVE' : 'STANDARD BAND MODE'}
                    </span>
                  </div>
                  <h3 className="text-base font-bold font-display text-white">
                    Cyberpunk Concert Tour Poster & Band Album Cover
                  </h3>
                  <p className="text-xs font-mono text-slate-400">
                    Generates a high-res collector poster with all 9 avatar musicians in their customized Game Faces, stage lighting, and comic sound bubbles.
                  </p>
                </div>

                <button
                  onClick={handleGeneratePoster}
                  className="w-full md:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-500 hover:brightness-110 text-white font-mono font-black text-xs flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-xl active:scale-95 whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  <span>RENDER & DOWNLOAD POSTER (PNG)</span>
                </button>
              </div>

              {/* Poster Configuration Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold">CONCERT TOUR TITLE:</label>
                  <input
                    type="text"
                    value={posterTitle}
                    onChange={(e) => setPosterTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-pink-500/30 text-white focus:outline-none focus:border-pink-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold">SUBTITLE / VENUE:</label>
                  <input
                    type="text"
                    value={posterSubtitle}
                    onChange={(e) => setPosterSubtitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-cyan-500/30 text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold">PRODUCER CREDITS:</label>
                  <input
                    type="text"
                    value={posterCredits}
                    onChange={(e) => setPosterCredits(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-yellow-500/30 text-white focus:outline-none focus:border-yellow-400"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-slate-900/90 border-t border-cyan-500/20 flex items-center justify-between text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-pink-400" />
            <span>Certified Hit Master Output • Web Audio & HTML5 Canvas High-Res Engine</span>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold transition-all cursor-pointer"
          >
            CLOSE
          </button>
        </div>
      </motion.div>
    </div>
  );
};
