import {
  drawBird,
  drawButterfly,
  drawCloud,
  drawCrescentMoon,
  drawCrystalCluster,
  drawFlower,
  drawFullMoon,
  drawLantern,
  drawPineTree,
  drawRadialGlow,
  drawSkyGradient,
  drawStars,
} from './artPrimitives';

type Painter = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

// 1. 云端秘境 - Floating castle, crescent moon (top-left), 3 white birds, left waterfall, 3 blue butterflies, wooden bridge with 2 warm lanterns, white fox on stone (bottom-right), 2 purple-cyan crystal clusters
const paintCloudKingdom: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#181838'],
    [0.32, '#352A5E'],
    [0.62, '#73538A'],
    [0.82, '#C08AA2'],
    [1, '#2D274D'],
  ]);
  drawStars(ctx, w, h * 0.48, 55, 11);
  drawCrescentMoon(ctx, w * 0.34, h * 0.16, w * 0.055, '#FFF5C4', '#28214D');

  // Sunset pink-violet clouds
  drawCloud(ctx, w * 0.12, h * 0.27, 1.35, 'rgba(244, 188, 206, 0.35)');
  drawCloud(ctx, w * 0.65, h * 0.25, 1.25, 'rgba(220, 170, 224, 0.34)');
  drawCloud(ctx, w * 0.36, h * 0.56, 1.6, 'rgba(255, 222, 232, 0.28)');

  // 3 White birds flying around castle
  drawBird(ctx, w * 0.46, h * 0.27, 15, '#FFFFFF');
  drawBird(ctx, w * 0.72, h * 0.23, 18, '#FFFFFF');
  drawBird(ctx, w * 0.79, h * 0.29, 13, '#FFF8E8');

  // Small distant floating rocks
  const drawIsland = (cx: number, cy: number, rx: number, ry: number) => {
    ctx.fillStyle = '#4B4463';
    ctx.beginPath();
    ctx.moveTo(cx - rx, cy);
    ctx.lineTo(cx - rx * 0.55, cy + ry * 1.4);
    ctx.lineTo(cx + rx * 0.08, cy + ry * 1.85);
    ctx.lineTo(cx + rx * 0.62, cy + ry * 1.2);
    ctx.lineTo(cx + rx, cy);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#5FA36E';
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry * 0.32, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  drawIsland(w * 0.37, h * 0.38, 34, 24);
  drawIsland(w * 0.85, h * 0.42, 50, 38);
  drawIsland(w * 0.38, h * 0.59, 55, 36);

  // Center main floating island & fairytale castle
  drawIsland(w * 0.58, h * 0.46, 135, 68);
  // Castle base & towers
  ctx.fillStyle = '#EFE9DD';
  ctx.fillRect(w * 0.49, h * 0.34, w * 0.18, h * 0.11);
  // 5 spires with blue roofs
  const spires = [
    { x: 0.50, y: 0.30, ww: 0.032, hh: 0.15 },
    { x: 0.535, y: 0.26, ww: 0.036, hh: 0.19 },
    { x: 0.575, y: 0.21, ww: 0.044, hh: 0.24 },
    { x: 0.622, y: 0.27, ww: 0.034, hh: 0.18 },
    { x: 0.655, y: 0.31, ww: 0.03, hh: 0.14 },
  ];
  spires.forEach((sp) => {
    ctx.fillStyle = '#F5EFE2';
    ctx.fillRect(w * sp.x, h * sp.y, w * sp.ww, h * sp.hh);
    ctx.fillStyle = '#536EA6';
    ctx.beginPath();
    ctx.moveTo(w * (sp.x - 0.008), h * sp.y);
    ctx.lineTo(w * (sp.x + sp.ww / 2), h * (sp.y - 0.055));
    ctx.lineTo(w * (sp.x + sp.ww + 0.008), h * sp.y);
    ctx.closePath();
    ctx.fill();
    // Golden finial
    ctx.fillStyle = '#F2C66D';
    ctx.fillRect(w * (sp.x + sp.ww / 2) - 1, h * (sp.y - 0.072), 2, 16);
  });
  // Castle warm arch gate
  ctx.fillStyle = '#F2C66D';
  ctx.beginPath();
  ctx.arc(w * 0.58, h * 0.435, 11, Math.PI, 0);
  ctx.lineTo(w * 0.58 + 11, h * 0.45);
  ctx.lineTo(w * 0.58 - 11, h * 0.45);
  ctx.closePath();
  ctx.fill();

  // Left cliff + Waterfall
  ctx.fillStyle = '#3E3958';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.42);
  ctx.lineTo(w * 0.31, h * 0.44);
  ctx.lineTo(w * 0.27, h * 0.74);
  ctx.lineTo(0, h * 0.74);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4B8259';
  ctx.beginPath();
  ctx.ellipse(w * 0.14, h * 0.44, w * 0.18, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  // Waterfall stream
  const wfGrad = ctx.createLinearGradient(0, h * 0.44, 0, h * 0.74);
  wfGrad.addColorStop(0, '#E8FBFF');
  wfGrad.addColorStop(0.5, '#8BD8FF');
  wfGrad.addColorStop(1, 'rgba(210, 245, 255, 0.25)');
  ctx.fillStyle = wfGrad;
  ctx.beginPath();
  ctx.moveTo(w * 0.14, h * 0.44);
  ctx.quadraticCurveTo(w * 0.19, h * 0.58, w * 0.16, h * 0.74);
  ctx.lineTo(w * 0.25, h * 0.74);
  ctx.quadraticCurveTo(w * 0.27, h * 0.57, w * 0.21, h * 0.44);
  ctx.closePath();
  ctx.fill();
  drawRadialGlow(ctx, w * 0.2, h * 0.73, 70, 'rgba(220, 245, 255, 0.55)');

  // Foreground lush meadow
  const grassGrad = ctx.createLinearGradient(0, h * 0.74, 0, h);
  grassGrad.addColorStop(0, '#4F8D57');
  grassGrad.addColorStop(1, '#1E3C35');
  ctx.fillStyle = grassGrad;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.78);
  ctx.quadraticCurveTo(w * 0.45, h * 0.72, w, h * 0.79);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Dirt stone path
  ctx.fillStyle = '#8E7F6B';
  ctx.beginPath();
  ctx.moveTo(w * 0.42, h);
  ctx.quadraticCurveTo(w * 0.48, h * 0.88, w * 0.57, h * 0.78);
  ctx.lineTo(w * 0.65, h * 0.78);
  ctx.quadraticCurveTo(w * 0.57, h * 0.89, w * 0.55, h);
  ctx.closePath();
  ctx.fill();

  // Arched Wooden Bridge on right side
  ctx.strokeStyle = '#7A4F33';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(w * 0.52, h * 0.79);
  ctx.quadraticCurveTo(w * 0.72, h * 0.67, w * 0.92, h * 0.73);
  ctx.stroke();
  ctx.fillStyle = '#A67249';
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    const bx = w * (0.52 + t * 0.39);
    const by = h * (0.79 - Math.sin(t * Math.PI) * 0.075 - t * 0.05);
    ctx.fillRect(bx - 10, by, 22, 10);
    // railing posts
    ctx.fillStyle = '#6B4229';
    ctx.fillRect(bx - 2, by - 36, 5, 38);
    ctx.fillStyle = '#A67249';
  }
  ctx.strokeStyle = '#6B4229';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(w * 0.52, h * 0.755);
  ctx.quadraticCurveTo(w * 0.72, h * 0.635, w * 0.92, h * 0.695);
  ctx.stroke();

  // 2 Warm glowing lanterns near far end of bridge
  const drawPostLantern = (lx: number, ly: number) => {
    ctx.strokeStyle = '#3B2820';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(lx, ly + 42);
    ctx.lineTo(lx, ly - 8);
    ctx.lineTo(lx + 12, ly - 8);
    ctx.stroke();
    drawRadialGlow(ctx, lx + 12, ly, 36, 'rgba(255, 210, 110, 0.75)');
    ctx.fillStyle = '#FFF0A8';
    ctx.fillRect(lx + 7, ly - 4, 10, 14);
  };
  drawPostLantern(w * 0.80, h * 0.65);
  drawPostLantern(w * 0.86, h * 0.67);

  // Left tree branch + 3 Blue butterflies
  ctx.strokeStyle = '#5B3E2B';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.83);
  ctx.quadraticCurveTo(w * 0.14, h * 0.79, w * 0.31, h * 0.83);
  ctx.stroke();
  drawButterfly(ctx, w * 0.16, h * 0.63, 22, '#3AC8FF', '#D6F7FF');
  drawButterfly(ctx, w * 0.24, h * 0.73, 25, '#2FA8FF', '#C2F0FF');
  drawButterfly(ctx, w * 0.14, h * 0.85, 19, '#4FD4FF', '#E3FAFF');

  // 2 Glowing purple-cyan crystal clusters
  drawCrystalCluster(ctx, w * 0.47, h * 0.81, 0.95, '#B28DFF', '#DCF7FF');
  drawCrystalCluster(ctx, w * 0.64, h * 0.96, 1.15, '#9F84FF', '#D4F5FF');

  // White Fox sitting on rock (bottom right)
  ctx.fillStyle = '#6B7285';
  ctx.beginPath();
  ctx.ellipse(w * 0.78, h * 0.91, 68, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  // Fox fluffy tail
  ctx.fillStyle = '#EDF4FF';
  ctx.beginPath();
  ctx.moveTo(w * 0.81, h * 0.89);
  ctx.quadraticCurveTo(w * 0.92, h * 0.86, w * 0.88, h * 0.77);
  ctx.quadraticCurveTo(w * 0.82, h * 0.80, w * 0.80, h * 0.88);
  ctx.fill();
  // Fox body
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(w * 0.78, h * 0.86, 26, 36, 0.1, 0, Math.PI * 2);
  ctx.fill();
  // Fox head + pointed ears
  ctx.beginPath();
  ctx.arc(w * 0.76, h * 0.805, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(w * 0.735, h * 0.79);
  ctx.lineTo(w * 0.725, h * 0.755);
  ctx.lineTo(w * 0.758, h * 0.78);
  ctx.moveTo(w * 0.77, h * 0.782);
  ctx.lineTo(w * 0.792, h * 0.755);
  ctx.lineTo(w * 0.79, h * 0.792);
  ctx.fill();
  // Eyes & nose
  ctx.fillStyle = '#1E1D38';
  ctx.beginPath();
  ctx.arc(w * 0.748, h * 0.805, 3, 0, Math.PI * 2);
  ctx.arc(w * 0.77, h * 0.805, 3, 0, Math.PI * 2);
  ctx.arc(w * 0.759, h * 0.818, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Foreground flowers (pink & purple)
  drawFlower(ctx, w * 0.08, h * 0.93, 12, '#A97BFF');
  drawFlower(ctx, w * 0.18, h * 0.95, 11, '#FF9EC6');
  drawFlower(ctx, w * 0.30, h * 0.94, 10, '#72CFFF');
  drawFlower(ctx, w * 0.88, h * 0.95, 12, '#FF9AC6');
  drawFlower(ctx, w * 0.94, h * 0.91, 10, '#B589FF');
};

// 2. 萌宠时光 - Warm sunny room window, beige curtain on left, orange-white tabby cat sitting on wooden windowsill, 3 potted plants (2 left, 1 right), blue sky & green trees outside, framed picture on right wall
const paintSunnyTabby: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#F5E5C8'],
    [1, '#D7B996'],
  ]);
  // Window opening
  const wx = w * 0.14, wy = h * 0.08, ww = w * 0.72, wh = h * 0.56;
  const skyG = ctx.createLinearGradient(0, wy, 0, wy + wh);
  skyG.addColorStop(0, '#8AD4FF');
  skyG.addColorStop(0.55, '#DDF4FF');
  skyG.addColorStop(1, '#FFF3C4');
  ctx.fillStyle = skyG;
  ctx.fillRect(wx, wy, ww, wh);
  // Warm sunbeams outside
  drawRadialGlow(ctx, wx + ww * 0.75, wy + wh * 0.22, 160, 'rgba(255, 245, 190, 0.75)');
  // Green garden foliage outside
  ctx.fillStyle = '#6DB46B';
  ctx.beginPath();
  ctx.arc(wx + ww * 0.15, wy + wh, 120, Math.PI, 0);
  ctx.arc(wx + ww * 0.55, wy + wh, 95, Math.PI, 0);
  ctx.arc(wx + ww * 0.9, wy + wh, 110, Math.PI, 0);
  ctx.fill();

  // Wooden window frame & 6 panes
  ctx.strokeStyle = '#9C6B43';
  ctx.lineWidth = 14;
  ctx.strokeRect(wx, wy, ww, wh);
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(wx + ww / 2, wy);
  ctx.lineTo(wx + ww / 2, wy + wh);
  ctx.moveTo(wx, wy + wh / 2);
  ctx.lineTo(wx + ww, wy + wh / 2);
  ctx.stroke();

  // Beige curtain on left side
  ctx.fillStyle = '#EFE3CF';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w * 0.27, 0);
  ctx.quadraticCurveTo(w * 0.18, h * 0.32, w * 0.22, h * 0.76);
  ctx.lineTo(0, h * 0.76);
  ctx.closePath();
  ctx.fill();

  // Framed painting on right wall
  ctx.fillStyle = '#8C5B36';
  ctx.fillRect(w * 0.89, h * 0.18, w * 0.1, h * 0.22);
  ctx.fillStyle = '#F7EFE0';
  ctx.fillRect(w * 0.905, h * 0.2, w * 0.075, h * 0.18);

  // Wooden windowsill
  const sillG = ctx.createLinearGradient(0, h * 0.64, 0, h);
  sillG.addColorStop(0, '#B88154');
  sillG.addColorStop(0.28, '#8E5C38');
  sillG.addColorStop(1, '#4C301E');
  ctx.fillStyle = sillG;
  ctx.fillRect(0, h * 0.64, w, h * 0.36);

  // Sunbeam diagonal light
  ctx.save();
  ctx.fillStyle = 'rgba(255, 240, 185, 0.2)';
  ctx.beginPath();
  ctx.moveTo(w * 0.22, h * 0.08);
  ctx.lineTo(w * 0.85, h * 0.08);
  ctx.lineTo(w * 0.62, h * 0.95);
  ctx.lineTo(w * 0.04, h * 0.95);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 3 Potted plants (2 on left: purple flowers + green sprout; 1 on right: pink roses)
  const drawPot = (px: number, py: number, scale: number, flowerColor: string | null) => {
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(scale, scale);
    ctx.fillStyle = '#C96F4B';
    ctx.beginPath();
    ctx.moveTo(-36, 0);
    ctx.lineTo(-26, 62);
    ctx.lineTo(26, 62);
    ctx.lineTo(36, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#DC845F';
    ctx.fillRect(-40, -10, 80, 14);
    // Green leaves
    ctx.fillStyle = '#4B8D52';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.ellipse(i * 15, -24 - Math.abs(i) * 4, 14, 24, i * 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
    if (flowerColor) {
      drawFlower(ctx, -20, -48, 12, flowerColor);
      drawFlower(ctx, 18, -52, 12, flowerColor);
      drawFlower(ctx, 0, -64, 13, flowerColor);
    }
    ctx.restore();
  };
  drawPot(w * 0.22, h * 0.66, 1.05, '#B784FF');
  drawPot(w * 0.36, h * 0.71, 0.72, null);
  drawPot(w * 0.84, h * 0.68, 0.92, '#FF96AE');

  // Orange-white tabby cat sitting in center-right on windowsill
  const cx = w * 0.58, cy = h * 0.67;
  // Tail curling right
  ctx.strokeStyle = '#E89242';
  ctx.lineWidth = 22;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + 35, cy + 75);
  ctx.quadraticCurveTo(cx + 125, cy + 95, cx + 105, cy + 35);
  ctx.stroke();
  // Cat body
  ctx.fillStyle = '#EE9A49';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 34, 62, 74, 0, 0, Math.PI * 2);
  ctx.fill();
  // White chest belly
  ctx.fillStyle = '#FFF9F0';
  ctx.beginPath();
  ctx.ellipse(cx - 8, cy + 44, 34, 52, 0, 0, Math.PI * 2);
  ctx.fill();
  // Cat head
  ctx.fillStyle = '#F2A354';
  ctx.beginPath();
  ctx.arc(cx - 6, cy - 46, 52, 0, Math.PI * 2);
  ctx.fill();
  // White muzzle
  ctx.fillStyle = '#FFF9F0';
  ctx.beginPath();
  ctx.ellipse(cx - 8, cy - 32, 26, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  // Ears
  ctx.fillStyle = '#EE9A49';
  ctx.beginPath();
  ctx.moveTo(cx - 48, cy - 72);
  ctx.lineTo(cx - 42, cy - 116);
  ctx.lineTo(cx - 12, cy - 88);
  ctx.moveTo(cx + 36, cy - 72);
  ctx.lineTo(cx + 32, cy - 116);
  ctx.lineTo(cx + 2, cy - 88);
  ctx.fill();
  // Tabby forehead stripes
  ctx.strokeStyle = '#B86220';
  ctx.lineWidth = 4;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(cx - 6 + i * 10, cy - 92);
    ctx.lineTo(cx - 6 + i * 8, cy - 72);
    ctx.stroke();
  }
  // Green eyes
  ctx.fillStyle = '#4B9B54';
  ctx.beginPath();
  ctx.arc(cx - 24, cy - 50, 8, 0, Math.PI * 2);
  ctx.arc(cx + 10, cy - 50, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#181818';
  ctx.beginPath();
  ctx.arc(cx - 24, cy - 50, 4.5, 0, Math.PI * 2);
  ctx.arc(cx + 10, cy - 50, 4.5, 0, Math.PI * 2);
  ctx.fill();
  // Pink nose & red collar with gold bell
  ctx.fillStyle = '#F0888C';
  ctx.beginPath();
  ctx.arc(cx - 7, cy - 36, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#D9434F';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(cx - 6, cy - 18, 36, 0.35, Math.PI - 0.35);
  ctx.stroke();
  ctx.fillStyle = '#F2C66D';
  ctx.beginPath();
  ctx.arc(cx - 6, cy + 18, 8, 0, Math.PI * 2);
  ctx.fill();
};

// 3. 山海之间 - Chinese ink-wash blue-green mountains, golden rising sun, 2 waterfalls, red-eave pavilion on right peak, gnarled pine tree on bottom-left cliff, red-blossom branch bottom-right, 4 white cranes
const paintMistyPeaks: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#DCEAE8'],
    [0.35, '#F5E8D0'],
    [0.65, '#C4DDD8'],
    [1, '#588284'],
  ]);
  // Golden sun
  drawFullMoon(ctx, w * 0.52, h * 0.22, 46, '#FFF2C6', 'rgba(255, 224, 150, 0.6)');

  // Layered misty peaks
  const drawPeak = (pts: Array<[number, number]>, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(pts[0][0] * w, pts[0][1] * h);
    pts.slice(1).forEach(([px, py]) => ctx.lineTo(px * w, py * h));
    ctx.closePath();
    ctx.fill();
  };
  drawPeak([[0, 0.56], [0.18, 0.25], [0.36, 0.44], [0.58, 0.29], [0.8, 0.16], [1, 0.38], [1, 0.72], [0, 0.72]], '#89AAA6');
  drawPeak([[0, 0.65], [0.14, 0.34], [0.32, 0.52], [0.68, 0.39], [0.88, 0.25], [1, 0.48], [1, 0.85], [0, 0.85]], '#4C7977');

  // 2 Waterfalls
  ctx.fillStyle = 'rgba(242, 252, 255, 0.85)';
  ctx.fillRect(w * 0.24, h * 0.48, 22, h * 0.23);
  ctx.fillRect(w * 0.76, h * 0.46, 26, h * 0.26);

  // Mist band
  drawCloud(ctx, w * 0.18, h * 0.67, 1.9, 'rgba(245, 252, 250, 0.62)');
  drawCloud(ctx, w * 0.62, h * 0.69, 1.8, 'rgba(245, 252, 250, 0.58)');

  // Chinese Red-Eave Pavilion on right-center cliff
  const px = w * 0.66, py = h * 0.47;
  ctx.fillStyle = '#B8433E';
  ctx.fillRect(px - 28, py, 56, 32);
  ctx.fillStyle = '#2B3E44';
  ctx.beginPath();
  ctx.moveTo(px - 46, py + 2);
  ctx.quadraticCurveTo(px, py - 24, px + 46, py + 2);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(px - 34, py - 14);
  ctx.quadraticCurveTo(px, py - 38, px + 34, py - 14);
  ctx.closePath();
  ctx.fill();

  // 4 White cranes in sky
  drawBird(ctx, w * 0.29, h * 0.22, 16, '#FFFFFF');
  drawBird(ctx, w * 0.36, h * 0.19, 14, '#FFFFFF');
  drawBird(ctx, w * 0.62, h * 0.24, 15, '#FFFFFF');
  drawBird(ctx, w * 0.69, h * 0.28, 13, '#FFFFFF');

  // Emerald river below
  const riv = ctx.createLinearGradient(0, h * 0.72, 0, h);
  riv.addColorStop(0, '#72A5A1');
  riv.addColorStop(1, '#274C52');
  ctx.fillStyle = riv;
  ctx.fillRect(0, h * 0.72, w, h * 0.28);

  // Wooden boat on river
  ctx.fillStyle = '#4A3123';
  ctx.beginPath();
  ctx.moveTo(w * 0.44, h * 0.85);
  ctx.quadraticCurveTo(w * 0.51, h * 0.89, w * 0.58, h * 0.85);
  ctx.closePath();
  ctx.fill();

  // Foreground gnarled pine tree on bottom-left rock
  ctx.fillStyle = '#2A403F';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.74);
  ctx.lineTo(w * 0.28, h * 0.84);
  ctx.lineTo(w * 0.22, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#4A3224';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(w * 0.08, h * 0.84);
  ctx.quadraticCurveTo(w * 0.16, h * 0.72, w * 0.36, h * 0.71);
  ctx.stroke();
  ctx.fillStyle = '#2C6148';
  ctx.beginPath();
  ctx.ellipse(w * 0.22, h * 0.68, 62, 22, -0.1, 0, Math.PI * 2);
  ctx.ellipse(w * 0.36, h * 0.70, 52, 18, 0.05, 0, Math.PI * 2);
  ctx.fill();

  // Red plum blossom branch bottom-right
  ctx.strokeStyle = '#3D2723';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(w, h * 0.88);
  ctx.quadraticCurveTo(w * 0.84, h * 0.85, w * 0.74, h * 0.90);
  ctx.stroke();
  drawFlower(ctx, w * 0.88, h * 0.86, 10, '#E85D75');
  drawFlower(ctx, w * 0.81, h * 0.88, 9, '#F0758B');
  drawFlower(ctx, w * 0.75, h * 0.90, 9, '#E85D75');
};

