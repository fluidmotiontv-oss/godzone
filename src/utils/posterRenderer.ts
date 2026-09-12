import { AvatarData, GameFaceStyle } from '../types';

export interface PosterRenderOptions {
  title: string;
  subtitle: string;
  bpm: number;
  sexyBandMode: boolean;
  globalGameFace?: GameFaceStyle;
  customCredits: string;
}

/**
 * Draws the high-res 1920x1080 concert tour poster / album cover on a canvas and triggers download.
 */
export function generateConcertTourPoster(
  avatars: AvatarData[],
  options: PosterRenderOptions
): { dataUrl: string; download: () => void } {
  const canvas = document.createElement('canvas');
  const width = 1920;
  const height = 1080;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not get 2D context');

  // 1. Cyberpunk Dark Cosmic Gradient Background
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, '#020617');
  bgGrad.addColorStop(0.5, '#070b1e');
  bgGrad.addColorStop(1, '#020617');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Stage Horizon Grid Lines
  ctx.strokeStyle = 'rgba(0, 243, 255, 0.15)';
  ctx.lineWidth = 1.5;
  const gridYStart = 500;
  for (let y = gridYStart; y < height; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
  // Perspective vanishing lines
  const vanishX = width / 2;
  const vanishY = gridYStart - 100;
  for (let x = -400; x <= width + 400; x += 120) {
    ctx.beginPath();
    ctx.moveTo(vanishX, vanishY);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  // 3. Stage Stadium Spotlights & Laser Beams
  const laserColors = ['#ff007f', '#00f3ff', '#ffd700', '#39ff14', '#a855f7'];
  for (let i = 0; i < 8; i++) {
    const startX = (width / 9) * (i + 1);
    const grad = ctx.createRadialGradient(startX, 0, 10, startX, 600, 450);
    grad.addColorStop(0, `${laserColors[i % laserColors.length]}66`);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(startX, 0);
    ctx.lineTo(startX - 180, height);
    ctx.lineTo(startX + 180, height);
    ctx.closePath();
    ctx.fill();
  }

  // 4. Header & Tour Typography
  ctx.textAlign = 'center';
  
  // Top Badge
  ctx.fillStyle = options.sexyBandMode ? '#ff007f' : '#00f3ff';
  ctx.font = 'bold 20px monospace';
  ctx.fillText(
    options.sexyBandMode
      ? '★ SEXY BAND MODE ACTIVATED • ALL GAME FACES ON • NO LIMIT ★'
      : '★ 54-MINUTE QUANTUM HARMONIC TOUR • 9 D\'S A BAR ECOSYSTEM ★',
    width / 2,
    65
  );

  // Main Display Title
  ctx.font = '900 68px "Orbitron", sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = options.sexyBandMode ? '#ff007f' : '#00f3ff';
  ctx.shadowBlur = 30;
  ctx.fillText(options.title.toUpperCase(), width / 2, 135);
  ctx.shadowBlur = 0;

  // Subtitle / BPM Badge
  ctx.font = '600 24px monospace';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText(`${options.subtitle}  |  ${options.bpm} BPM POLY-METER FUNK MATRIX`, width / 2, 175);

  // 5. Draw 3x3 Band Musician Formation (3 rows of 3)
  const cols = 3;
  const rows = 3;
  const startX = 220;
  const startY = 250;
  const colSpacing = 500;
  const rowSpacing = 240;

  avatars.forEach((avatar, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = startX + col * colSpacing;
    const y = startY + row * rowSpacing;

    const custom = avatar.cartoonMusician.visualCustomization;
    const activeGameFace = options.sexyBandMode
      ? (options.globalGameFace || custom?.gameFace || 'SEXY_FIERCE')
      : (custom?.gameFace || 'CALM_GROOVER');

    const cardWidth = 460;
    const cardHeight = 210;

    // Card Glass Background
    ctx.fillStyle = 'rgba(11, 19, 41, 0.85)';
    ctx.strokeStyle = avatar.accentColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x - cardWidth / 2, y, cardWidth, cardHeight, 16);
    ctx.fill();
    ctx.stroke();

    // Glow Halo behind avatar
    const haloGrad = ctx.createRadialGradient(x - 140, y + 105, 10, x - 140, y + 105, 90);
    haloGrad.addColorStop(0, `${avatar.accentColor}55`);
    haloGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(x - 140, y + 105, 90, 0, Math.PI * 2);
    ctx.fill();

    // Avatar Avatar Circle Icon Base
    ctx.fillStyle = '#030712';
    ctx.strokeStyle = avatar.secondaryColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x - 140, y + 105, 60, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Game Face & Musician Avatar Drawing
    drawAvatarGameFaceCanvas(ctx, x - 140, y + 105, avatar, activeGameFace);

    // Text Information
    ctx.textAlign = 'left';
    // Slot & Codename
    ctx.font = 'bold 14px monospace';
    ctx.fillStyle = avatar.accentColor;
    ctx.fillText(`0${avatar.matrixSlot} // ${avatar.codename}`, x - 60, y + 45);

    // Musician Name
    ctx.font = 'bold 22px "Orbitron", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(avatar.name, x - 60, y + 75);

    // Instrument
    ctx.font = '600 15px monospace';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`🎸 ${avatar.cartoonMusician.instrumentName}`, x - 60, y + 105);

    // Game Face Badge
    ctx.fillStyle = options.sexyBandMode ? '#ff007f' : '#22c55e';
    ctx.font = 'bold 12px monospace';
    ctx.fillText(`GAME FACE: [${activeGameFace.replace('_', ' ')}]`, x - 60, y + 130);

    // Comic Sound Bubble Text
    const bubbleText = custom?.customComicBubble || avatar.cartoonMusician.comicBubble;
    ctx.fillStyle = '#fde047';
    ctx.font = '900 13px sans-serif';
    ctx.fillText(`💬 "${bubbleText}"`, x - 60, y + 155);

    // Triad Tag
    ctx.fillStyle = '#64748b';
    ctx.font = '11px monospace';
    ctx.fillText(`TRIAD ${avatar.triadNumber} • ${avatar.role}`, x - 60, y + 180);
  });

  // 6. Bottom Banner & Credits
  ctx.textAlign = 'center';
  ctx.fillStyle = '#334155';
  ctx.fillRect(0, height - 60, width, 60);

  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 14px monospace';
  ctx.fillText(
    `NIGHT FISH & DRAGON9NE AUDIOVISUAL BAND • ${options.customCredits} • CERTIFIED PLATINUM #1 HIT`,
    width / 2,
    height - 25
  );

  const dataUrl = canvas.toDataURL('image/png');
  const download = () => {
    const link = document.createElement('a');
    link.download = `Dragon9ne_Band_Concert_Poster_${Date.now()}.png`;
    link.href = dataUrl;
    link.click();
  };

  return { dataUrl, download };
}

