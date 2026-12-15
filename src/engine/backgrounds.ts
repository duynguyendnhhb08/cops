import { BackgroundPreset, WeatherAtmosphere } from '../types';

export function drawBackground(
  ctx: CanvasRenderingContext2D,
  preset: BackgroundPreset,
  w: number,
  h: number,
  t: number,
  customBgImg?: HTMLImageElement
) {
  ctx.save();
  if (preset === 'custom' && customBgImg && customBgImg.complete && customBgImg.naturalWidth > 0) {
    // Cover-fit custom background
    const imgAspect = customBgImg.naturalWidth / customBgImg.naturalHeight;
    const canvasAspect = w / h;
    let dw = w;
    let dh = h;
    let dx = 0;
    let dy = 0;
    if (imgAspect > canvasAspect) {
      dw = h * imgAspect;
      dx = (w - dw) / 2;
    } else {
      dh = w / imgAspect;
      dy = (h - dh) / 2;
    }
    ctx.drawImage(customBgImg, dx, dy, dw, dh);
    ctx.restore();
    return;
  }

  switch (preset) {
    case 'riverbank':
      drawRiverbank(ctx, w, h, t);
      break;
    case 'cliff_graveyard':
      drawCliffGraveyard(ctx, w, h, t);
      break;
    case 'jungle_village':
      drawJungleVillage(ctx, w, h, t);
      break;
    case 'night_road':
      drawNightRoad(ctx, w, h, t);
      break;
    case 'village_square':
      drawVillageSquare(ctx, w, h, t);
      break;
    case 'deep_forest':
      drawDeepForest(ctx, w, h, t);
      break;
    case 'ocean_boat':
      drawOceanBoat(ctx, w, h, t);
      break;
    case 'mountain_bridge':
      drawMountainBridge(ctx, w, h, t);
      break;
    case 'city_alley':
      drawCityAlley(ctx, w, h, t);
      break;
    case 'indoor_house':
      drawIndoorHouse(ctx, w, h, t);
      break;
    default:
      drawRiverbank(ctx, w, h, t);
  }
  ctx.restore();
}

