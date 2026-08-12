import QRCode from 'qrcode';
import type { FrameTemplateId, GeneratorMode, PhotoTransform, UserBadgeData } from '../types';

interface DrawOptions {
  canvas: HTMLCanvasElement;
  mode: GeneratorMode;
  userImage: HTMLImageElement | null;
  transform: PhotoTransform;
  template: FrameTemplateId;
  badgeData: UserBadgeData;
}

// Theme color definitions for Format B (ID Card)
const THEME_STYLES = {
  cyan_cyber: {
    primaryGradient: ['#00f2fe', '#4facfe'],
    accent: '#00f2fe',
    badgeBg: 'rgba(0, 242, 254, 0.12)',
    badgeBorder: '#00f2fe',
    textHighlight: '#00f2fe',
    cardBg: ['#0b0f26', '#141c42', '#090c1e'],
  },
  sunset_glow: {
    primaryGradient: ['#ff4e50', '#f9d423'],
    accent: '#ff4e50',
    badgeBg: 'rgba(255, 78, 80, 0.15)',
    badgeBorder: '#ff4e50',
    textHighlight: '#ffd200',
    cardBg: ['#1e0a1b', '#38122a', '#100612'],
  },
  neon_emerald: {
    primaryGradient: ['#00f5a0', '#00d9f5'],
    accent: '#00f5a0',
    badgeBg: 'rgba(0, 245, 160, 0.15)',
    badgeBorder: '#00f5a0',
    textHighlight: '#00f5a0',
    cardBg: ['#061a14', '#0d382b', '#04100c'],
  },
  golden_hour: {
    primaryGradient: ['#ffe000', '#799f0c'],
    accent: '#ffe000',
    badgeBg: 'rgba(255, 224, 0, 0.15)',
    badgeBorder: '#ffe000',
    textHighlight: '#ffe000',
    cardBg: ['#1a1708', '#38300f', '#0f0d04'],
  },
  midnight_purple: {
    primaryGradient: ['#b92b27', '#1565c0'],
    accent: '#a855f7',
    badgeBg: 'rgba(168, 85, 247, 0.15)',
    badgeBorder: '#a855f7',
    textHighlight: '#c084fc',
    cardBg: ['#140a24', '#281245', '#0b0514'],
  },
};

export async function renderToCanvas({
  canvas,
  mode,
  userImage,
  transform,
  template,
  badgeData,
}: DrawOptions): Promise<void> {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  if (mode === 'PFP_FRAME') {
    // Format A: Square 1080x1080 canvas
    canvas.width = 1080;
    canvas.height = 1080;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawPFPFrame(ctx, userImage, transform, template, badgeData);
  } else {
    // Format B: Vertical ID Card 1080x1440 canvas
    canvas.width = 1080;
    canvas.height = 1440;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    await drawBuilderIDCard(ctx, userImage, transform, badgeData);
  }
}

// ----------------------------------------------------
// FORMAT A: PFP FRAME / OVERLAY RENDERING
// ----------------------------------------------------
function drawPFPFrame(
  ctx: CanvasRenderingContext2D,
  userImage: HTMLImageElement | null,
  transform: PhotoTransform,
  template: FrameTemplateId,
  badgeData: UserBadgeData
) {
  const size = 1080;
  const center = size / 2;

  // Dark background fill
  ctx.fillStyle = '#090b16';
  ctx.fillRect(0, 0, size, size);

  // 1. Draw User Photo clipped to frame area
  ctx.save();

  // Create clipping region based on template
  if (template === 'hacker_pass') {
    // Hexagonal / Rounded Rect mask
    const sizeOffset = 80;
    const r = 40;
    const x = sizeOffset;
    const y = sizeOffset;
    const w = size - sizeOffset * 2;
    const h = size - sizeOffset * 2;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    ctx.clip();
  } else {
    // Circular clip (default for PFP)
    const radius = 450;
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
  }

  // Background inside photo area
  ctx.fillStyle = '#13172e';
  ctx.fillRect(0, 0, size, size);

  // Draw user image with transform
  if (userImage) {
    drawTransformedImage(ctx, userImage, center, center, transform, 900, 900);
  } else {
    // Placeholder avatar fallback graphic
    drawPlaceholderAvatar(ctx, center, center, 450);
  }

  ctx.restore();

  // 2. Draw Frame Overlay Branding according to Template
  switch (template) {
    case 'cyber_wave':
      drawCyberWaveTemplate(ctx, size, badgeData);
      break;
    case 'sunset_vibe':
      drawSunsetVibeTemplate(ctx, size, badgeData);
      break;
    case 'hacker_pass':
      drawHackerPassTemplate(ctx, size, badgeData);
      break;
    case 'golden_vip':
      drawGoldenVipTemplate(ctx, size, badgeData);
      break;
    case 'goa_sunburst':
      drawGoaSunburstTemplate(ctx, size, badgeData);
      break;
  }
}