// 4. 未来之城 - Cyberpunk purple/cyan skyline, central spire with cyan ring, 3 flying airships, glowing neon bridge across water, pink-cyan reflections
const paintNeonMetropolis: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#0C0D26'],
    [0.45, '#251752'],
    [0.72, '#532578'],
    [1, '#12132E'],
  ]);
  drawStars(ctx, w, h * 0.4, 50, 44);
  drawRadialGlow(ctx, w * 0.5, h * 0.62, 280, 'rgba(230, 82, 198, 0.32)');

  // Skyline buildings
  const buildings = [
    [0.03, 0.44, 0.09, 0.28, '#1B1A3C', '#5ED9D1'],
    [0.13, 0.36, 0.1, 0.36, '#231E4A', '#9B7BFF'],
    [0.24, 0.42, 0.09, 0.3, '#1C1D42', '#FF6BC1'],
    [0.35, 0.29, 0.11, 0.43, '#251E54', '#5ED9D1'],
    [0.47, 0.17, 0.09, 0.55, '#2C2162', '#F2C66D'], // tallest center spire
    [0.57, 0.31, 0.1, 0.41, '#211E4C', '#FF6BC1'],
    [0.68, 0.38, 0.11, 0.34, '#1B1D44', '#5ED9D1'],
    [0.80, 0.33, 0.09, 0.39, '#241B4D', '#9B7BFF'],
    [0.90, 0.45, 0.08, 0.27, '#191B3A', '#5ED9D1'],
  ] as const;

  buildings.forEach(([bx, by, bw, bh, fill, neon]) => {
    ctx.fillStyle = fill;
    ctx.fillRect(w * bx, h * by, w * bw, h * bh);
    ctx.strokeStyle = neon;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(w * bx, h * by, w * bw, h * bh);
    // Illuminated windows
    ctx.fillStyle = neon;
    ctx.globalAlpha = 0.72;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 3; c++) {
        if ((r + c) % 2 === 0) {
          ctx.fillRect(w * bx + 10 + c * (w * bw * 0.28), h * by + 16 + r * 24, 10, 6);
        }
      }
    }
    ctx.globalAlpha = 1;
  });

  // Glowing cyan halo ring around central spire
  ctx.strokeStyle = '#5ED9D1';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(w * 0.515, h * 0.28, 76, 18, -0.1, 0, Math.PI * 2);
  ctx.stroke();

  // 3 Flying Neon Airships in sky
  const drawShip = (sx: number, sy: number, sc: number) => {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale(sc, sc);
    drawRadialGlow(ctx, 0, 0, 40, 'rgba(94, 217, 209, 0.45)');
    ctx.fillStyle = '#E8F3FF';
    ctx.beginPath();
    ctx.ellipse(0, 0, 34, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5ED9D1';
    ctx.fillRect(-18, -2, 36, 4);
    ctx.fillStyle = '#FF6BC1';
    ctx.fillRect(-12, 10, 24, 5);
    ctx.restore();
  };
  drawShip(w * 0.22, h * 0.2, 1.0);
  drawShip(w * 0.76, h * 0.16, 0.85);
  drawShip(w * 0.66, h * 0.27, 0.7);

  // Mirror water reflection
  const waterG = ctx.createLinearGradient(0, h * 0.72, 0, h);
  waterG.addColorStop(0, '#2A1956');
  waterG.addColorStop(1, '#0A0B1E');
  ctx.fillStyle = waterG;
  ctx.fillRect(0, h * 0.72, w, h * 0.28);

  // Neon light-rail bridge in foreground
  ctx.fillStyle = '#181933';
  ctx.fillRect(0, h * 0.78, w, 24);
  ctx.strokeStyle = '#FF6BC1';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.78);
  ctx.lineTo(w, h * 0.78);
  ctx.stroke();
  ctx.strokeStyle = '#5ED9D1';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.805);
  ctx.lineTo(w, h * 0.805);
  ctx.stroke();

  // Reflections
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(94, 217, 209, 0.35)' : 'rgba(255, 107, 193, 0.32)';
    ctx.fillRect(w * (0.08 + i * 0.062), h * 0.83 + (i % 3) * 18, 28, 4);
  }
};