export function drawWeatherAtmosphere(
  ctx: CanvasRenderingContext2D,
  weather: WeatherAtmosphere | undefined,
  w: number,
  h: number,
  t: number
) {
  if (!weather || weather === 'none') return;
  ctx.save();

  if (weather === 'rain' || weather === 'storm') {
    // Cool stormy tint
    ctx.fillStyle = weather === 'storm' ? 'rgba(10, 20, 40, 0.28)' : 'rgba(20, 40, 70, 0.14)';
    ctx.fillRect(0, 0, w, h);

    // Diagonal animated rain streaks
    ctx.strokeStyle = 'rgba(200, 230, 255, 0.45)';
    ctx.lineWidth = Math.max(1.2, w * 0.0022);
    const count = weather === 'storm' ? 95 : 55;
    for (let i = 0; i < count; i++) {
      const rx = ((i * 73 + t * 240) % (w + 160)) - 80;
      const ry = ((i * 131 + t * 920) % (h + 160)) - 80;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 14, ry + 38);
      ctx.stroke();
    }

    // Lightning flash on storm
    if (weather === 'storm') {
      const flashPhase = (t * 0.85) % 1;
      if (flashPhase > 0.91 && flashPhase < 0.96) {
        ctx.fillStyle = 'rgba(235, 248, 255, 0.45)';
        ctx.fillRect(0, 0, w, h);
        // Jagged lightning bolt
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.68, 0);
        ctx.lineTo(w * 0.62, h * 0.16);
        ctx.lineTo(w * 0.70, h * 0.24);
        ctx.lineTo(w * 0.59, h * 0.42);
        ctx.stroke();
      }
    }
  } else if (weather === 'fog') {
    // Creeping misty fog layers
    const drift1 = Math.sin(t * 0.5) * w * 0.08;
    const drift2 = Math.cos(t * 0.35) * w * 0.1;
    const fogGrad = ctx.createLinearGradient(0, h * 0.45, 0, h);
    fogGrad.addColorStop(0, 'rgba(220, 235, 240, 0)');
    fogGrad.addColorStop(0.55, 'rgba(210, 228, 235, 0.32)');
    fogGrad.addColorStop(1, 'rgba(200, 220, 228, 0.55)');
    ctx.fillStyle = fogGrad;
    ctx.fillRect(0, h * 0.45, w, h * 0.55);

    ctx.fillStyle = 'rgba(235, 245, 250, 0.22)';
    ctx.beginPath();
    ctx.ellipse(w * 0.3 + drift1, h * 0.68, w * 0.55, h * 0.08, 0, 0, Math.PI * 2);
    ctx.ellipse(w * 0.72 + drift2, h * 0.8, w * 0.6, h * 0.09, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (weather === 'fire_glow') {
    const flick = 0.2 + Math.abs(Math.sin(t * 11)) * 0.14;
    const glow = ctx.createRadialGradient(w * 0.5, h * 0.85, w * 0.05, w * 0.5, h * 0.75, w * 0.85);
    glow.addColorStop(0, `rgba(255, 110, 20, ${flick})`);
    glow.addColorStop(0.6, `rgba(220, 50, 10, ${flick * 0.45})`);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Rising glowing embers
    ctx.fillStyle = '#fde047';
    for (let i = 0; i < 24; i++) {
      const ex = ((i * 89 + Math.sin(t * 2 + i) * 35) % w + w) % w;
      const ey = h - (((i * 67 + t * 110) % (h * 0.85)));
      ctx.globalAlpha = 0.45 + 0.5 * Math.abs(Math.sin(t * 6 + i));
      ctx.beginPath();
      ctx.arc(ex, ey, 2.5 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (weather === 'blood_vignette') {
    const pulse = 0.36 + Math.abs(Math.sin(t * 4)) * 0.18;
    const vig = ctx.createRadialGradient(w / 2, h / 2, w * 0.28, w / 2, h / 2, w * 0.92);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, `rgba(145, 0, 0, ${pulse})`);
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
  }

  ctx.restore();
}

function drawRiverbank(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  // 1. Sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.42);
  skyGrad.addColorStop(0, '#81d4fa');
  skyGrad.addColorStop(0.55, '#b3e5fc');
  skyGrad.addColorStop(1, '#e1f5fe');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h * 0.45);

  // Stylized drifting clouds
  ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
  const drift = (t * 8) % (w * 1.4);
  const drawCloud = (cx: number, cy: number, s: number) => {
    const x = ((cx + drift) % (w * 1.35)) - w * 0.15;
    ctx.beginPath();
    ctx.ellipse(x, cy, 75 * s, 22 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x - 36 * s, cy + 8 * s, 45 * s, 16 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 42 * s, cy + 6 * s, 52 * s, 18 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  drawCloud(w * 0.2, h * 0.08, w / 720);
  drawCloud(w * 0.72, h * 0.14, (w / 720) * 1.2);
  drawCloud(w * 0.45, h * 0.21, (w / 720) * 0.85);

  // 2. Distant green hill (left)
  ctx.fillStyle = '#4caf50';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.12);
  ctx.quadraticCurveTo(w * 0.26, h * 0.24, w * 0.56, h * 0.32);
  ctx.lineTo(0, h * 0.36);
  ctx.closePath();
  ctx.fill();

  // Hill terrace stripes
  ctx.fillStyle = '#66bb6a';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.18);
  ctx.quadraticCurveTo(w * 0.22, h * 0.27, w * 0.48, h * 0.33);
  ctx.lineTo(0, h * 0.35);
  ctx.closePath();
  ctx.fill();

  // Foliage treeline top-left
  ctx.fillStyle = '#2e7d32';
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.arc(w * (0.04 + i * 0.055), h * (0.14 + i * 0.022), w * 0.065, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Sandy beach base (middle & lower)
  const sandGrad = ctx.createLinearGradient(0, h * 0.33, 0, h * 0.88);
  sandGrad.addColorStop(0, '#f4d35e');
  sandGrad.addColorStop(0.55, '#e9c46a');
  sandGrad.addColorStop(1, '#d8b45c');
  ctx.fillStyle = sandGrad;
  ctx.fillRect(0, h * 0.33, w, h * 0.67);

  // 4. Winding Blue River
  const riverGrad = ctx.createLinearGradient(0, h * 0.32, w * 0.8, h * 0.62);
  riverGrad.addColorStop(0, '#0288d1');
  riverGrad.addColorStop(0.45, '#29b6f6');
  riverGrad.addColorStop(1, '#039be5');
  ctx.fillStyle = riverGrad;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.33);
  ctx.quadraticCurveTo(w * 0.45, h * 0.34, w, h * 0.31);
  ctx.lineTo(w, h * 0.37);
  ctx.bezierCurveTo(w * 0.72, h * 0.42, w * 0.56, h * 0.54, w * 0.36, h * 0.60);
  ctx.bezierCurveTo(w * 0.18, h * 0.65, w * 0.05, h * 0.66, 0, h * 0.66);
  ctx.closePath();
  ctx.fill();

  // Animated water ripples
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = Math.max(1.5, w * 0.003);
  for (let i = 0; i < 16; i++) {
    const rx = ((i * 83 + t * 25) % (w * 0.75)) + w * 0.04;
    const ry = h * (0.37 + ((i * 37) % 24) * 0.01);
    const len = w * (0.04 + (i % 3) * 0.02);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + len, ry);
    ctx.stroke();
  }

  // Right green bush cluster beside river
  ctx.fillStyle = '#2e7d32';
  const bushes = [
    [0.95, 0.36, 0.11],
    [0.84, 0.39, 0.09],
    [0.75, 0.42, 0.075],
    [0.92, 0.45, 0.10],
    [0.82, 0.47, 0.07],
  ];
  for (const [bx, by, br] of bushes) {
    ctx.beginPath();
    ctx.arc(w * bx, h * by, w * br, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#43a047';
  for (const [bx, by, br] of bushes) {
    ctx.beginPath();
    ctx.arc(w * (bx - 0.01), h * (by - 0.01), w * br * 0.68, 0, Math.PI * 2);
    ctx.fill();
  }

  // Pebbles & grass tufts on beach
  ctx.fillStyle = '#78909c';
  ctx.beginPath();
  ctx.ellipse(w * 0.96, h * 0.66, w * 0.06, h * 0.025, -0.2, 0, Math.PI * 2);
  ctx.fill();

  const tufts = [
    [0.24, 0.66],
    [0.42, 0.72],
    [0.72, 0.62],
    [0.65, 0.75],
    [0.82, 0.69],
    [0.14, 0.77],
  ];
  ctx.strokeStyle = '#388e3c';
  ctx.lineWidth = Math.max(2, w * 0.004);
  for (const [gx, gy] of tufts) {
    ctx.beginPath();
    ctx.moveTo(w * gx, h * gy);
    ctx.lineTo(w * gx - w * 0.012, h * gy - h * 0.018);
    ctx.moveTo(w * gx, h * gy);
    ctx.lineTo(w * gx + w * 0.002, h * gy - h * 0.022);
    ctx.moveTo(w * gx, h * gy);
    ctx.lineTo(w * gx + w * 0.014, h * gy - h * 0.016);
    ctx.stroke();
  }

  // 5. Lower village foreground strip (like 22.mp4 bottom house + banana leaves)
  ctx.fillStyle = '#d3b25a';
  ctx.fillRect(0, h * 0.78, w, h * 0.22);

  // Wooden stilt/village house on bottom-left
  const hx = w * 0.01;
  const hy = h * 0.86;
  const hw = w * 0.45;
  const hh = h * 0.14;

  // Chimney
  ctx.fillStyle = '#8d3b2c';
  ctx.fillRect(hx + hw * 0.68, hy - hh * 0.15, hw * 0.1, hh * 0.35);

  // Roof
  ctx.fillStyle = '#9e5a31';
  ctx.beginPath();
  ctx.moveTo(hx - w * 0.02, hy + hh * 0.32);
  ctx.lineTo(hx + hw * 0.32, hy - hh * 0.05);
  ctx.lineTo(hx + hw * 0.92, hy + hh * 0.05);
  ctx.lineTo(hx + hw * 1.04, hy + hh * 0.35);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#5d341c';
  ctx.lineWidth = Math.max(2, w * 0.003);
  ctx.stroke();

  // House body planks
  ctx.fillStyle = '#c89b62';
  ctx.fillRect(hx + hw * 0.05, hy + hh * 0.32, hw * 0.9, hh * 0.75);
  ctx.strokeStyle = '#7a5228';
  ctx.lineWidth = Math.max(1, w * 0.002);
  for (let i = 1; i < 12; i++) {
    const px = hx + hw * 0.05 + (hw * 0.9 * i) / 12;
    ctx.beginPath();
    ctx.moveTo(px, hy + hh * 0.32);
    ctx.lineTo(px, h);
    ctx.stroke();
  }
  // Windows
  ctx.fillStyle = '#3e2723';
  ctx.fillRect(hx + hw * 0.18, hy + hh * 0.48, hw * 0.16, hh * 0.25);
  ctx.fillRect(hx + hw * 0.56, hy + hh * 0.48, hw * 0.2, hh * 0.25);
  ctx.strokeStyle = '#e6c89c';
  ctx.lineWidth = Math.max(2, w * 0.003);
  ctx.strokeRect(hx + hw * 0.18, hy + hh * 0.48, hw * 0.16, hh * 0.25);
  ctx.strokeRect(hx + hw * 0.56, hy + hh * 0.48, hw * 0.2, hh * 0.25);

  // Tropical palm / banana leaves bottom-right
  const drawLeaf = (ox: number, oy: number, angle: number, len: number) => {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(angle);
    ctx.fillStyle = '#689f38';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(len * 0.5, -len * 0.22, len, 0);
    ctx.quadraticCurveTo(len * 0.5, len * 0.2, 0, 0);
    ctx.fill();
    ctx.strokeStyle = '#33691e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(len * 0.95, 0);
    ctx.stroke();
    ctx.restore();
  };
  drawLeaf(w * 0.72, h * 0.99, -2.3, w * 0.24);
  drawLeaf(w * 0.76, h * 0.99, -1.7, w * 0.25);
  drawLeaf(w * 0.80, h * 0.99, -1.1, w * 0.26);
  drawLeaf(w * 0.92, h * 0.97, -2.5, w * 0.28);
  drawLeaf(w * 0.96, h * 0.97, -1.9, w * 0.24);
}

function drawCliffGraveyard(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  // 1. Sunset Sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.55);
  skyGrad.addColorStop(0, '#2a6f7b');
  skyGrad.addColorStop(0.35, '#8bb174');
  skyGrad.addColorStop(0.75, '#f6d38b');
  skyGrad.addColorStop(1, '#fff3c4');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h * 0.58);

  // Glowing Sun
  const sunX = w * 0.48;
  const sunY = h * 0.34;
  const pulse = Math.sin(t * 1.5) * 4;
  const sunGlow = ctx.createRadialGradient(sunX, sunY, w * 0.05, sunX, sunY, w * 0.42 + pulse);
  sunGlow.addColorStop(0, 'rgba(255, 255, 240, 0.98)');
  sunGlow.addColorStop(0.25, 'rgba(255, 245, 200, 0.75)');
  sunGlow.addColorStop(0.6, 'rgba(255, 224, 150, 0.25)');
  sunGlow.addColorStop(1, 'rgba(255, 224, 150, 0)');
  ctx.fillStyle = sunGlow;
  ctx.beginPath();
  ctx.arc(sunX, sunY, w * 0.44, 0, Math.PI * 2);
  ctx.fill();

  // 2. Distant Pine Forest Silhouettes
  const drawPine = (px: number, py: number, pw: number, ph: number, color: string) => {
    ctx.fillStyle = color;
    for (let tier = 0; tier < 4; tier++) {
      const ty = py - ph * (0.2 + tier * 0.22);
      const tw = pw * (1 - tier * 0.2);
      ctx.beginPath();
      ctx.moveTo(px, ty - ph * 0.28);
      ctx.lineTo(px - tw * 0.5, ty);
      ctx.lineTo(px + tw * 0.5, ty);
      ctx.closePath();
      ctx.fill();
    }
  };
  const backTrees = [0.05, 0.14, 0.22, 0.31, 0.65, 0.74, 0.83, 0.92, 0.98];
  for (let i = 0; i < backTrees.length; i++) {
    drawPine(
      w * backTrees[i],
      h * 0.54,
      w * (0.14 + (i % 3) * 0.03),
      h * (0.16 + (i % 2) * 0.05),
      '#4f6b2e'
    );
  }

  // Mid leafy trees
  ctx.fillStyle = '#38571a';
  for (let i = 0; i < 14; i++) {
    const tx = w * (i / 13);
    const ty = h * (0.51 + ((i * 7) % 3) * 0.012);
    ctx.beginPath();
    ctx.arc(tx, ty, w * (0.065 + (i % 3) * 0.018), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#60852a';
  for (let i = 0; i < 10; i++) {
    const tx = w * (0.04 + i * 0.105);
    ctx.beginPath();
    ctx.arc(tx, h * 0.53, w * 0.045, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Green Grass Top Edge of Cliff
  const grassY = h * 0.56;
  const grassGrad = ctx.createLinearGradient(0, grassY, 0, grassY + h * 0.04);
  grassGrad.addColorStop(0, '#7cb342');
  grassGrad.addColorStop(1, '#558b2f');
  ctx.fillStyle = grassGrad;
  ctx.fillRect(0, grassY, w, h * 0.032);

  // 4. Tall Striated Vertical Cliff Wall
  const cliffTop = grassY + h * 0.028;
  const cliffGrad = ctx.createLinearGradient(0, cliffTop, 0, h);
  cliffGrad.addColorStop(0, '#9c6631');
  cliffGrad.addColorStop(0.28, '#c68b4c');
  cliffGrad.addColorStop(0.62, '#7d6c5d');
  cliffGrad.addColorStop(0.88, '#4a554c');
  cliffGrad.addColorStop(1, '#263829');
  ctx.fillStyle = cliffGrad;
  ctx.fillRect(0, cliffTop, w, h - cliffTop);

  // Vertical rock crevices & highlights
  for (let i = 0; i < 28; i++) {
    const cx = (w * i) / 27;
    const cw = w * (0.02 + (i % 4) * 0.008);
    const ch = h * (0.18 + ((i * 19) % 15) * 0.015);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(65, 35, 14, 0.34)' : 'rgba(245, 200, 140, 0.22)';
    ctx.beginPath();
    ctx.moveTo(cx, cliffTop);
    ctx.lineTo(cx + cw, cliffTop);
    ctx.lineTo(cx + cw * 0.5, cliffTop + ch);
    ctx.closePath();
    ctx.fill();
  }

  // Misty abyss fade at bottom
  const mistGrad = ctx.createLinearGradient(0, h * 0.72, 0, h);
  mistGrad.addColorStop(0, 'rgba(90, 105, 98, 0)');
  mistGrad.addColorStop(0.5, 'rgba(85, 100, 94, 0.55)');
  mistGrad.addColorStop(1, 'rgba(35, 50, 42, 0.92)');
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, h * 0.72, w, h * 0.28);

  // Foreground silhouettes bushes at bottom corners
  ctx.fillStyle = '#2d4f2e';
  for (let i = 0; i < 9; i++) {
    const bx = i < 4 ? w * (i * 0.08) : w * (0.68 + (i - 4) * 0.08);
    ctx.beginPath();
    ctx.arc(bx, h * 0.99, w * (0.08 + (i % 2) * 0.03), 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawJungleVillage(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.55);
  sky.addColorStop(0, '#5499c7');
  sky.addColorStop(1, '#d6eaf8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h * 0.55);

  // Distant mountain silhouettes
  ctx.fillStyle = '#5d8a78';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.5);
  ctx.lineTo(w * 0.25, h * 0.3);
  ctx.lineTo(w * 0.55, h * 0.44);
  ctx.lineTo(w * 0.85, h * 0.26);
  ctx.lineTo(w, h * 0.42);
  ctx.lineTo(w, h * 0.56);
  ctx.lineTo(0, h * 0.56);
  ctx.closePath();
  ctx.fill();

  // Dense jungle canopy
  ctx.fillStyle = '#1e5631';
  for (let i = 0; i < 12; i++) {
    ctx.beginPath();
    ctx.arc(w * (i / 11), h * (0.49 + Math.sin(i * 2 + t * 0.2) * 0.015), w * 0.11, 0, Math.PI * 2);
    ctx.fill();
  }

  // Earthy ground & dirt path
  const ground = ctx.createLinearGradient(0, h * 0.53, 0, h);
  ground.addColorStop(0, '#7d9e4f');
  ground.addColorStop(0.35, '#9ab55c');
  ground.addColorStop(1, '#68823c');
  ctx.fillStyle = ground;
  ctx.fillRect(0, h * 0.53, w, h * 0.47);

  ctx.fillStyle = '#c49a6c';
  ctx.beginPath();
  ctx.moveTo(w * 0.38, h * 0.55);
  ctx.quadraticCurveTo(w * 0.55, h * 0.72, w * 0.15, h);
  ctx.lineTo(w * 0.85, h);
  ctx.quadraticCurveTo(w * 0.65, h * 0.72, w * 0.54, h * 0.55);
  ctx.closePath();
  ctx.fill();
}

function drawNightRoad(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.6);
  sky.addColorStop(0, '#0a0e1a');
  sky.addColorStop(0.6, '#17223b');
  sky.addColorStop(1, '#263859');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h * 0.62);

  // Stars
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  for (let i = 0; i < 40; i++) {
    const sx = ((i * 97) % 100) * 0.01 * w;
    const sy = ((i * 53) % 45) * 0.01 * h;
    const alpha = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i));
    ctx.globalAlpha = alpha;
    ctx.fillRect(sx, sy, 2.5, 2.5);
  }
  ctx.globalAlpha = 1;

  // Moon
  ctx.fillStyle = '#fef9e7';
  ctx.beginPath();
  ctx.arc(w * 0.78, h * 0.16, w * 0.075, 0, Math.PI * 2);
  ctx.fill();

  // Dark silhouette forest
  ctx.fillStyle = '#0d1522';
  for (let i = 0; i < 14; i++) {
    ctx.beginPath();
    ctx.arc(w * (i / 13), h * 0.56, w * 0.09, 0, Math.PI * 2);
    ctx.fill();
  }

  // Ground & Asphalt Road
  ctx.fillStyle = '#1b262c';
  ctx.fillRect(0, h * 0.58, w, h * 0.42);
  ctx.fillStyle = '#2d3436';
  ctx.fillRect(0, h * 0.66, w, h * 0.18);

  // Road dashes
  ctx.fillStyle = '#f1c40f';
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(w * (0.04 + i * 0.17), h * 0.745, w * 0.09, h * 0.008);
  }
}

function drawVillageSquare(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  // Warm golden afternoon sky
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.55);
  sky.addColorStop(0, '#f59e0b');
  sky.addColorStop(0.45, '#fde68a');
  sky.addColorStop(1, '#fef3c7');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h * 0.58);

  // Soft hills
  ctx.fillStyle = '#65a30d';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.46);
  ctx.quadraticCurveTo(w * 0.3, h * 0.34, w * 0.65, h * 0.44);
  ctx.quadraticCurveTo(w * 0.85, h * 0.38, w, h * 0.44);
  ctx.lineTo(w, h * 0.58);
  ctx.lineTo(0, h * 0.58);
  ctx.closePath();
  ctx.fill();

  // Row of 3 village huts along horizon
  const huts = [
    [0.06, 0.44, 0.24, 0.14],
    [0.38, 0.43, 0.26, 0.15],
    [0.72, 0.45, 0.24, 0.13],
  ];
  for (const [hx, hy, hw, hh] of huts) {
    // Smoke rising from chimney
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    for (let s = 0; s < 3; s++) {
      const sy = h * hy - ((t * 18 + s * 22) % 60);
      ctx.beginPath();
      ctx.arc(w * (hx + hw * 0.72) + Math.sin(t + s) * 8, sy, 10 + s * 4, 0, Math.PI * 2);
      ctx.fill();
    }
    // Hut walls
    ctx.fillStyle = '#b48252';
    ctx.fillRect(w * hx, h * (hy + 0.04), w * hw, h * (hh - 0.04));
    // Pitched thatch/tile roof
    ctx.fillStyle = '#7c2d12';
    ctx.beginPath();
    ctx.moveTo(w * (hx - 0.03), h * (hy + 0.05));
    ctx.lineTo(w * (hx + hw / 2), h * (hy - 0.03));
    ctx.lineTo(w * (hx + hw + 0.03), h * (hy + 0.05));
    ctx.closePath();
    ctx.fill();
    // Door
    ctx.fillStyle = '#3b1f0e';
    ctx.fillRect(w * (hx + hw * 0.38), h * (hy + 0.07), w * hw * 0.24, h * (hh - 0.07));
  }

  // Wooden fence across yard
  ctx.fillStyle = '#78350f';
  ctx.fillRect(0, h * 0.59, w, h * 0.008);
  for (let i = 0; i < 16; i++) {
    ctx.fillRect(w * (i / 15), h * 0.56, w * 0.012, h * 0.055);
  }

  // Dusty village ground
  const g = ctx.createLinearGradient(0, h * 0.58, 0, h);
  g.addColorStop(0, '#d9b97b');
  g.addColorStop(0.6, '#c29b59');
  g.addColorStop(1, '#8c6b36');
  ctx.fillStyle = g;
  ctx.fillRect(0, h * 0.58, w, h * 0.42);
}