// ----------------------------------------------------
// FORMAT B: BUILDER ID CARD RENDERING
// ----------------------------------------------------
async function drawBuilderIDCard(
  ctx: CanvasRenderingContext2D,
  userImage: HTMLImageElement | null,
  transform: PhotoTransform,
  badgeData: UserBadgeData
) {
  const width = 1080;
  const height = 1440;
  const style = THEME_STYLES[badgeData.theme] || THEME_STYLES.cyan_cyber;

  // 1. Rich Textured Background
  const bgGradient = ctx.createLinearGradient(0, 0, width, height);
  bgGradient.addColorStop(0, style.cardBg[0]);
  bgGradient.addColorStop(0.5, style.cardBg[1]);
  bgGradient.addColorStop(1, style.cardBg[2]);
  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, width, height);

  // Decorative cyber grid background lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.lineWidth = 2;
  for (let i = 0; i < width; i += 60) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, height);
    ctx.stroke();
  }
  for (let j = 0; j < height; j += 60) {
    ctx.beginPath();
    ctx.moveTo(0, j);
    ctx.lineTo(width, j);
    ctx.stroke();
  }

  // Glowing background blobs
  const blob1 = ctx.createRadialGradient(200, 200, 20, 200, 200, 450);
  blob1.addColorStop(0, style.accent + '33');
  blob1.addColorStop(1, 'transparent');
  ctx.fillStyle = blob1;
  ctx.beginPath();
  ctx.arc(200, 200, 450, 0, Math.PI * 2);
  ctx.fill();

  const blob2 = ctx.createRadialGradient(880, 1100, 20, 880, 1100, 450);
  blob2.addColorStop(0, style.primaryGradient[0] + '33');
  blob2.addColorStop(1, 'transparent');
  ctx.fillStyle = blob2;
  ctx.beginPath();
  ctx.arc(880, 1100, 450, 0, Math.PI * 2);
  ctx.fill();

  // 2. Card Outer Border Frame
  ctx.lineWidth = 12;
  const frameGrad = ctx.createLinearGradient(0, 0, width, height);
  frameGrad.addColorStop(0, style.primaryGradient[0]);
  frameGrad.addColorStop(0.5, style.primaryGradient[1]);
  frameGrad.addColorStop(1, style.accent);
  ctx.strokeStyle = frameGrad;
  drawRoundedRect(ctx, 35, 35, width - 70, height - 70, 40, false, true);

  // Lanyard slot graphics at top
  ctx.fillStyle = '#060814';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, width / 2 - 70, 48, 140, 28, 14, true, true);

  // 3. Header Section (Event Title & Date)
  ctx.textAlign = 'center';

  // Event Name
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 64px "Outfit", sans-serif';
  ctx.shadowColor = style.accent;
  ctx.shadowBlur = 15;
  ctx.fillText('HH GOA 2026', width / 2, 145);
  ctx.shadowBlur = 0;

  // Subtitle / Date
  ctx.font = '700 22px "Space Grotesk", sans-serif';
  ctx.fillStyle = style.textHighlight;
  ctx.fillText('OFFICIAL BUILDER PASS  •  GOA, INDIA', width / 2, 185);

  // Decorative divider line
  const divGrad = ctx.createLinearGradient(140, 0, width - 140, 0);
  divGrad.addColorStop(0, 'transparent');
  divGrad.addColorStop(0.5, style.accent);
  divGrad.addColorStop(1, 'transparent');
  ctx.strokeStyle = divGrad;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(140, 210);
  ctx.lineTo(width - 140, 210);
  ctx.stroke();

  // 4. Photo Container Frame (Centered Avatar Box)
  const photoW = 400;
  const photoH = 400;
  const photoX = width / 2 - photoW / 2;
  const photoY = 235;
  const photoRadius = 32;

  // Draw Photo Glow / Shadow Box
  ctx.save();
  ctx.shadowColor = style.accent;
  ctx.shadowBlur = 25;
  ctx.fillStyle = '#0d1124';
  drawRoundedRect(ctx, photoX - 6, photoY - 6, photoW + 12, photoH + 12, photoRadius + 4, true, false);
  ctx.shadowBlur = 0;

  // Neon Photo Border Gradient
  const borderGrad = ctx.createLinearGradient(photoX, photoY, photoX + photoW, photoY + photoH);
  borderGrad.addColorStop(0, style.primaryGradient[0]);
  borderGrad.addColorStop(1, style.primaryGradient[1]);
  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = 8;
  drawRoundedRect(ctx, photoX - 6, photoY - 6, photoW + 12, photoH + 12, photoRadius + 4, false, true);

  // Clip Avatar Photo
  ctx.beginPath();
  drawRoundedRect(ctx, photoX, photoY, photoW, photoH, photoRadius, false, false);
  ctx.clip();

  ctx.fillStyle = '#161c36';
  ctx.fillRect(photoX, photoY, photoW, photoH);

  if (userImage) {
    drawTransformedImage(ctx, userImage, photoX + photoW / 2, photoY + photoH / 2, transform, photoW, photoH);
  } else {
    drawPlaceholderAvatar(ctx, photoX + photoW / 2, photoY + photoH / 2, photoW);
  }

  ctx.restore();

  // "VERIFIED BUILDER" ribbon badge across bottom of photo
  ctx.save();
  const ribbonY = photoY + photoH - 42;
  const ribbonGrad = ctx.createLinearGradient(photoX, 0, photoX + photoW, 0);
  ribbonGrad.addColorStop(0, style.primaryGradient[0]);
  ribbonGrad.addColorStop(1, style.primaryGradient[1]);
  ctx.fillStyle = ribbonGrad;
  ctx.fillRect(photoX + 20, ribbonY, photoW - 40, 46);

  ctx.fillStyle = '#070914';
  ctx.font = '900 20px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('⚡ VERIFIED BUILDER ⚡', photoX + photoW / 2, ribbonY + 30);
  ctx.restore();

  // 5. User Information Details
  const infoStartY = 695;

  // Name
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 54px "Outfit", sans-serif';
  const nameText = badgeData.name || 'Hacker Name';
  ctx.fillText(nameText, width / 2, infoStartY);

  // X / Twitter Handle
  ctx.font = '600 28px "Space Grotesk", sans-serif';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
  const handleText = badgeData.handle
    ? badgeData.handle.startsWith('@')
      ? badgeData.handle
      : `@${badgeData.handle}`
    : '@builder_goa';
  ctx.fillText(handleText, width / 2, infoStartY + 45);

  // Role / Stack Pill Badge
  ctx.save();
  const stackText = badgeData.role || '⚡ AI & Fullstack';
  ctx.font = '700 24px "Space Grotesk", sans-serif';
  const stackWidth = ctx.measureText(stackText).width + 50;
  const stackX = width / 2 - stackWidth / 2;
  const stackY = infoStartY + 72;

  ctx.fillStyle = style.badgeBg;
  ctx.strokeStyle = style.badgeBorder;
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, stackX, stackY, stackWidth, 52, 26, true, true);

  ctx.fillStyle = style.textHighlight;
  ctx.fillText(stackText, width / 2, stackY + 35);
  ctx.restore();

  // Generated Builder Title Banner Box
  ctx.save();
  const titleBoxY = infoStartY + 152;
  const titleBoxW = 860;
  const titleBoxX = width / 2 - titleBoxW / 2;
  const titleBoxH = 92;

  ctx.fillStyle = 'rgba(15, 20, 42, 0.88)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, titleBoxX, titleBoxY, titleBoxW, titleBoxH, 20, true, true);

  ctx.font = '700 18px "Space Grotesk", sans-serif';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.fillText('DESIGNATED BUILDER TITLE', width / 2, titleBoxY + 32);

  ctx.font = '800 28px "Outfit", sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = style.accent;
  ctx.shadowBlur = 10;
  ctx.fillText(badgeData.builderTitle || 'CHIEF SHIPPING OFFICER', width / 2, titleBoxY + 68);
  ctx.shadowBlur = 0;
  ctx.restore();

  // Track / Team Label
  ctx.font = '600 22px "Space Grotesk", sans-serif';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.fillText(`TRACK: ${badgeData.track || 'BUILD EVERYTHING'}`, width / 2, titleBoxY + 128);

  // 6. Footer Section with QR Code and Barcode ID
  const footerY = 1110;

  // Divider above footer
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(90, footerY);
  ctx.lineTo(width - 90, footerY);
  ctx.stroke();

  // QR Code on Left
  try {
    const qrUrl = badgeData.handle
      ? `https://x.com/${badgeData.handle.replace('@', '')}`
      : 'https://hhgoa2026.com';
    const qrDataUrl = await QRCode.toDataURL(qrUrl, {
      margin: 1,
      color: { dark: '#ffffff', light: '#00000000' },
    });
    const qrImg = new Image();
    qrImg.src = qrDataUrl;
    await new Promise((res) => {
      qrImg.onload = res;
    });

    ctx.drawImage(qrImg, 100, footerY + 25, 110, 110);
  } catch (err) {
    console.error('QR draw err:', err);
  }

  // QR label text
  ctx.textAlign = 'left';
  ctx.font = '700 18px "Space Grotesk", sans-serif';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.fillText('SCAN TO CONNECT', 230, footerY + 68);
  ctx.font = '500 16px "Space Grotesk", sans-serif';
  ctx.fillStyle = style.textHighlight;
  ctx.fillText(handleText, 230, footerY + 95);

  // Barcode & Pass ID on Right
  ctx.textAlign = 'right';
  ctx.font = '800 26px "Space Grotesk", sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(badgeData.badgeId || 'HHG26-8892', width - 100, footerY + 68);

  // Draw simulated barcode lines
  drawBarcodeGraphics(ctx, width - 350, footerY + 82, 45);

  // 7. Holographic Iridescent Overlay (If Enabled)
  if (badgeData.showHolo) {
    drawHolographicFoil(ctx, width, height);
  }

  // 8. Custom Stickers (If selected)
  if (badgeData.stickers && badgeData.stickers.length > 0) {
    drawBadgeStickers(ctx, badgeData.stickers);
  }
}