// 5. 星河幻想 - Spiral galaxy overhead, ringed Saturn top-left, floating island with 2 silver observatory domes, starlight waterfall pouring into void, golden telescope on terrace
const paintAstralObservatory: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#09091A'],
    [0.45, '#1D1847'],
    [0.8, '#3B2870'],
    [1, '#100E26'],
  ]);
  drawStars(ctx, w, h * 0.85, 95, 55);

  // Spiral galaxy center-top
  drawRadialGlow(ctx, w * 0.55, h * 0.24, 180, 'rgba(182, 134, 255, 0.5)');
  ctx.save();
  ctx.translate(w * 0.55, h * 0.24);
  ctx.rotate(-0.35);
  ctx.strokeStyle = 'rgba(255, 224, 165, 0.65)';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.ellipse(0, 0, 145, 42, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(110, 225, 255, 0.5)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.ellipse(0, 0, 100, 26, 0.2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#FFF7DE';
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Ringed Saturn planet top-left
  ctx.save();
  ctx.translate(w * 0.22, h * 0.2);
  ctx.fillStyle = '#F2C66D';
  ctx.beginPath();
  ctx.arc(0, 0, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#FFE8A8';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.ellipse(0, 0, 62, 16, -0.3, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Floating astral island
  ctx.fillStyle = '#2B2552';
  ctx.beginPath();
  ctx.moveTo(w * 0.14, h * 0.62);
  ctx.lineTo(w * 0.45, h * 0.84);
  ctx.lineTo(w * 0.86, h * 0.62);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#464182';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.62, w * 0.36, 32, 0, 0, Math.PI * 2);
  ctx.fill();

  // 2 Silver observatory domes (large left, smaller right)
  const drawDome = (dx: number, dy: number, r: number) => {
    ctx.fillStyle = '#C9D6F0';
    ctx.fillRect(dx - r, dy, r * 2, r * 0.85);
    ctx.fillStyle = '#E8F0FF';
    ctx.beginPath();
    ctx.arc(dx, dy, r, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = '#9B7BFF';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(dx, dy - r);
    ctx.lineTo(dx, dy);
    ctx.stroke();
  };
  drawDome(w * 0.36, h * 0.54, 56);
  drawDome(w * 0.67, h * 0.56, 38);

  // Golden brass telescope pointing up-left between domes
  ctx.strokeStyle = '#F2C66D';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(w * 0.54, h * 0.59);
  ctx.lineTo(w * 0.48, h * 0.50);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(w * 0.52, h * 0.56);
  ctx.lineTo(w * 0.50, h * 0.63);
  ctx.moveTo(w * 0.52, h * 0.56);
  ctx.lineTo(w * 0.55, h * 0.63);
  ctx.stroke();

  // Glowing cyan starlight waterfall cascading down center-right
  const sf = ctx.createLinearGradient(0, h * 0.63, 0, h);
  sf.addColorStop(0, '#A8F5FF');
  sf.addColorStop(0.6, '#5ED9D1');
  sf.addColorStop(1, 'rgba(94, 217, 209, 0)');
  ctx.fillStyle = sf;
  ctx.fillRect(w * 0.56, h * 0.63, 44, h * 0.37);
};

// 6. 精灵花园 - 5 glowing giant mushrooms (pink/orange/purple spotted caps), stone path down middle, 6 golden fireflies, crescent moon, 1 yellow fairy butterfly
const paintFairyGlade: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#10142D'],
    [0.5, '#1D294A'],
    [1, '#122929'],
  ]);
  drawStars(ctx, w, h * 0.45, 45, 66);
  drawCrescentMoon(ctx, w * 0.8, h * 0.14, 34, '#FFF2B8', '#141B38');

  // Forest silhouette
  for (let i = 0; i < 6; i++) {
    drawPineTree(ctx, w * (0.08 + i * 0.18), h * 0.68, 220, '#162833');
  }

  // Mossy ground
  ctx.fillStyle = '#234D3C';
  ctx.fillRect(0, h * 0.66, w, h * 0.34);

  // Stepping stone path
  ctx.fillStyle = '#9EA8B8';
  [0.72, 0.79, 0.86, 0.94].forEach((py, idx) => {
    ctx.beginPath();
    ctx.ellipse(w * (0.5 + (idx % 2 === 0 ? -0.02 : 0.02)), h * py, 44 + idx * 8, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // 5 Giant glowing mushrooms
  const drawMushroom = (mx: number, my: number, scale: number, capColor: string) => {
    ctx.save();
    ctx.translate(mx, my);
    ctx.scale(scale, scale);
    drawRadialGlow(ctx, 0, -45, 85, `${capColor}66`);
    ctx.fillStyle = '#EFE3C8';
    ctx.fillRect(-16, -45, 32, 65);
    ctx.fillStyle = capColor;
    ctx.beginPath();
    ctx.ellipse(0, -48, 66, 34, 0, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    // White glowing spots
    ctx.fillStyle = '#FFF6D8';
    ctx.beginPath();
    ctx.arc(-28, -58, 7, 0, Math.PI * 2);
    ctx.arc(0, -68, 9, 0, Math.PI * 2);
    ctx.arc(30, -56, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  drawMushroom(w * 0.22, h * 0.66, 1.25, '#FF6B9C');
  drawMushroom(w * 0.36, h * 0.72, 0.75, '#FFA35C');
  drawMushroom(w * 0.76, h * 0.65, 1.35, '#9B7BFF');
  drawMushroom(w * 0.64, h * 0.74, 0.7, '#5ED9D1');
  drawMushroom(w * 0.16, h * 0.84, 0.85, '#B27BFF');

  // 1 Yellow butterfly
  drawButterfly(ctx, w * 0.52, h * 0.42, 24, '#F2C66D', '#FFF7D0');

  // 6 Golden fireflies
  const flies = [[0.28, 0.48], [0.44, 0.56], [0.62, 0.46], [0.78, 0.52], [0.35, 0.82], [0.7, 0.84]];
  flies.forEach(([fx, fy]) => {
    drawRadialGlow(ctx, w * fx, h * fy, 20, 'rgba(255, 224, 110, 0.85)');
    ctx.fillStyle = '#FFF9C4';
    ctx.beginPath();
    ctx.arc(w * fx, h * fy, 4, 0, Math.PI * 2);
    ctx.fill();
  });
};

// 7. 樱花物语 - Pink sakura trees left & right, arched vermilion red bridge over blue river, 2 stone lanterns on banks, falling pink petals, full pink-tinted moon
const paintSakuraBridge: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#2B234A'],
    [0.5, '#6C4B7E'],
    [0.82, '#E59CB4'],
    [1, '#4C5C8A'],
  ]);
  drawFullMoon(ctx, w * 0.5, h * 0.22, 48, '#FFF4E8', 'rgba(255, 210, 225, 0.45)');

  // Blue river
  const riv = ctx.createLinearGradient(0, h * 0.66, 0, h);
  riv.addColorStop(0, '#6B8BC4');
  riv.addColorStop(1, '#273866');
  ctx.fillStyle = riv;
  ctx.fillRect(0, h * 0.66, w, h * 0.34);

  // Vermilion red arched bridge
  ctx.strokeStyle = '#D94148';
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(w * 0.14, h * 0.72);
  ctx.quadraticCurveTo(w * 0.5, h * 0.52, w * 0.86, h * 0.72);
  ctx.stroke();
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(w * 0.14, h * 0.65);
  ctx.quadraticCurveTo(w * 0.5, h * 0.45, w * 0.86, h * 0.65);
  ctx.stroke();
  // Gold posts
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    const x = w * (0.14 + t * 0.72);
    const y = h * (0.72 - Math.sin(t * Math.PI) * 0.1);
    ctx.fillStyle = '#D94148';
    ctx.fillRect(x - 4, y - 56, 8, 56);
    ctx.fillStyle = '#F2C66D';
    ctx.beginPath();
    ctx.arc(x, y - 58, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2 Stone lanterns on left & right riverbanks
  const drawStoneLantern = (lx: number, ly: number) => {
    ctx.fillStyle = '#8F96A8';
    ctx.fillRect(lx - 14, ly, 28, 54);
    ctx.fillRect(lx - 22, ly - 10, 44, 12);
    ctx.fillStyle = '#FFE394';
    ctx.fillRect(lx - 12, ly - 32, 24, 22);
    drawRadialGlow(ctx, lx, ly - 20, 42, 'rgba(255, 224, 140, 0.55)');
    ctx.fillStyle = '#737A8C';
    ctx.beginPath();
    ctx.moveTo(lx - 28, ly - 32);
    ctx.lineTo(lx, ly - 52);
    ctx.lineTo(lx + 28, ly - 32);
    ctx.closePath();
    ctx.fill();
  };
  drawStoneLantern(w * 0.14, h * 0.79);
  drawStoneLantern(w * 0.86, h * 0.79);

  // Pink Sakura canopies left & right
  const sakuraBlobs = [
    [0.08, 0.25, 120], [0.24, 0.28, 95], [0.16, 0.42, 85],
    [0.92, 0.24, 125], [0.76, 0.29, 92], [0.85, 0.42, 82],
  ];
  sakuraBlobs.forEach(([sx, sy, sr]) => {
    ctx.fillStyle = 'rgba(255, 184, 208, 0.88)';
    ctx.beginPath();
    ctx.arc(w * sx, h * sy, sr, 0, Math.PI * 2);
    ctx.fill();
  });

  // Falling sakura petals
  ctx.fillStyle = '#FFD2E2';
  for (let i = 0; i < 24; i++) {
    ctx.beginPath();
    ctx.ellipse(w * ((i * 19 + 7) % 95) / 100, h * ((i * 29 + 11) % 88) / 100, 7, 4, i, 0, Math.PI * 2);
    ctx.fill();
  }
};

// 8. 极光雪原 - Green & purple aurora ribbons, snow-capped mountains, cozy wooden cabin with glowing orange window & smoking chimney, 4 snowy pines, 1 reindeer standing on right snowbank
const paintAuroraCabin: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#071121'],
    [0.5, '#0F2540'],
    [1, '#1A3252'],
  ]);
  drawStars(ctx, w, h * 0.55, 70, 88);

  // Green & purple aurora curtains
  const drawRibbon = (yBase: number, color: string) => {
    const g = ctx.createLinearGradient(0, yBase - 140, 0, yBase + 60);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(0.5, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, yBase);
    ctx.bezierCurveTo(w * 0.3, yBase - 120, w * 0.65, yBase + 80, w, yBase - 60);
    ctx.lineTo(w, yBase + 100);
    ctx.bezierCurveTo(w * 0.65, yBase + 190, w * 0.3, yBase + 10, 0, yBase + 120);
    ctx.closePath();
    ctx.fill();
  };
  drawRibbon(h * 0.28, 'rgba(72, 232, 168, 0.45)');
  drawRibbon(h * 0.22, 'rgba(155, 123, 255, 0.35)');

  // Snow mountains
  ctx.fillStyle = '#253D60';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.64);
  ctx.lineTo(w * 0.25, h * 0.42);
  ctx.lineTo(w * 0.52, h * 0.58);
  ctx.lineTo(w * 0.78, h * 0.38);
  ctx.lineTo(w, h * 0.56);
  ctx.lineTo(w, h * 0.7);
  ctx.lineTo(0, h * 0.7);
  ctx.closePath();
  ctx.fill();

  // Snowfield
  ctx.fillStyle = '#DCEBF7';
  ctx.fillRect(0, h * 0.68, w, h * 0.32);

  // 4 Snowy pine trees
  drawPineTree(ctx, w * 0.1, h * 0.74, 150, '#1D3E4A', true);
  drawPineTree(ctx, w * 0.22, h * 0.72, 125, '#1D3E4A', true);
  drawPineTree(ctx, w * 0.68, h * 0.71, 130, '#1D3E4A', true);
  drawPineTree(ctx, w * 0.9, h * 0.74, 155, '#1D3E4A', true);

  // Wooden cabin left-center with warm orange lit window & smoking chimney
  const cx = w * 0.42, cy = h * 0.76;
  ctx.fillStyle = '#6B442B';
  ctx.fillRect(cx - 72, cy - 66, 144, 72);
  // Chimney + white smoke
  ctx.fillStyle = '#4E372D';
  ctx.fillRect(cx + 32, cy - 122, 20, 44);
  drawCloud(ctx, cx + 44, cy - 145, 0.45, 'rgba(235, 245, 255, 0.55)');
  // Snowy roof
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(cx - 88, cy - 64);
  ctx.lineTo(cx, cy - 120);
  ctx.lineTo(cx + 88, cy - 64);
  ctx.closePath();
  ctx.fill();
  // Warm glowing orange window & door
  drawRadialGlow(ctx, cx - 22, cy - 32, 65, 'rgba(255, 178, 72, 0.65)');
  ctx.fillStyle = '#FFBE55';
  ctx.fillRect(cx - 44, cy - 48, 38, 32);
  ctx.fillStyle = '#4B2B1B';
  ctx.fillRect(cx + 18, cy - 44, 28, 50);

  // 1 Reindeer silhouette on right snowbank
  const rx = w * 0.76, ry = h * 0.86;
  ctx.fillStyle = '#3A2820';
  ctx.beginPath();
  ctx.ellipse(rx, ry, 28, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(rx - 20, ry + 8, 6, 26);
  ctx.fillRect(rx - 8, ry + 8, 6, 26);
  ctx.fillRect(rx + 12, ry + 8, 6, 26);
  ctx.fillRect(rx + 20, ry + 8, 6, 26);
  ctx.beginPath();
  ctx.arc(rx - 26, ry - 22, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(rx - 28, ry - 18, 10, 20);
  // Antlers
  ctx.strokeStyle = '#3A2820';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(rx - 28, ry - 32);
  ctx.lineTo(rx - 40, ry - 52);
  ctx.moveTo(rx - 22, ry - 32);
  ctx.lineTo(rx - 14, ry - 52);
  ctx.stroke();
};

// 9. 午后书屋 - Warm walnut desk, brass green-shade banker lamp on left, stack of 3 hardcover books (red, blue, green) in center, steaming white teacup on saucer on right, gold pocket watch
const paintCozyBooks: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#2B1F1B'],
    [0.55, '#4A3328'],
    [1, '#261812'],
  ]);
  // Bookshelf background silhouette
  ctx.fillStyle = '#33221A';
  for (let i = 0; i < 12; i++) {
    ctx.fillRect(w * (0.04 + i * 0.08), h * 0.1, w * 0.06, h * 0.42);
  }
  // Walnut desk surface
  const desk = ctx.createLinearGradient(0, h * 0.56, 0, h);
  desk.addColorStop(0, '#784E34');
  desk.addColorStop(1, '#3D2417');
  ctx.fillStyle = desk;
  ctx.fillRect(0, h * 0.56, w, h * 0.44);

  // Brass lamp with green shade on left
  const lx = w * 0.24, ly = h * 0.68;
  drawRadialGlow(ctx, lx, ly - 110, 210, 'rgba(255, 215, 130, 0.45)');
  ctx.fillStyle = '#D6A44A';
  ctx.beginPath();
  ctx.ellipse(lx, ly + 10, 48, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(lx - 7, ly - 135, 14, 145);
  ctx.fillStyle = '#2B7A54';
  ctx.beginPath();
  ctx.moveTo(lx - 68, ly - 115);
  ctx.lineTo(lx - 44, ly - 165);
  ctx.lineTo(lx + 44, ly - 165);
  ctx.lineTo(lx + 68, ly - 115);
  ctx.closePath();
  ctx.fill();

  // Stack of 3 hardcover books in center (bottom green, middle blue, top red)
  const books = [
    { y: h * 0.72, color: '#2F6F54', ww: 195 },
    { y: h * 0.66, color: '#3B63A6', ww: 180 },
    { y: h * 0.60, color: '#B84248', ww: 165 },
  ];
  books.forEach((b) => {
    ctx.fillStyle = b.color;
    ctx.fillRect(w * 0.52 - b.ww / 2, b.y, b.ww, 38);
    ctx.fillStyle = '#F5EBD6';
    ctx.fillRect(w * 0.52 - b.ww / 2 + 12, b.y + 6, b.ww - 24, 26);
    ctx.fillStyle = '#F2C66D';
    ctx.fillRect(w * 0.52 - b.ww / 2, b.y + 15, 12, 8);
  });

  // Steaming white porcelain teacup on right
  const tx = w * 0.78, ty = h * 0.75;
  ctx.fillStyle = '#EAE6DC';
  ctx.beginPath();
  ctx.ellipse(tx, ty + 24, 58, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(tx, ty - 6, 36, 0, Math.PI);
  ctx.fill();
  ctx.fillRect(tx - 36, ty - 30, 72, 26);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(tx + 36, ty - 14, 14, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  // Steam wisps
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = 4;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(tx + i * 16, ty - 42);
    ctx.quadraticCurveTo(tx + i * 16 + 10, ty - 70, tx + i * 16 - 6, ty - 98);
    ctx.stroke();
  }

  // Gold pocket watch in foreground center
  ctx.fillStyle = '#F2C66D';
  ctx.beginPath();
  ctx.arc(w * 0.48, h * 0.87, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFF9EC';
  ctx.beginPath();
  ctx.arc(w * 0.48, h * 0.87, 23, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2B221E';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(w * 0.48, h * 0.87);
  ctx.lineTo(w * 0.48, h * 0.85);
  ctx.moveTo(w * 0.48, h * 0.87);
  ctx.lineTo(w * 0.50, h * 0.87);
  ctx.stroke();
};

// 10. 柴犬海岸 - Orange sunset over sea, 3 seagulls, shiba inu wearing red scarf sitting on sand, blue-white beach ball on left, 2 pink shells on right
const paintShibaBeach: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#4E3B78'],
    [0.42, '#D96B52'],
    [0.64, '#FFB66B'],
    [1, '#E8C496'],
  ]);
  drawFullMoon(ctx, w * 0.5, h * 0.52, 64, '#FFF0B8', 'rgba(255, 195, 105, 0.65)');
  // 3 Seagulls
  drawBird(ctx, w * 0.24, h * 0.24, 18, '#3B2336');
  drawBird(ctx, w * 0.34, h * 0.30, 14, '#3B2336');
  drawBird(ctx, w * 0.72, h * 0.26, 17, '#3B2336');

  // Ocean & golden reflection
  ctx.fillStyle = '#3B678A';
  ctx.fillRect(0, h * 0.55, w, h * 0.18);
  ctx.fillStyle = 'rgba(255, 210, 125, 0.55)';
  ctx.fillRect(w * 0.42, h * 0.56, w * 0.16, h * 0.16);

  // Sandy beach
  ctx.fillStyle = '#EBC48F';
  ctx.fillRect(0, h * 0.72, w, h * 0.28);

  // Blue-white beach ball on left
  ctx.save();
  ctx.translate(w * 0.24, h * 0.83);
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, 0, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3C9BFF';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, 42, -0.5, 0.9);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, 42, 2.3, 3.6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Shiba Inu wearing red scarf in center
  const sx = w * 0.56, sy = h * 0.78;
  ctx.fillStyle = '#DF9348';
  ctx.beginPath();
  ctx.ellipse(sx, sy + 26, 54, 62, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFF5E4';
  ctx.beginPath();
  ctx.ellipse(sx, sy + 32, 34, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#E49B50';
  ctx.beginPath();
  ctx.arc(sx, sy - 42, 48, 0, Math.PI * 2);
  ctx.fill();
  // Ears
  ctx.beginPath();
  ctx.moveTo(sx - 40, sy - 68);
  ctx.lineTo(sx - 30, sy - 108);
  ctx.lineTo(sx - 8, sy - 80);
  ctx.moveTo(sx + 40, sy - 68);
  ctx.lineTo(sx + 30, sy - 108);
  ctx.lineTo(sx + 8, sy - 80);
  ctx.fill();
  // Cream cheeks
  ctx.fillStyle = '#FFF5E4';
  ctx.beginPath();
  ctx.ellipse(sx, sy - 28, 34, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  // Eyes & smile
  ctx.fillStyle = '#1E1A18';
  ctx.beginPath();
  ctx.arc(sx - 18, sy - 44, 5, 0, Math.PI * 2);
  ctx.arc(sx + 18, sy - 44, 5, 0, Math.PI * 2);
  ctx.arc(sx, sy - 32, 6, 0, Math.PI * 2);
  ctx.fill();
  // Red scarf
  ctx.fillStyle = '#E0434B';
  ctx.fillRect(sx - 44, sy - 8, 88, 18);
  ctx.fillRect(sx + 20, sy + 4, 20, 44);

  // 2 Pink shells on right sand
  [0.78, 0.86].forEach((px, idx) => {
    ctx.fillStyle = '#F2A2B8';
    ctx.beginPath();
    ctx.arc(w * px, h * (0.88 + idx * 0.03), 18, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
  });
};

// 11. 江南烟雨 - White walls & dark tiles, stone arch bridge, 1 black-awning boat in canal, 4 red lanterns hanging on eaves, green weeping willow on left
const paintWaterTown: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#2B3B4E'],
    [0.5, '#597188'],
    [1, '#1E2D3D'],
  ]);
  // White wall dark tile houses left & right
  const drawHouse = (hx: number, hy: number, hw: number, hh: number) => {
    ctx.fillStyle = '#E8E6DF';
    ctx.fillRect(hx, hy, hw, hh);
    ctx.fillStyle = '#252C38';
    ctx.beginPath();
    ctx.moveTo(hx - 14, hy + 4);
    ctx.lineTo(hx + hw / 2, hy - 38);
    ctx.lineTo(hx + hw + 14, hy + 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#FFB764';
    ctx.fillRect(hx + hw * 0.35, hy + hh * 0.35, hw * 0.3, hh * 0.25);
  };
  drawHouse(0, h * 0.35, w * 0.28, h * 0.35);
  drawHouse(w * 0.72, h * 0.33, w * 0.28, h * 0.37);

  // Stone arch bridge across canal
  ctx.fillStyle = '#8F969E';
  ctx.beginPath();
  ctx.moveTo(w * 0.24, h * 0.66);
  ctx.quadraticCurveTo(w * 0.5, h * 0.44, w * 0.76, h * 0.66);
  ctx.lineTo(w * 0.76, h * 0.7);
  ctx.quadraticCurveTo(w * 0.5, h * 0.52, w * 0.24, h * 0.7);
  ctx.closePath();
  ctx.fill();

  // Canal water
  ctx.fillStyle = '#243C52';
  ctx.fillRect(0, h * 0.68, w, h * 0.32);

  // 4 Red lanterns (2 left eaves, 2 right eaves)
  drawLantern(ctx, w * 0.12, h * 0.44, 18);
  drawLantern(ctx, w * 0.24, h * 0.48, 16);
  drawLantern(ctx, w * 0.76, h * 0.47, 16);
  drawLantern(ctx, w * 0.88, h * 0.43, 18);

  // 1 Black-awning wooden boat (乌篷船) in center canal
  const bx = w * 0.5, by = h * 0.82;
  ctx.fillStyle = '#3B2820';
  ctx.beginPath();
  ctx.moveTo(bx - 88, by);
  ctx.quadraticCurveTo(bx, by + 34, bx + 88, by);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1E222B';
  ctx.beginPath();
  ctx.arc(bx, by, 44, Math.PI, 0);
  ctx.fill();

  // Green weeping willow branches top-left
  ctx.strokeStyle = '#4B8E5C';
  ctx.lineWidth = 4;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(w * (0.04 + i * 0.05), 0);
    ctx.quadraticCurveTo(w * (0.08 + i * 0.05), h * 0.16, w * (0.02 + i * 0.05), h * 0.32);
    ctx.stroke();
  }
};

// 12. 轨道空间站 - Blue Earth curve at bottom, giant silver ring station with 4 golden solar wings, 2 shuttle ships, starry deep space
const paintOrbitalStation: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#050814'],
    [0.6, '#0E1A38'],
    [1, '#164278'],
  ]);
  drawStars(ctx, w, h * 0.72, 110, 120);

  // Glowing blue planet curvature at bottom
  drawRadialGlow(ctx, w * 0.5, h * 1.18, w * 0.8, 'rgba(92, 198, 255, 0.55)');
  ctx.fillStyle = '#246BB2';
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 1.24, w * 0.72, Math.PI, 0);
  ctx.fill();
  ctx.strokeStyle = '#8EE8FF';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 1.24, w * 0.72, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();

  // Giant Silver Ring Station
  const cx = w * 0.5, cy = h * 0.44;
  ctx.strokeStyle = '#DCE8F8';
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.ellipse(cx, cy, 175, 58, -0.2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#5ED9D1';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(cx, cy, 175, 58, -0.2, 0, Math.PI * 2);
  ctx.stroke();

  // Central hub
  ctx.fillStyle = '#EAF2FF';
  ctx.fillRect(cx - 22, cy - 82, 44, 164);

  // 4 Golden solar panel wings
  ctx.fillStyle = '#E6B24C';
  ctx.fillRect(cx - 190, cy - 110, 130, 26);
  ctx.fillRect(cx + 60, cy - 110, 130, 26);
  ctx.fillRect(cx - 190, cy + 84, 130, 26);
  ctx.fillRect(cx + 60, cy + 84, 130, 26);

  // 2 White shuttle ships
  const drawShuttle = (sx: number, sy: number) => {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(sx + 26, sy);
    ctx.lineTo(sx - 20, sy - 12);
    ctx.lineTo(sx - 14, sy);
    ctx.lineTo(sx - 20, sy + 12);
    ctx.closePath();
    ctx.fill();
    drawRadialGlow(ctx, sx - 22, sy, 18, 'rgba(94, 217, 209, 0.85)');
  };
  drawShuttle(w * 0.2, h * 0.24);
  drawShuttle(w * 0.82, h * 0.62);
};

