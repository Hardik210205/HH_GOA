import { ImageCropState, BuilderDetails, CanvasTheme } from '../types';

// Polyfill fallback for CanvasRenderingContext2D.roundRect if missing in older browsers
if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (x: number, y: number, w: number, h: number, radii: number | number[]) {
    const r = typeof radii === 'number' ? radii : (radii[0] || 0);
    this.beginPath();
    this.moveTo(x + r, y);
    this.arcTo(x + w, y, x + w, y + h, r);
    this.arcTo(x + w, y + h, x, y + h, r);
    this.arcTo(x, y + h, x, y, r);
    this.arcTo(x, y, x + w, y, r);
    this.closePath();
    return this;
  };
}

// Color Palette Schemes
const THEME_PALETTES: Record<CanvasTheme, { primary: string; accent: string; secondary: string; bg: string; text: string }> = {
  emerald: {
    primary: '#0F3D2E',  // Deep Forest Green
    accent: '#EC1868',   // Hot Pink
    secondary: '#F4C21A',// Mustard Gold
    bg: '#F5EFE0',       // Warm Cream
    text: '#F5EFE0'
  },
  sunset: {
    primary: '#7A1C4B',  // Deep Sunset Purple
    accent: '#F4C21A',   // Sunburst Gold
    secondary: '#FF5722',// Sunset Coral
    bg: '#FFF7E6',       // Light Sand
    text: '#FFF7E6'
  },
  ocean: {
    primary: '#0A3A52',  // Deep Ocean Blue
    accent: '#26C6DA',   // Cyan Water
    secondary: '#F4C21A',// Gold Palm
    bg: '#EBF8FA',       // Soft Foam
    text: '#EBF8FA'
  }
};