// ----------------------------------------------------
// TEMPLATE DRAWING HELPERS FOR FORMAT A
// ----------------------------------------------------
function drawCyberWaveTemplate(ctx: CanvasRenderingContext2D, size: number, badgeData: UserBadgeData) {
  const center = size / 2;

  // Outer Neon Rings
  ctx.save();
  ctx.lineWidth = 24;
  const grad = ctx.createConicGradient(0, center, center);
  grad.addColorStop(0, '#00f2fe');
  grad.addColorStop(0.33, '#4facfe');
  grad.addColorStop(0.66, '#ff4e50');
  grad.addColorStop(1, '#00f2fe');
  ctx.strokeStyle = grad;
  ctx.shadowColor = '#00f2fe';
  ctx.shadowBlur = 20;
  ctx.beginPath();
  ctx.arc(center, center, 465, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.restore();

  // Bottom Banner Ribbon
  const bannerY = size - 140;
  ctx.save();
  const bannerGrad = ctx.createLinearGradient(100, bannerY, size - 100, bannerY);
  bannerGrad.addColorStop(0, '#ff4e50');
  bannerGrad.addColorStop(0.5, '#f9d423');
  bannerGrad.addColorStop(1, '#00f2fe');
  ctx.fillStyle = bannerGrad;
  ctx.shadowColor = '#ff4e50';
  ctx.shadowBlur = 25;
  drawRoundedRect(ctx, 160, bannerY - 35, size - 320, 85, 42, true, false);
  ctx.shadowBlur = 0;

  ctx.fillStyle = '#080a16';
  ctx.font = '900 44px "Outfit", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HH GOA 2026', center, bannerY + 22);
  ctx.restore();

  // Top Badge Arch
  ctx.save();
  ctx.fillStyle = 'rgba(11, 15, 36, 0.9)';
  ctx.strokeStyle = '#00f2fe';
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, center - 180, 50, 360, 60, 30, true, true);

  ctx.fillStyle = '#00f2fe';
  ctx.font = '800 24px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(badgeData.role ? badgeData.role.toUpperCase() : 'BUILDER PASS', center, 90);
  ctx.restore();
}