// 13. 深海鲸歌 - Deep azure ocean with sunbeams from top, 1 glowing star-speckled blue whale swimming right, 4 pink-purple jellyfish, coral arch below
const paintWhaleSong: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#13507C'],
    [0.45, '#0B2B52'],
    [1, '#06142E'],
  ]);
  // Sunbeams from surface
  ctx.fillStyle = 'rgba(130, 232, 255, 0.14)';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(w * (0.2 + i * 0.26), 0);
    ctx.lineTo(w * (0.32 + i * 0.26), 0);
    ctx.lineTo(w * (0.14 + i * 0.28), h);
    ctx.lineTo(w * (0.02 + i * 0.28), h);
    ctx.closePath();
    ctx.fill();
  }

  // Bioluminescent blue whale swimming left -> right
  const wx = w * 0.5, wy = h * 0.44;
  drawRadialGlow(ctx, wx, wy, 210, 'rgba(94, 217, 209, 0.25)');
  ctx.fillStyle = '#2B77B8';
  ctx.beginPath();
  ctx.ellipse(wx + 20, wy, 185, 68, -0.08, 0, Math.PI * 2);
  ctx.fill();
  // Tail fluke on left
  ctx.beginPath();
  ctx.moveTo(wx - 150, wy + 12);
  ctx.lineTo(wx - 225, wy - 38);
  ctx.lineTo(wx - 195, wy + 16);
  ctx.lineTo(wx - 220, wy + 56);
  ctx.closePath();
  ctx.fill();
  // Cyan glowing belly & stardust dots
  ctx.fillStyle = '#8CF2F0';
  ctx.beginPath();
  ctx.ellipse(wx + 55, wy + 28, 125, 24, -0.08, 0, Math.PI);
  ctx.fill();
  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = '#D6FFFF';
    ctx.beginPath();
    ctx.arc(wx - 90 + i * 18, wy - 12 + Math.sin(i) * 18, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // 4 Pink-purple glowing jellyfish
  const jellies = [[0.2, 0.24], [0.8, 0.22], [0.24, 0.72], [0.78, 0.7]];
  jellies.forEach(([jx, jy]) => {
    drawRadialGlow(ctx, w * jx, h * jy, 44, 'rgba(225, 130, 255, 0.45)');
    ctx.fillStyle = '#E692FF';
    ctx.beginPath();
    ctx.arc(w * jx, h * jy, 24, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = 'rgba(240, 180, 255, 0.75)';
    ctx.lineWidth = 2.5;
    for (let k = -1; k <= 1; k++) {
      ctx.beginPath();
      ctx.moveTo(w * jx + k * 10, h * jy);
      ctx.quadraticCurveTo(w * jx + k * 12 + 6, h * jy + 26, w * jx + k * 10 - 4, h * jy + 52);
      ctx.stroke();
    }
  });

  // Coral arch at seabed
  ctx.fillStyle = '#18244A';
  ctx.fillRect(0, h * 0.86, w, h * 0.14);
  ctx.fillStyle = '#FF7E9D';
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.9, 120, Math.PI, 0);
  ctx.lineWidth = 26;
  ctx.strokeStyle = '#FF7E9D';
  ctx.stroke();
};

