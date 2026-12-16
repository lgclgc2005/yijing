// Reusable painterly HTML5 Canvas helpers for high-definition Memory Realm wallpapers

export function drawSkyGradient(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  stops: Array<[number, string]>
) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  stops.forEach(([pos, color]) => g.addColorStop(pos, color));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function drawRadialGlow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  innerColor: string,
  outerColor = 'rgba(0,0,0,0)'
) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, innerColor);
  g.addColorStop(1, outerColor);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function drawStars(
  ctx: CanvasRenderingContext2D,
  w: number,
  maxH: number,
  count: number,
  seed = 1
) {
  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = 0; i < count; i++) {
    const x = rand() * w;
    const y = rand() * maxH;
    const r = 0.7 + rand() * 2.1;
    const alpha = 0.35 + rand() * 0.65;
    ctx.fillStyle = `rgba(255, 250, 235, ${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    if (r > 2.2) {
      ctx.strokeStyle = `rgba(255, 245, 210, ${alpha * 0.6})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x - r * 3, y);
      ctx.lineTo(x + r * 3, y);
      ctx.moveTo(x, y - r * 3);
      ctx.lineTo(x, y + r * 3);
      ctx.stroke();
    }
  }
}

export function drawCrescentMoon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color = '#FFF4C2',
  bgCut = '#1C1D42'
) {
  drawRadialGlow(ctx, x, y, r * 3.2, 'rgba(255, 242, 185, 0.32)');
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = bgCut;
  ctx.beginPath();
  ctx.arc(x + r * 0.42, y - r * 0.16, r * 0.86, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawFullMoon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color = '#FFF5D6',
  glow = 'rgba(255, 238, 180, 0.38)'
) {
  drawRadialGlow(ctx, x, y, r * 3.4, glow);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function drawCloud(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  color = 'rgba(255, 232, 246, 0.42)'
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.arc(32, -8, 42, 0, Math.PI * 2);
  ctx.arc(70, -2, 34, 0, Math.PI * 2);
  ctx.arc(98, 8, 24, 0, Math.PI * 2);
  ctx.arc(-28, 10, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawBird(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color = '#FFFFFF'
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.14);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - size, y + size * 0.1);
  ctx.quadraticCurveTo(x - size * 0.45, y - size * 0.55, x, y);
  ctx.quadraticCurveTo(x + size * 0.45, y - size * 0.55, x + size, y + size * 0.1);
  ctx.stroke();
  ctx.restore();
}

export function drawButterfly(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  wingColor = '#46C7FF',
  accent = '#B8F0FF'
) {
  ctx.save();
  ctx.translate(x, y);
  drawRadialGlow(ctx, 0, 0, size * 1.9, `${wingColor}55`);
  ctx.fillStyle = wingColor;
  // left upper/lower wings
  ctx.beginPath();
  ctx.ellipse(-size * 0.52, -size * 0.28, size * 0.58, size * 0.38, -0.45, 0, Math.PI * 2);
  ctx.ellipse(-size * 0.36, size * 0.32, size * 0.36, size * 0.24, 0.3, 0, Math.PI * 2);
  // right upper/lower wings
  ctx.ellipse(size * 0.52, -size * 0.28, size * 0.58, size * 0.38, 0.45, 0, Math.PI * 2);
  ctx.ellipse(size * 0.36, size * 0.32, size * 0.36, size * 0.24, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(-size * 0.5, -size * 0.28, size * 0.16, 0, Math.PI * 2);
  ctx.arc(size * 0.5, -size * 0.28, size * 0.16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1E1B3A';
  ctx.fillRect(-size * 0.08, -size * 0.45, size * 0.16, size * 0.9);
  ctx.restore();
}

export function drawCrystalCluster(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  mainColor = '#B08CFF',
  highlight = '#E8F6FF'
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  drawRadialGlow(ctx, 0, -24, 60, 'rgba(176, 140, 255, 0.45)');
  const shards = [
    { dx: -20, h: 42, w: 14, rot: -0.3 },
    { dx: 18, h: 38, w: 13, rot: 0.32 },
    { dx: 0, h: 58, w: 18, rot: 0 },
  ];
  shards.forEach((sh) => {
    ctx.save();
    ctx.translate(sh.dx, 0);
    ctx.rotate(sh.rot);
    ctx.fillStyle = mainColor;
    ctx.beginPath();
    ctx.moveTo(-sh.w / 2, 0);
    ctx.lineTo(-sh.w * 0.4, -sh.h * 0.72);
    ctx.lineTo(0, -sh.h);
    ctx.lineTo(sh.w * 0.4, -sh.h * 0.72);
    ctx.lineTo(sh.w / 2, 0);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = highlight;
    ctx.globalAlpha = 0.65;
    ctx.beginPath();
    ctx.moveTo(0, -sh.h);
    ctx.lineTo(-sh.w * 0.35, -sh.h * 0.72);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });
  ctx.restore();
}

export function drawLantern(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color = '#FF5548',
  glow = 'rgba(255, 160, 80, 0.55)'
) {
  drawRadialGlow(ctx, x, y, r * 3.5, glow);
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, r * 0.85, r, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFE299';
  ctx.globalAlpha = 0.55;
  ctx.beginPath();
  ctx.ellipse(x, y, r * 0.4, r * 0.68, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#2B1B17';
  ctx.fillRect(x - r * 0.4, y - r * 1.05, r * 0.8, r * 0.2);
  ctx.fillRect(x - r * 0.35, y + r * 0.88, r * 0.7, r * 0.18);
  ctx.strokeStyle = '#F2C66D';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y + r * 1.05);
  ctx.lineTo(x, y + r * 1.6);
  ctx.stroke();
  ctx.restore();
}

export function drawPineTree(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  h: number,
  color = '#1E3C42',
  snow = false
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#3B2820';
  ctx.fillRect(-h * 0.06, -h * 0.2, h * 0.12, h * 0.22);
  for (let i = 0; i < 3; i++) {
    const ty = -h * (0.28 + i * 0.24);
    const tw = h * (0.36 - i * 0.08);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, ty - h * 0.34);
    ctx.lineTo(-tw, ty);
    ctx.lineTo(tw, ty);
    ctx.closePath();
    ctx.fill();
    if (snow) {
      ctx.fillStyle = 'rgba(235, 245, 255, 0.85)';
      ctx.beginPath();
      ctx.moveTo(0, ty - h * 0.34);
      ctx.lineTo(-tw * 0.55, ty - h * 0.15);
      ctx.lineTo(tw * 0.55, ty - h * 0.15);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawFlower(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * r * 0.75, Math.sin(a) * r * 0.75, r * 0.55, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#FFE47A';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