function drawDeepForest(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  // Moody emerald canopy sky
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#0f2e24');
  bg.addColorStop(0.5, '#1d4d38');
  bg.addColorStop(0.7, '#2d5a35');
  bg.addColorStop(1, '#142615');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Diagonal volumetric sunbeams filtering through trees
  ctx.save();
  ctx.fillStyle = 'rgba(215, 255, 200, 0.09)';
  const sway = Math.sin(t * 0.6) * 14;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(w * (0.1 + i * 0.24) + sway, 0);
    ctx.lineTo(w * (0.2 + i * 0.24) + sway, 0);
    ctx.lineTo(w * (0.42 + i * 0.22) + sway, h * 0.85);
    ctx.lineTo(w * (0.24 + i * 0.22) + sway, h * 0.85);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Distant tall tree trunks
  ctx.fillStyle = '#10281d';
  const trunks = [0.04, 0.17, 0.31, 0.54, 0.69, 0.82, 0.94];
  trunks.forEach((tx, idx) => {
    const tw = w * (0.045 + (idx % 3) * 0.018);
    ctx.fillRect(w * tx, 0, tw, h * 0.78);
  });

  // Forest floor moss & ferns
  const floor = ctx.createLinearGradient(0, h * 0.66, 0, h);
  floor.addColorStop(0, '#365e32');
  floor.addColorStop(0.5, '#254222');
  floor.addColorStop(1, '#102110');
  ctx.fillStyle = floor;
  ctx.fillRect(0, h * 0.66, w, h * 0.34);

  // Foreground dark framing branches top corners
  ctx.fillStyle = '#091811';
  for (let i = 0; i < 9; i++) {
    ctx.beginPath();
    ctx.arc(w * (i / 8), h * 0.04, w * 0.14, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawOceanBoat(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  // Vast dramatic ocean sky
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.48);
  sky.addColorStop(0, '#0284c7');
  sky.addColorStop(0.65, '#7dd3fc');
  sky.addColorStop(1, '#e0f2fe');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h * 0.5);

  // Sun reflection on horizon
  ctx.fillStyle = 'rgba(255, 251, 235, 0.85)';
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.44, w * 0.11, 0, Math.PI * 2);
  ctx.fill();

  // Deep ocean water
  const sea = ctx.createLinearGradient(0, h * 0.47, 0, h);
  sea.addColorStop(0, '#0369a1');
  sea.addColorStop(0.45, '#075985');
  sea.addColorStop(1, '#082f49');
  ctx.fillStyle = sea;
  ctx.fillRect(0, h * 0.47, w, h * 0.53);

  // Rolling animated wave crests
  for (let row = 0; row < 7; row++) {
    const wy = h * (0.52 + row * 0.072);
    ctx.fillStyle = row % 2 === 0 ? 'rgba(56, 189, 248, 0.22)' : 'rgba(12, 74, 110, 0.45)';
    ctx.beginPath();
    ctx.moveTo(0, wy + 40);
    for (let x = 0; x <= w; x += 24) {
      const y = wy + Math.sin(x * 0.025 + t * (2.2 + row * 0.3) + row) * (6 + row * 1.4);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, wy + 50);
    ctx.closePath();
    ctx.fill();
  }
}