// 14. 落日灯塔 - Crimson-gold sunset, red-and-white striped lighthouse on right cliff shining yellow beam to left, 4 seagulls, dark sea
const paintLighthouse: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#2A1D47'],
    [0.42, '#993C5C'],
    [0.68, '#F29A5C'],
    [1, '#1C223B'],
  ]);
  drawFullMoon(ctx, w * 0.28, h * 0.58, 54, '#FFE6A3', 'rgba(255, 178, 92, 0.6)');
  // Sea
  ctx.fillStyle = '#253252';
  ctx.fillRect(0, h * 0.62, w, h * 0.38);

  // 4 Seagulls
  drawBird(ctx, w * 0.18, h * 0.24, 16, '#2A1730');
  drawBird(ctx, w * 0.28, h * 0.29, 14, '#2A1730');
  drawBird(ctx, w * 0.40, h * 0.22, 16, '#2A1730');
  drawBird(ctx, w * 0.50, h * 0.27, 13, '#2A1730');

  // Right rocky cliff
  ctx.fillStyle = '#262336';
  ctx.beginPath();
  ctx.moveTo(w * 0.55, h);
  ctx.lineTo(w * 0.64, h * 0.68);
  ctx.lineTo(w, h * 0.66);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  // Yellow lighthouse light beam shining left
  ctx.fillStyle = 'rgba(255, 240, 155, 0.32)';
  ctx.beginPath();
  ctx.moveTo(w * 0.77, h * 0.35);
  ctx.lineTo(0, h * 0.22);
  ctx.lineTo(0, h * 0.44);
  ctx.closePath();
  ctx.fill();

  // Red & white striped lighthouse
  const lx = w * 0.78, ly = h * 0.68;
  const bands = ['#E0434B', '#FFFFFF', '#E0434B', '#FFFFFF', '#E0434B'];
  bands.forEach((col, i) => {
    const bw = 72 - i * 6;
    ctx.fillStyle = col;
    ctx.fillRect(lx - bw / 2, ly - (i + 1) * 52, bw, 52);
  });
  ctx.fillStyle = '#FFF09C';
  ctx.fillRect(lx - 22, ly - 294, 44, 34);
  ctx.fillStyle = '#C93840';
  ctx.beginPath();
  ctx.moveTo(lx - 28, ly - 294);
  ctx.lineTo(lx, ly - 324);
  ctx.lineTo(lx + 28, ly - 294);
  ctx.closePath();
  ctx.fill();
};