// Helper to draw palm tree icon on canvas
function drawPalmTree(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string
) {
  ctx.save();
  ctx.translate(x, y);
  const scale = size / 40;
  ctx.scale(scale, scale);
  ctx.translate(-20, -20);

  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';

  // Trunk
  ctx.beginPath();
  ctx.moveTo(18, 36);
  ctx.quadraticCurveTo(22, 24, 19, 14);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(22, 36);
  ctx.quadraticCurveTo(25, 25, 21, 14);
  ctx.stroke();

  // Leaves
  const leaves = [
    { startX: 20, startY: 14, cpX: 10, cpY: 6, endX: 4, endY: 16 },
    { startX: 20, startY: 14, cpX: 30, cpY: 6, endX: 36, endY: 16 },
    { startX: 20, startY: 14, cpX: 8, cpY: 16, endX: 6, endY: 26 },
    { startX: 20, startY: 14, cpX: 32, cpY: 16, endX: 34, endY: 26 },
    { startX: 20, startY: 14, cpX: 20, cpY: 2, endX: 20, endY: 4 }
  ];

  leaves.forEach(leaf => {
    ctx.beginPath();
    ctx.moveTo(leaf.startX, leaf.startY);
    ctx.quadraticCurveTo(leaf.cpX, leaf.cpY, leaf.endX, leaf.endY);
    ctx.stroke();
  });

  // Coconuts
  ctx.beginPath();
  ctx.arc(17, 16, 2.5, 0, Math.PI * 2);
  ctx.arc(22, 16, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Render Builder ID Pass (1200 x 630 - OG Card Standard)
 */
export function drawBuilderIDCard(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  cropState: ImageCropState,
  details: BuilderDetails
) {
  const palette = THEME_PALETTES[details.theme] || THEME_PALETTES.emerald;
  const width = 1200;
  const height = 630;

  // Clear canvas
  ctx.clearRect(0, 0, width, height);

  // 1. Outer Canvas Background
  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle background grid of dots
  ctx.fillStyle = `${palette.primary}12`;
  for (let x = 30; x < width; x += 60) {
    for (let y = 30; y < height; y += 60) {
      ctx.fillRect(x, y, 4, 4);
    }
  }

  // 2. Main Badge Card Container
  const marginX = 45;
  const marginY = 45;
  const cardW = width - marginX * 2; // 1110px
  const cardH = height - marginY * 2; // 540px
  const cardX = marginX;
  const cardY = marginY;

  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.25)';
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 12;

  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 28);
  ctx.fillStyle = palette.primary;
  ctx.fill();

  ctx.strokeStyle = palette.secondary;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.restore();

  // Dashed inner accent border (Single signature motif)
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(cardX + 14, cardY + 14, cardW - 28, cardH - 28, 18);
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = `${palette.accent}80`;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();

  // 3. Top Center Lanyard Hole / Badge Clip Cutout
  const clipW = 110;
  const clipH = 22;
  const clipX = cardX + cardW / 2 - clipW / 2;
  const clipY = cardY + 12;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(clipX, clipY, clipW, clipH, 11);
  ctx.fillStyle = palette.bg;
  ctx.fill();
  ctx.strokeStyle = palette.secondary;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = palette.accent;
  ctx.fillRect(clipX + 25, clipY + 5, clipW - 50, 12);
  ctx.restore();

  // 4. LEFT SECTION: Photo Display Slot
  const photoSize = 350;
  const photoX = cardX + 45;
  const photoY = cardY + (cardH - photoSize) / 2 + 10;
  const photoCenterX = photoX + photoSize / 2;
  const photoCenterY = photoY + photoSize / 2;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(photoX, photoY, photoSize, photoSize, 24);
  ctx.fillStyle = '#164E3D';
  ctx.fill();
  ctx.strokeStyle = palette.secondary;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.restore();

  // Render User Photo clipped inside left photo slot
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(photoX + 4, photoY + 4, photoSize - 8, photoSize - 8, 20);
  ctx.clip();

  if (img) {
    ctx.save();
    const drawX = photoCenterX + cropState.x * 2;
    const drawY = photoCenterY + cropState.y * 2;
    ctx.translate(drawX, drawY);
    ctx.rotate((cropState.rotation * Math.PI) / 180);
    ctx.scale(cropState.scale, cropState.scale);

    const imgAspect = img.width / img.height;
    let renderW = photoSize;
    let renderH = photoSize;

    if (imgAspect > 1) {
      renderW = photoSize * imgAspect;
    } else {
      renderH = photoSize / imgAspect;
    }

    ctx.drawImage(img, -renderW / 2, -renderH / 2, renderW, renderH);
    ctx.restore();
  } else {
    ctx.fillStyle = palette.bg;
    ctx.font = '600 24px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Upload Photo', photoCenterX, photoCenterY - 15);
    drawPalmTree(ctx, photoCenterX, photoCenterY + 30, 45, palette.secondary);
  }

  ctx.restore();

  // Photo Badge Overlay Chip
  ctx.save();
  const chipR = 30;
  const photoChipX = photoX + photoSize - 20;
  const photoChipY = photoY + photoSize - 20;
  ctx.beginPath();
  ctx.arc(photoChipX, photoChipY, chipR, 0, Math.PI * 2);
  ctx.fillStyle = palette.accent;
  ctx.fill();
  ctx.strokeStyle = palette.bg;
  ctx.lineWidth = 4;
  ctx.stroke();
  drawPalmTree(ctx, photoChipX, photoChipY, 34, palette.bg);
  ctx.restore();

  // 5. RIGHT SECTION: Details & Typography
  const rightX = photoX + photoSize + 45;
  let currentY = cardY + 75;

  // Header Title: "HH GOA 2026"
  ctx.save();
  ctx.fillStyle = palette.secondary;
  ctx.font = '900 44px "Fraunces", "Playfair Display", serif';
  ctx.fillText('HH GOA 2026', rightX, currentY);

  // Pass Label Pill
  const passLabelText = 'OFFICIAL BUILDER PASS';
  ctx.font = '800 13px "Space Grotesk", "Inter", sans-serif';
  const passMetrics = ctx.measureText(passLabelText);
  const passW = passMetrics.width + 24;
  const passX = cardX + cardW - passW - 40;

  ctx.beginPath();
  ctx.roundRect(passX, currentY - 28, passW, 32, 16);
  ctx.fillStyle = palette.accent;
  ctx.fill();
  ctx.strokeStyle = palette.bg;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(passLabelText, passX + 12, currentY - 8);
  ctx.restore();

  // Horizontal Accent Line under header
  currentY += 18;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(rightX, currentY);
  ctx.lineTo(cardX + cardW - 40, currentY);
  ctx.strokeStyle = `${palette.secondary}60`;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // Card ID Tag
  currentY += 35;
  ctx.save();
  ctx.fillStyle = `${palette.bg}B3`;
  ctx.font = '600 14px "Space Grotesk", sans-serif';
  ctx.fillText('CARD ID:', rightX, currentY);

  ctx.fillStyle = palette.bg;
  ctx.font = '800 18px "Space Grotesk", monospace';
  ctx.fillText(details.cardId || 'HH26-9K82', rightX + 75, currentY);
  ctx.restore();

  // Builder Name
  const nameText = details.name.trim();
  if (nameText) {
    currentY += 40;
    ctx.save();
    ctx.fillStyle = `${palette.secondary}CC`;
    ctx.font = '600 13px "Space Grotesk", sans-serif';
    ctx.fillText('BUILDER NAME', rightX, currentY);

    currentY += 32;
    ctx.fillStyle = palette.bg;
    ctx.font = '800 34px "Fraunces", "Playfair Display", serif';
    ctx.fillText(nameText, rightX, currentY);
    ctx.restore();
  }

  // Builder Stack / Role
  const stackText = details.stack.trim();
  if (stackText) {
    currentY += 36;
    ctx.save();
    ctx.fillStyle = `${palette.secondary}CC`;
    ctx.font = '600 13px "Space Grotesk", sans-serif';
    ctx.fillText('STACK / ROLE', rightX, currentY);

    currentY += 26;
    ctx.font = '700 16px "Inter", sans-serif';
    const stackMetrics = ctx.measureText(stackText);
    const stackPillW = Math.max(140, stackMetrics.width + 28);
    const stackPillH = 34;

    ctx.beginPath();
    ctx.roundRect(rightX, currentY - 22, stackPillW, stackPillH, 17);
    ctx.fillStyle = `${palette.bg}1A`;
    ctx.fill();
    ctx.strokeStyle = palette.secondary;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = palette.secondary;
    ctx.fillText(stackText, rightX + 14, currentY);
    ctx.restore();
  }

  // Auto-Generated Builder Title Badge
  const titleText = details.builderTitle.trim();
  if (titleText) {
    currentY += 40;
    ctx.save();
    ctx.fillStyle = `${palette.secondary}CC`;
    ctx.font = '600 13px "Space Grotesk", sans-serif';
    ctx.fillText('BUILDER TITLE', rightX, currentY);

    currentY += 30;
    ctx.font = '800 19px "Space Grotesk", "Inter", sans-serif';
    const titleMetrics = ctx.measureText(titleText);
    const titlePillW = Math.max(180, titleMetrics.width + 36);
    const titlePillH = 40;

    ctx.beginPath();
    ctx.roundRect(rightX, currentY - 26, titlePillW, titlePillH, 20);
    ctx.fillStyle = palette.accent;
    ctx.fill();
    ctx.strokeStyle = palette.bg;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(titleText, rightX + 18, currentY);
    ctx.restore();
  }

  // Bottom Right Badge Footer
  const footerY = cardY + cardH - 32;
  ctx.save();
  const hashText = '#FrameInGoa';
  ctx.font = '800 16px "Space Grotesk", sans-serif';
  ctx.fillStyle = palette.secondary;
  ctx.fillText(hashText, cardX + cardW - 160, footerY);

  ctx.fillStyle = `${palette.bg}99`;
  ctx.font = '600 13px "Space Grotesk", sans-serif';
  ctx.fillText('OCTOBER 2026 • GOA, INDIA', rightX, footerY);
  ctx.restore();
}