function drawMountainBridge(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  // Misty canyon sky
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.55);
  sky.addColorStop(0, '#475569');
  sky.addColorStop(0.55, '#94a3b8');
  sky.addColorStop(1, '#cbd5e1');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h * 0.65);

  // Towering mountain peaks
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.65);
  ctx.lineTo(w * 0.22, h * 0.22);
  ctx.lineTo(w * 0.48, h * 0.52);
  ctx.lineTo(w * 0.78, h * 0.18);
  ctx.lineTo(w, h * 0.55);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Deep foggy gorge below bridge
  const gorge = ctx.createLinearGradient(0, h * 0.66, 0, h);
  gorge.addColorStop(0, '#1e293b');
  gorge.addColorStop(0.6, '#334155');
  gorge.addColorStop(1, '#64748b');
  ctx.fillStyle = gorge;
  ctx.fillRect(0, h * 0.66, w, h * 0.34);

  // Suspension wooden bridge spanning screen at Y=0.66
  const sway = Math.sin(t * 2) * 3;
  // Ropes
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = Math.max(4, w * 0.007);
  ctx.beginPath();
  ctx.moveTo(0, h * 0.56);
  ctx.quadraticCurveTo(w * 0.5, h * 0.64 + sway, w, h * 0.56);
  ctx.stroke();

  // Vertical rope posts
  ctx.lineWidth = 2.5;
  for (let i = 1; i < 12; i++) {
    const px = (w * i) / 12;
    ctx.beginPath();
    ctx.moveTo(px, h * 0.59 + Math.sin((i / 12) * Math.PI) * h * 0.03 + sway);
    ctx.lineTo(px, h * 0.69 + sway);
    ctx.stroke();
  }

  // Bridge wooden deck planks
  ctx.fillStyle = '#92400e';
  ctx.fillRect(0, h * 0.68 + sway, w, h * 0.025);
  ctx.fillStyle = '#451a03';
  for (let i = 0; i < 20; i++) {
    ctx.fillRect(w * (i / 20), h * 0.68 + sway, 3, h * 0.025);
  }
}