/**
 * Draws specific Game Faces on canvas.
 */
function drawAvatarGameFaceCanvas(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  avatar: AvatarData,
  gameFace: GameFaceStyle
) {
  ctx.save();

  // Draw Game Face Aura FX
  if (gameFace === 'SEXY_FIERCE') {
    // Hot neon glowing eyes & aggressive predator slit eyes
    ctx.fillStyle = '#ff007f';
    ctx.beginPath();
    ctx.arc(cx, cy, 32, 0, Math.PI * 2);
    ctx.fill();

    // Fierce glowing slit eyes
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(cx - 12, cy - 6, 8, 3, Math.PI / 8, 0, Math.PI * 2);
    ctx.ellipse(cx + 12, cy - 6, 8, 3, -Math.PI / 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#00f3ff';
    ctx.beginPath();
    ctx.ellipse(cx - 12, cy - 6, 2, 5, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 12, cy - 6, 2, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Laser smirk
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx + 4, cy + 12, 10, 0.1, Math.PI * 0.85);
    ctx.stroke();
  } else if (gameFace === 'CYBER_SHADES') {
    // Holographic Cyberpunk Visor
    ctx.fillStyle = '#030712';
    ctx.beginPath();
    ctx.arc(cx, cy, 30, 0, Math.PI * 2);
    ctx.fill();

    // Wrap around neon visor
    ctx.fillStyle = '#00f3ff';
    ctx.shadowColor = '#00f3ff';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.roundRect(cx - 24, cy - 12, 48, 14, 4);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Laser Equalizer on shades
    ctx.fillStyle = '#ffffff';
    for (let k = 0; k < 6; k++) {
      ctx.fillRect(cx - 20 + k * 7, cy - 10, 4, 8);
    }
  } else if (gameFace === 'BEAST_HYPER') {
    // Blazing Overdrive Dragon Flames
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(cx, cy, 32, 0, Math.PI * 2);
    ctx.fill();

    // Horns / Spikes
    ctx.fillStyle = '#ffd700';
    ctx.beginPath();
    ctx.moveTo(cx - 16, cy - 25);
    ctx.lineTo(cx - 28, cy - 45);
    ctx.lineTo(cx - 6, cy - 28);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx + 16, cy - 25);
    ctx.lineTo(cx + 28, cy - 45);
    ctx.lineTo(cx + 6, cy - 28);
    ctx.fill();

    // Fire Eyes
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx - 10, cy - 4, 6, 0, Math.PI * 2);
    ctx.arc(cx + 10, cy - 4, 6, 0, Math.PI * 2);
    ctx.fill();
  } else if (gameFace === 'WAR_PAINT') {
    // Tribal Neon War Paint
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(cx, cy, 30, 0, Math.PI * 2);
    ctx.fill();

    // Glowing Neon Stripes
    ctx.strokeStyle = '#39ff14';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(cx - 22, cy - 4);
    ctx.lineTo(cx - 6, cy + 8);
    ctx.moveTo(cx - 22, cy + 4);
    ctx.lineTo(cx - 6, cy + 16);

    ctx.moveTo(cx + 22, cy - 4);
    ctx.lineTo(cx + 6, cy + 8);
    ctx.moveTo(cx + 22, cy + 4);
    ctx.lineTo(cx + 6, cy + 16);
    ctx.stroke();

    ctx.fillStyle = '#39ff14';
    ctx.beginPath();
    ctx.arc(cx - 10, cy - 8, 4, 0, Math.PI * 2);
    ctx.arc(cx + 10, cy - 8, 4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // CALM_GROOVER
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.arc(cx, cy, 30, 0, Math.PI * 2);
    ctx.fill();

    // Cool gold shades
    ctx.fillStyle = '#030712';
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx - 10, cy - 5, 8, 0, Math.PI * 2);
    ctx.arc(cx + 10, cy - 5, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx - 2, cy - 5);
    ctx.lineTo(cx + 2, cy - 5);
    ctx.stroke();

    // Chill smile
    ctx.beginPath();
    ctx.arc(cx, cy + 8, 8, 0, Math.PI);
    ctx.stroke();
  }

  ctx.restore();
}