// 15. 夏日车站 - Bright blue sky with giant white cumulonimbus cloud, blue sea behind, blue-and-white coastal train passing, yellow-black striped crossing gate with 2 red signal lights
const paintSummerStation: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#2B85E4'],
    [0.55, '#8ED6FF'],
    [1, '#E0F6FF'],
  ]);
  // Giant white summer cloud
  drawCloud(ctx, w * 0.56, h * 0.28, 2.4, 'rgba(255, 255, 255, 0.94)');
  drawCloud(ctx, w * 0.22, h * 0.34, 1.5, 'rgba(255, 255, 255, 0.88)');

  // Blue ocean strip
  ctx.fillStyle = '#1E74B8';
  ctx.fillRect(0, h * 0.56, w, h * 0.14);

  // Asphalt road & tracks
  ctx.fillStyle = '#5D6678';
  ctx.fillRect(0, h * 0.68, w, h * 0.32);

  // Blue-and-white coastal train
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(w * 0.14, h * 0.50, w * 0.78, h * 0.18);
  ctx.fillStyle = '#2B7AD4';
  ctx.fillRect(w * 0.14, h * 0.61, w * 0.78, h * 0.06);
  // 5 Train windows
  ctx.fillStyle = '#334C6B';
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(w * (0.19 + i * 0.14), h * 0.53, w * 0.10, h * 0.06);
  }

  // Yellow-black crossing gate on left
  ctx.fillStyle = '#2B2B30';
  ctx.fillRect(w * 0.18, h * 0.42, 16, h * 0.48);
  // Horizontal striped bar
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#F2C641' : '#1E1E24';
    ctx.fillRect(w * 0.2 + i * 58, h * 0.74, 58, 16);
  }
  // 2 Red glowing warning lamps
  drawRadialGlow(ctx, w * 0.16, h * 0.5, 24, 'rgba(255, 70, 70, 0.75)');
  drawRadialGlow(ctx, w * 0.24, h * 0.5, 24, 'rgba(255, 70, 70, 0.75)');
  ctx.fillStyle = '#FF4248';
  ctx.beginPath();
  ctx.arc(w * 0.16, h * 0.5, 11, 0, Math.PI * 2);
  ctx.arc(w * 0.24, h * 0.5, 11, 0, Math.PI * 2);
  ctx.fill();
};