function drawCityAlley(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  // Deep urban night sky
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.65);
  sky.addColorStop(0, '#090b14');
  sky.addColorStop(1, '#1e293b');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h * 0.68);

  // City skyline silhouette buildings
  const buildings = [
    [0.0, 0.22, 0.24, 0.46],
    [0.21, 0.30, 0.20, 0.38],
    [0.39, 0.16, 0.24, 0.52],
    [0.61, 0.28, 0.18, 0.40],
    [0.77, 0.20, 0.24, 0.48],
  ];
  buildings.forEach(([bx, by, bw, bh], bIdx) => {
    ctx.fillStyle = bIdx % 2 === 0 ? '#111827' : '#1f2937';
    ctx.fillRect(w * bx, h * by, w * bw, h * bh);
    // Lit windows
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 3; c++) {
        if ((bIdx + r * 3 + c) % 3 === 0) {
          ctx.fillStyle = 'rgba(253, 224, 71, 0.65)';
          ctx.fillRect(
            w * (bx + 0.03 + c * 0.06),
            h * (by + 0.04 + r * 0.06),
            w * 0.03,
            h * 0.025
          );
        }
      }
    }
  });

  // Glowing Streetlamp on left
  ctx.fillStyle = '#334155';
  ctx.fillRect(w * 0.12, h * 0.44, w * 0.016, h * 0.28);
  ctx.fillRect(w * 0.12, h * 0.44, w * 0.12, h * 0.01);
  const lampFlicker = 0.26 + Math.sin(t * 23) * 0.03;
  const cone = ctx.createRadialGradient(w * 0.23, h * 0.46, 8, w * 0.23, h * 0.66, w * 0.35);
  cone.addColorStop(0, `rgba(254, 240, 138, ${lampFlicker + 0.25})`);
  cone.addColorStop(1, 'rgba(254, 240, 138, 0)');
  ctx.fillStyle = cone;
  ctx.beginPath();
  ctx.moveTo(w * 0.22, h * 0.45);
  ctx.lineTo(w * 0.02, h * 0.85);
  ctx.lineTo(w * 0.46, h * 0.85);
  ctx.closePath();
  ctx.fill();

  // Sidewalk & wet asphalt street
  ctx.fillStyle = '#334155';
  ctx.fillRect(0, h * 0.67, w, h * 0.06);
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, h * 0.73, w, h * 0.27);
}