function drawSunsetVibeTemplate(ctx: CanvasRenderingContext2D, size: number, badgeData: UserBadgeData) {
  const center = size / 2;

  // Warm Sunset Halo Ring
  ctx.save();
  ctx.lineWidth = 30;
  const sunsetGrad = ctx.createLinearGradient(0, 0, size, size);
  sunsetGrad.addColorStop(0, '#ff007f');
  sunsetGrad.addColorStop(0.5, '#ff4e50');
  sunsetGrad.addColorStop(1, '#f9d423');
  ctx.strokeStyle = sunsetGrad;
  ctx.shadowColor = '#ff4e50';
  ctx.shadowBlur = 30;
  ctx.beginPath();
  ctx.arc(center, center, 460, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.restore();

  // Top Sunset Header
  ctx.save();
  const topGrad = ctx.createLinearGradient(0, 0, size, 0);
  topGrad.addColorStop(0, '#ff007f');
  topGrad.addColorStop(1, '#f9d423');
  ctx.fillStyle = topGrad;
  drawRoundedRect(ctx, center - 220, 60, 440, 70, 35, true, false);

  ctx.fillStyle = '#0a0d1d';
  ctx.font = '900 36px "Outfit", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🌴 HH GOA 2026 🌴', center, 110);
  ctx.restore();

  // Bottom Name Badge
  ctx.save();
  ctx.fillStyle = 'rgba(10, 13, 29, 0.92)';
  ctx.strokeStyle = '#ff4e50';
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, center - 280, size - 140, 560, 80, 40, true, true);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 32px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(badgeData.name ? badgeData.name : 'GOA BUILDER', center, size - 88);
  ctx.restore();
}