// 16. 烘焙晨光 - Warm bakery counter, wooden tray with 3 golden croissants on left, 1 strawberry shortcake slice in center, 2 latte cups on right, hanging warm pendant lamp
const paintBakeryMorning: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#4F3526'],
    [0.5, '#8C5E3E'],
    [1, '#3D271B'],
  ]);
  // Hanging pendant lamp top-center
  ctx.strokeStyle = '#261812';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(w * 0.5, 0);
  ctx.lineTo(w * 0.5, h * 0.18);
  ctx.stroke();
  drawRadialGlow(ctx, w * 0.5, h * 0.24, 220, 'rgba(255, 225, 150, 0.5)');
  ctx.fillStyle = '#F2C66D';
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.22, 48, Math.PI, 0);
  ctx.fill();

  // Bakery marble & wood counter
  ctx.fillStyle = '#E8D8C2';
  ctx.fillRect(0, h * 0.58, w, h * 0.42);

  // Wooden tray on left with 3 golden croissants
  ctx.fillStyle = '#8F5B36';
  ctx.fillRect(w * 0.08, h * 0.68, w * 0.36, h * 0.16);
  [0.16, 0.26, 0.36].forEach((cx) => {
    ctx.fillStyle = '#E69B3A';
    ctx.beginPath();
    ctx.ellipse(w * cx, h * 0.74, 34, 20, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#C67420';
    ctx.fillRect(w * cx - 10, h * 0.73, 20, 4);
  });

  // 1 Strawberry cake slice in center on white plate
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(w * 0.54, h * 0.80, 62, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFF5DC';
  ctx.fillRect(w * 0.49, h * 0.70, 84, 72);
  ctx.fillStyle = '#FF5C75';
  ctx.fillRect(w * 0.49, h * 0.73, 84, 12);
  // Strawberry on top
  ctx.fillStyle = '#E63946';
  ctx.beginPath();
  ctx.arc(w * 0.54, h * 0.68, 16, 0, Math.PI * 2);
  ctx.fill();

  // 2 Latte coffee cups on right
  [0.75, 0.87].forEach((kx, idx) => {
    ctx.fillStyle = idx === 0 ? '#FFFFFF' : '#EED5B8';
    ctx.fillRect(w * kx - 26, h * 0.69, 52, 58);
    ctx.fillStyle = '#8C5230';
    ctx.beginPath();
    ctx.ellipse(w * kx, h * 0.69, 26, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  });
};

// 17. 竹林熊猫 - Green bamboo stalks (6 prominent stalks), morning mist, giant panda sitting on rock eating a green bamboo shoot, 2 yellow butterflies
const paintBambooPanda: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#D2EAD8'],
    [0.5, '#86B898'],
    [1, '#315C44'],
  ]);
  // 6 Vertical bamboo stalks
  const stalks = [0.09, 0.21, 0.34, 0.72, 0.84, 0.94];
  stalks.forEach((sx, idx) => {
    ctx.fillStyle = idx % 2 === 0 ? '#3E8255' : '#4E9A66';
    ctx.fillRect(w * sx, 0, 22, h * 0.86);
    ctx.fillStyle = '#C9E8C6';
    for (let y = 0.1; y < 0.85; y += 0.16) {
      ctx.fillRect(w * sx - 2, h * y, 26, 5);
    }
  });

  // Ground & gray rock
  ctx.fillStyle = '#3C754F';
  ctx.fillRect(0, h * 0.76, w, h * 0.24);
  ctx.fillStyle = '#7E8A8E';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.84, 118, 42, 0, 0, Math.PI * 2);
  ctx.fill();

  // Giant Panda sitting on rock
  const px = w * 0.5, py = h * 0.70;
  // White belly
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(px, py + 24, 68, 76, 0, 0, Math.PI * 2);
  ctx.fill();
  // Black shoulders/arms & legs
  ctx.fillStyle = '#1E2028';
  ctx.beginPath();
  ctx.ellipse(px - 54, py + 12, 24, 42, 0.3, 0, Math.PI * 2);
  ctx.ellipse(px + 54, py + 12, 24, 42, -0.3, 0, Math.PI * 2);
  ctx.ellipse(px - 44, py + 84, 28, 22, 0, 0, Math.PI * 2);
  ctx.ellipse(px + 44, py + 84, 28, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  // Head + black ears + eye patches
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(px, py - 58, 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1E2028';
  ctx.beginPath();
  ctx.arc(px - 44, py - 102, 20, 0, Math.PI * 2);
  ctx.arc(px + 44, py - 102, 20, 0, Math.PI * 2);
  ctx.ellipse(px - 20, py - 62, 16, 12, -0.25, 0, Math.PI * 2);
  ctx.ellipse(px + 20, py - 62, 16, 12, 0.25, 0, Math.PI * 2);
  ctx.arc(px, py - 44, 7, 0, Math.PI * 2);
  ctx.fill();
  // Green bamboo shoot held in paws
  ctx.fillStyle = '#6CC76B';
  ctx.fillRect(px - 10, py - 24, 20, 62);

  // 2 Yellow butterflies
  drawButterfly(ctx, w * 0.26, h * 0.44, 20, '#F5CE58', '#FFF6BF');
  drawButterfly(ctx, w * 0.74, h * 0.48, 19, '#F5CE58', '#FFF6BF');
};

// 18. 沙漠星帐 - Diagonal Milky Way across indigo sky, 2 glowing yellow triangular tents, orange campfire between tents, 1 tall cactus on right dune
const paintDesertCamp: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#090D24'],
    [0.5, '#1B2552'],
    [0.75, '#3A3A6E'],
    [1, '#261C2E'],
  ]);
  drawStars(ctx, w, h * 0.65, 115, 180);

  // Milky Way diagonal band
  ctx.save();
  ctx.translate(w * 0.5, h * 0.3);
  ctx.rotate(-0.55);
  const mw = ctx.createLinearGradient(0, -80, 0, 80);
  mw.addColorStop(0, 'rgba(155, 123, 255, 0)');
  mw.addColorStop(0.5, 'rgba(205, 188, 255, 0.34)');
  mw.addColorStop(1, 'rgba(94, 217, 209, 0)');
  ctx.fillStyle = mw;
  ctx.fillRect(-w, -75, w * 2, 150);
  ctx.restore();

  // Sand dunes
  ctx.fillStyle = '#A67248';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.72);
  ctx.quadraticCurveTo(w * 0.3, h * 0.60, w * 0.64, h * 0.70);
  ctx.quadraticCurveTo(w * 0.85, h * 0.62, w, h * 0.68);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // 2 Glowing warm yellow triangular tents
  const drawTent = (tx: number, ty: number, sc: number) => {
    drawRadialGlow(ctx, tx, ty - 28 * sc, 90 * sc, 'rgba(255, 208, 102, 0.5)');
    ctx.fillStyle = '#F7C95B';
    ctx.beginPath();
    ctx.moveTo(tx - 65 * sc, ty);
    ctx.lineTo(tx, ty - 86 * sc);
    ctx.lineTo(tx + 65 * sc, ty);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#4B3226';
    ctx.beginPath();
    ctx.moveTo(tx - 16 * sc, ty);
    ctx.lineTo(tx, ty - 46 * sc);
    ctx.lineTo(tx + 16 * sc, ty);
    ctx.closePath();
    ctx.fill();
  };
  drawTent(w * 0.28, h * 0.80, 1.0);
  drawTent(w * 0.70, h * 0.78, 0.82);

  // Orange campfire between tents
  const fx = w * 0.49, fy = h * 0.85;
  drawRadialGlow(ctx, fx, fy - 12, 70, 'rgba(255, 130, 50, 0.65)');
  ctx.fillStyle = '#FF6A2B';
  ctx.beginPath();
  ctx.moveTo(fx - 22, fy);
  ctx.quadraticCurveTo(fx, fy - 56, fx + 22, fy);
  ctx.fill();
  ctx.fillStyle = '#FFE072';
  ctx.beginPath();
  ctx.moveTo(fx - 12, fy);
  ctx.quadraticCurveTo(fx, fy - 34, fx + 12, fy);
  ctx.fill();

  // 1 Tall green cactus silhouette on right
  ctx.fillStyle = '#2E5C48';
  ctx.fillRect(w * 0.87, h * 0.66, 18, 110);
  ctx.fillRect(w * 0.83, h * 0.71, 24, 12);
  ctx.fillRect(w * 0.83, h * 0.66, 12, 48);
  ctx.fillRect(w * 0.89, h * 0.74, 24, 12);
  ctx.fillRect(w * 0.91, h * 0.69, 12, 46);
};