function drawIndoorHouse(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  // Dim cabin interior wooden wall
  const wall = ctx.createLinearGradient(0, 0, 0, h * 0.72);
  wall.addColorStop(0, '#3b2416');
  wall.addColorStop(0.5, '#5c3a24');
  wall.addColorStop(1, '#362013');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, w, h * 0.74);

  // Vertical wood plank lines
  ctx.strokeStyle = 'rgba(0,0,0,0.28)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 10; i++) {
    ctx.beginPath();
    ctx.moveTo((w * i) / 10, 0);
    ctx.lineTo((w * i) / 10, h * 0.74);
    ctx.stroke();
  }

  // Night Window in center-left looking outside (great for suspense!)
  const wx = w * 0.16;
  const wy = h * 0.24;
  const ww = w * 0.42;
  const wh = h * 0.24;
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(wx, wy, ww, wh);
  // Moon & dark tree visible through window
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(wx + ww * 0.76, wy + wh * 0.26, ww * 0.09, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#020617';
  ctx.beginPath();
  ctx.arc(wx + ww * 0.25, wy + wh * 0.85, ww * 0.22, 0, Math.PI * 2);
  ctx.fill();
  // Window frame panes
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 10;
  ctx.strokeRect(wx, wy, ww, wh);
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(wx + ww / 2, wy);
  ctx.lineTo(wx + ww / 2, wy + wh);
  ctx.moveTo(wx, wy + wh / 2);
  ctx.lineTo(wx + ww, wy + wh / 2);
  ctx.stroke();

  // Wooden door on right
  ctx.fillStyle = '#451a03';
  ctx.fillRect(w * 0.72, h * 0.36, w * 0.22, h * 0.38);
  ctx.strokeStyle = '#290f02';
  ctx.lineWidth = 5;
  ctx.strokeRect(w * 0.72, h * 0.36, w * 0.22, h * 0.38);
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(w * 0.76, h * 0.56, 6, 0, Math.PI * 2);
  ctx.fill();

  // Swinging overhead warm bulb lamp
  const swing = Math.sin(t * 2.2) * 14;
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(w * 0.5, 0);
  ctx.lineTo(w * 0.5 + swing, h * 0.14);
  ctx.stroke();
  const bulb = ctx.createRadialGradient(w * 0.5 + swing, h * 0.15, 4, w * 0.5 + swing, h * 0.35, w * 0.65);
  bulb.addColorStop(0, 'rgba(254, 240, 138, 0.72)');
  bulb.addColorStop(0.45, 'rgba(251, 191, 36, 0.16)');
  bulb.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = bulb;
  ctx.fillRect(0, 0, w, h);

  // Wooden floor
  ctx.fillStyle = '#78350f';
  ctx.fillRect(0, h * 0.74, w, h * 0.26);
  ctx.fillStyle = '#451a03';
  ctx.fillRect(0, h * 0.74, w, h * 0.012);
}