function drawHackerPassTemplate(ctx: CanvasRenderingContext2D, size: number, badgeData: UserBadgeData) {
  // HUD Crosshairs and Corner Brackets
  ctx.save();
  ctx.strokeStyle = '#00f2fe';
  ctx.lineWidth = 8;

  const m = 50;
  const len = 70;

  // Top Left Corner
  ctx.beginPath();
  ctx.moveTo(m, m + len);
  ctx.lineTo(m, m);
  ctx.lineTo(m + len, m);
  ctx.stroke();

  // Top Right Corner
  ctx.beginPath();
  ctx.moveTo(size - m - len, m);
  ctx.lineTo(size - m, m);
  ctx.lineTo(size - m, m + len);
  ctx.stroke();

  // Bottom Left Corner
  ctx.beginPath();
  ctx.moveTo(m, size - m - len);
  ctx.lineTo(m, size - m);
  ctx.lineTo(m + len, size - m);
  ctx.stroke();

  // Bottom Right Corner
  ctx.beginPath();
  ctx.moveTo(size - m - len, size - m);
  ctx.lineTo(size - m, size - m);
  ctx.lineTo(size - m, size - m - len);
  ctx.stroke();

  // Top HUD Bar
  ctx.fillStyle = 'rgba(0, 242, 254, 0.15)';
  ctx.fillRect(m, m, size - m * 2, 60);

  ctx.fillStyle = '#00f2fe';
  ctx.font = '800 24px "Space Grotesk", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('// HH_GOA_2026 :: AUTHORIZED_BUILDER', m + 20, m + 38);

  ctx.textAlign = 'right';
  ctx.fillText('SYSTEM: ONLINE', size - m - 20, m + 38);

  // Bottom HUD Bar
  const bY = size - m - 70;
  ctx.fillStyle = 'rgba(0, 242, 254, 0.9)';
  ctx.fillRect(m, bY, size - m * 2, 70);

  ctx.fillStyle = '#050714';
  ctx.font = '900 36px "Outfit", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`HH GOA '26 • ${badgeData.handle || '@HACKER'}`, size / 2, bY + 48);

  ctx.restore();
}

function drawGoldenVipTemplate(ctx: CanvasRenderingContext2D, size: number, badgeData: UserBadgeData) {
  const center = size / 2;

  // Gold Ring
  ctx.save();
  ctx.lineWidth = 26;
  const goldGrad = ctx.createLinearGradient(0, 0, size, size);
  goldGrad.addColorStop(0, '#bf953f');
  goldGrad.addColorStop(0.25, '#fcf6ba');
  goldGrad.addColorStop(0.5, '#b38728');
  goldGrad.addColorStop(0.75, '#fbf5b7');
  goldGrad.addColorStop(1, '#aa771c');
  ctx.strokeStyle = goldGrad;
  ctx.shadowColor = '#fcf6ba';
  ctx.shadowBlur = 25;
  ctx.beginPath();
  ctx.arc(center, center, 465, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.restore();

  // VIP Ribbon Banner
  ctx.save();
  ctx.fillStyle = goldGrad;
  drawRoundedRect(ctx, center - 260, size - 140, 520, 80, 20, true, false);

  ctx.fillStyle = '#070914';
  ctx.font = '900 32px "Outfit", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`⭐ HH GOA VIP: ${badgeData.handle || 'BUILDER'} ⭐`, center, size - 88);
  ctx.restore();
}

function drawGoaSunburstTemplate(ctx: CanvasRenderingContext2D, size: number, badgeData: UserBadgeData) {
  const center = size / 2;

  // Wave Ring
  ctx.save();
  ctx.lineWidth = 24;
  const waveGrad = ctx.createLinearGradient(0, 0, size, 0);
  waveGrad.addColorStop(0, '#00f5a0');
  waveGrad.addColorStop(0.5, '#00d9f5');
  waveGrad.addColorStop(1, '#00f2fe');
  ctx.strokeStyle = waveGrad;
  ctx.beginPath();
  ctx.arc(center, center, 465, 0, Math.PI * 2);
  ctx.stroke();

  // Bottom Pill
  ctx.fillStyle = '#00f5a0';
  drawRoundedRect(ctx, center - 260, size - 140, 520, 80, 40, true, false);

  ctx.fillStyle = '#06140e';
  ctx.font = '900 34px "Outfit", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`🌴 HH GOA 2026 • ${badgeData.name || 'BUILDER'}`, center, size - 86);
  ctx.restore();
}

// ----------------------------------------------------
// GENERAL HELPER FUNCTIONS
// ----------------------------------------------------
function drawTransformedImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  centerX: number,
  centerY: number,
  transform: PhotoTransform,
  targetW: number = 800,
  targetH: number = 800
) {
  ctx.save();
  ctx.translate(centerX + transform.offsetX, centerY + transform.offsetY);
  ctx.rotate((transform.rotation * Math.PI) / 180);
  ctx.scale(transform.zoom * (transform.flipH ? -1 : 1), transform.zoom);

  // Object-fit: cover aspect ratio fitting calculation
  const imageAspect = img.width / img.height;
  const targetAspect = targetW / targetH;

  let drawW: number;
  let drawH: number;

  if (imageAspect > targetAspect) {
    drawH = targetH;
    drawW = targetH * imageAspect;
  } else {
    drawW = targetW;
    drawH = targetW / imageAspect;
  }

  ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.restore();
}

function drawPlaceholderAvatar(ctx: CanvasRenderingContext2D, centerX: number, centerY: number, size: number) {
  ctx.save();
  ctx.fillStyle = '#1c2448';
  ctx.fillRect(centerX - size / 2, centerY - size / 2, size, size);

  // Avatar Head Silhouette
  ctx.fillStyle = '#38477a';
  ctx.beginPath();
  ctx.arc(centerX, centerY - size * 0.1, size * 0.22, 0, Math.PI * 2);
  ctx.fill();

  // Body Silhouette
  ctx.beginPath();
  ctx.arc(centerX, centerY + size * 0.45, size * 0.38, Math.PI, Math.PI * 2);
  ctx.fill();

  // Text hint
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.font = '600 24px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Upload Your Photo', centerX, centerY + size * 0.35);
  ctx.restore();
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  fill: boolean,
  stroke: boolean
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();

  if (fill) ctx.fill();
  if (stroke) ctx.stroke();
}

function drawBarcodeGraphics(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  height: number
) {
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  let currX = x;
  const barPattern = [3, 1, 4, 2, 1, 5, 2, 1, 3, 4, 1, 2, 5, 2, 1, 3, 2, 4, 1, 3, 2];
  barPattern.forEach((w) => {
    ctx.fillRect(currX, y, w * 2.2, height);
    currX += w * 2.2 + 3;
  });
  ctx.restore();
}

function drawHolographicFoil(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.save();
  ctx.globalCompositeOperation = 'color-dodge';

  const holoGrad = ctx.createLinearGradient(0, 0, width, height);
  holoGrad.addColorStop(0, 'rgba(255, 0, 128, 0.12)');
  holoGrad.addColorStop(0.3, 'rgba(0, 242, 254, 0.18)');
  holoGrad.addColorStop(0.6, 'rgba(255, 215, 0, 0.15)');
  holoGrad.addColorStop(1, 'rgba(168, 85, 247, 0.12)');

  ctx.fillStyle = holoGrad;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
}

function drawBadgeStickers(ctx: CanvasRenderingContext2D, stickers: string[]) {
  const stickerPositions = [
    { x: 180, y: 320, rot: -10, bg: '#ff007f' },
    { x: 890, y: 580, rot: 8, bg: '#00f2fe' },
    { x: 190, y: 940, rot: -6, bg: '#00f5a0' },
  ];

  stickers.slice(0, 3).forEach((stickerText, idx) => {
    const pos = stickerPositions[idx];
    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.rotate((pos.rot * Math.PI) / 180);

    ctx.font = '800 20px "Space Grotesk", "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
    const textW = ctx.measureText(stickerText).width + 24;

    // Sticker shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.fillRect(-textW / 2 + 3, -18 + 3, textW, 36);

    // Sticker background
    ctx.fillStyle = pos.bg;
    ctx.fillRect(-textW / 2, -18, textW, 36);

    // Sticker text
    ctx.fillStyle = '#060814';
    ctx.textAlign = 'center';
    ctx.fillText(stickerText, 0, 7);

    ctx.restore();
  });
}