// 19. 赛博拉面馆 - Rainy cyberpunk alley, wooden ramen stall with blue noren curtains, 3 red lanterns under eaves, cyan robotic lucky cat on counter, neon pink sign above
const paintCyberRamen: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#0C0E22'],
    [0.6, '#1E183D'],
    [1, '#101226'],
  ]);
  // Neon pink sign overhead
  drawRadialGlow(ctx, w * 0.5, h * 0.22, 160, 'rgba(255, 92, 180, 0.45)');
  ctx.strokeStyle = '#FF62B8';
  ctx.lineWidth = 6;
  ctx.strokeRect(w * 0.22, h * 0.14, w * 0.56, h * 0.13);
  ctx.fillStyle = '#FFE8F6';
  ctx.font = 'bold 42px "Noto Sans SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('拉面 · RAMEN', w * 0.5, h * 0.225);

  // Ramen stall frame
  ctx.fillStyle = '#2A233A';
  ctx.fillRect(w * 0.12, h * 0.34, w * 0.76, h * 0.46);
  // Warm interior glow
  ctx.fillStyle = '#FFB660';
  ctx.fillRect(w * 0.18, h * 0.42, w * 0.64, h * 0.26);

  // 4 Blue noren curtains
  ctx.fillStyle = '#2B538F';
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(w * (0.20 + i * 0.155), h * 0.42, w * 0.13, h * 0.11);
  }

  // 3 Red lanterns under eaves
  drawLantern(ctx, w * 0.25, h * 0.37, 20);
  drawLantern(ctx, w * 0.50, h * 0.37, 20);
  drawLantern(ctx, w * 0.75, h * 0.37, 20);

  // Counter & steaming bowl + Cyan robotic lucky cat
  ctx.fillStyle = '#5C3A28';
  ctx.fillRect(w * 0.14, h * 0.66, w * 0.72, 24);
  // Ramen bowl left
  ctx.fillStyle = '#E0434B';
  ctx.beginPath();
  ctx.arc(w * 0.36, h * 0.65, 32, 0, Math.PI);
  ctx.fill();
  // Cyan robotic lucky cat right
  ctx.fillStyle = '#5ED9D1';
  ctx.beginPath();
  ctx.arc(w * 0.66, h * 0.61, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(w * 0.65, h * 0.60, 5, 0, Math.PI * 2);
  ctx.arc(w * 0.675, h * 0.60, 5, 0, Math.PI * 2);
  ctx.fill();

  // Rain streaks
  ctx.strokeStyle = 'rgba(130, 210, 255, 0.32)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 36; i++) {
    const rx = ((i * 53) % 100) / 100 * w;
    const ry = ((i * 37) % 90) / 100 * h;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 8, ry + 32);
    ctx.stroke();
  }
};

// 20. 秋枫古寺 - Golden sunset sky, 3-tier wooden pagoda on right, fiery red maple canopies on left, stone stairs, koi pond with 3 orange koi fish
const paintMapleTemple: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#4F355C'],
    [0.45, '#D46E4E'],
    [0.75, '#F5C478'],
    [1, '#3D2E35'],
  ]);
  drawFullMoon(ctx, w * 0.34, h * 0.28, 46, '#FFF2C2', 'rgba(255, 210, 130, 0.55)');

  // 3-tier ancient pagoda on right
  const px = w * 0.68;
  for (let tier = 0; tier < 3; tier++) {
    const ty = h * (0.56 - tier * 0.12);
    const tw = 150 - tier * 24;
    ctx.fillStyle = '#7D3B2B';
    ctx.fillRect(px - tw * 0.35, ty, tw * 0.7, 56);
    ctx.fillStyle = '#2B2326';
    ctx.beginPath();
    ctx.moveTo(px - tw * 0.65, ty + 6);
    ctx.quadraticCurveTo(px, ty - 28, px + tw * 0.65, ty + 6);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#F2C66D';
  ctx.fillRect(px - 3, h * 0.22, 6, 48);

  // Fiery red maple canopies on left
  [[0.12, 0.34, 115, '#D93B3B'], [0.28, 0.42, 95, '#EC6236'], [0.08, 0.56, 85, '#B82B32']].forEach(
    ([mx, my, mr, col]) => {
      ctx.fillStyle = col as string;
      ctx.beginPath();
      ctx.arc(w * (mx as number), h * (my as number), mr as number, 0, Math.PI * 2);
      ctx.fill();
    }
  );

  // Pond below with 3 orange koi fish
  ctx.fillStyle = '#2D4D66';
  ctx.fillRect(0, h * 0.72, w, h * 0.28);
  const koi = [[0.28, 0.82], [0.54, 0.88], [0.76, 0.80]];
  koi.forEach(([kx, ky]) => {
    ctx.fillStyle = '#FF7E36';
    ctx.beginPath();
    ctx.ellipse(w * kx, h * ky, 26, 10, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(w * kx - 24, h * ky);
    ctx.lineTo(w * kx - 40, h * ky - 10);
    ctx.lineTo(w * kx - 40, h * ky + 10);
    ctx.closePath();
    ctx.fill();
  });
};

// 21. 星夜花园 (7-Day Exclusive SSR) - Full silver moon, white marble arch draped with purple wisteria vines, silver fountain in center, 2 glowing white deer on left & right, starry garden
const paintStarlightGarden: Painter = (ctx, w, h) => {
  drawSkyGradient(ctx, w, h, [
    [0, '#0D0E26'],
    [0.45, '#251C54'],
    [0.78, '#46317A'],
    [1, '#191936'],
  ]);
  drawStars(ctx, w, h * 0.65, 90, 210);
  drawFullMoon(ctx, w * 0.5, h * 0.18, 52, '#FFF9E8', 'rgba(218, 200, 255, 0.55)');

  // White marble arch
  ctx.strokeStyle = '#EAE6F8';
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.66, 195, Math.PI, 0);
  ctx.stroke();

  // Hanging purple wisteria vines on arch
  for (let i = 0; i < 9; i++) {
    const vx = w * (0.24 + i * 0.065);
    const vy = h * (0.44 + Math.abs(i - 4) * 0.025);
    ctx.fillStyle = i % 2 === 0 ? '#B88BFF' : '#D5B5FF';
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      ctx.arc(vx, vy + k * 14, 10 - k * 1.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Garden grass
  ctx.fillStyle = '#243C54';
  ctx.fillRect(0, h * 0.72, w, h * 0.28);

  // Silver fountain in center
  drawRadialGlow(ctx, w * 0.5, h * 0.70, 95, 'rgba(130, 232, 255, 0.45)');
  ctx.fillStyle = '#DCE8FF';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.78, 72, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(w * 0.5 - 12, h * 0.68, 24, 52);
  ctx.strokeStyle = '#9BF2FF';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(w * 0.5, h * 0.68);
  ctx.quadraticCurveTo(w * 0.43, h * 0.62, w * 0.42, h * 0.77);
  ctx.moveTo(w * 0.5, h * 0.68);
  ctx.quadraticCurveTo(w * 0.57, h * 0.62, w * 0.58, h * 0.77);
  ctx.stroke();

  // 2 Glowing white spirit deer (left & right)
  const drawDeer = (dx: number, dy: number, dir: number) => {
    drawRadialGlow(ctx, dx, dy - 10, 52, 'rgba(210, 230, 255, 0.35)');
    ctx.fillStyle = '#F2F6FF';
    ctx.beginPath();
    ctx.ellipse(dx, dy, 28, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(dx - 18, dy + 8, 6, 30);
    ctx.fillRect(dx + 12, dy + 8, 6, 30);
    ctx.beginPath();
    ctx.arc(dx + dir * 24, dy - 24, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(dx + dir * 18, dy - 22, 10, 24);
  };
  drawDeer(w * 0.24, h * 0.84, 1);
  drawDeer(w * 0.76, h * 0.84, -1);
};

const PAINTERS: Record<string, Painter> = {
  wp_01: paintCloudKingdom,
  wp_02: paintSunnyTabby,
  wp_03: paintMistyPeaks,
  wp_04: paintNeonMetropolis,
  wp_05: paintAstralObservatory,
  wp_06: paintFairyGlade,
  wp_07: paintSakuraBridge,
  wp_08: paintAuroraCabin,
  wp_09: paintCozyBooks,
  wp_10: paintShibaBeach,
  wp_11: paintWaterTown,
  wp_12: paintOrbitalStation,
  wp_13: paintWhaleSong,
  wp_14: paintLighthouse,
  wp_15: paintSummerStation,
  wp_16: paintBakeryMorning,
  wp_17: paintBambooPanda,
  wp_18: paintDesertCamp,
  wp_19: paintCyberRamen,
  wp_20: paintMapleTemple,
  wp_21: paintStarlightGarden,
};

export function renderWallpaperToCanvas(
  canvas: HTMLCanvasElement,
  wallpaperId: string,
  options?: { locked?: boolean }
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const painter = PAINTERS[wallpaperId] || paintCloudKingdom;

  if (options?.locked) {
    // Security simulation (§5.2 & §10.5): never draw sharp details when locked; draw low-res blurred silhouette only
    const off = document.createElement('canvas');
    off.width = 48;
    off.height = 60;
    const offCtx = off.getContext('2d');
    if (offCtx) {
      painter(offCtx, off.width, off.height);
      ctx.save();
      ctx.filter = 'blur(18px) brightness(0.45) saturate(0.7)';
      ctx.drawImage(off, -20, -20, w + 40, h + 40);
      ctx.restore();
      ctx.fillStyle = 'rgba(16, 17, 28, 0.38)';
      ctx.fillRect(0, 0, w, h);
    }
    return;
  }

  painter(ctx, w, h);
}

export function exportWallpaperDataUrl(wallpaperId: string, title: string): string {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1440;
  renderWallpaperToCanvas(canvas, wallpaperId, { locked: false });
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Subtle corner signature
    ctx.fillStyle = 'rgba(16, 17, 28, 0.42)';
    ctx.fillRect(36, 1348, 360, 52);
    ctx.fillStyle = '#F2C66D';
    ctx.font = '600 22px "Noto Sans SC", sans-serif';
    ctx.fillText(`忆境 MEMORY REALM · ${title}`, 54, 1382);
  }
  return canvas.toDataURL('image/png');
}
