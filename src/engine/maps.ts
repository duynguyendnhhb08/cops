import { MapPreset, MapSceneConfig } from '../types';

// Simplified crisp normalized silhouettes (x, y in 0..1 within map bounding box)
type Polygon = [number, number][];

const MAP_SHAPES: Record<Exclude<MapPreset, 'custom'>, Polygon[]> = {
  indonesia: [
    // Sumatra
    [
      [0.01, 0.25], [0.07, 0.30], [0.14, 0.44], [0.22, 0.56],
      [0.24, 0.67], [0.20, 0.70], [0.11, 0.56], [0.05, 0.42], [0.00, 0.30],
    ],
    // Java
    [
      [0.24, 0.72], [0.35, 0.73], [0.47, 0.77], [0.48, 0.82],
      [0.37, 0.81], [0.25, 0.77],
    ],
    // Bali + Nusa Tenggara chain
    [[0.49, 0.79], [0.53, 0.80], [0.52, 0.83], [0.49, 0.82]],
    [[0.55, 0.80], [0.64, 0.82], [0.63, 0.86], [0.54, 0.84]],
    [[0.66, 0.83], [0.73, 0.81], [0.72, 0.87], [0.65, 0.87]],
    // Kalimantan (Borneo)
    [
      [0.32, 0.46], [0.38, 0.35], [0.45, 0.27], [0.51, 0.32],
      [0.50, 0.44], [0.47, 0.58], [0.41, 0.62], [0.33, 0.58], [0.30, 0.51],
    ],
    // Sulawesi (K-shape)
    [
      [0.54, 0.42], [0.64, 0.39], [0.66, 0.43], [0.58, 0.46],
      [0.62, 0.52], [0.64, 0.62], [0.59, 0.65], [0.56, 0.56],
      [0.54, 0.66], [0.51, 0.63], [0.52, 0.51],
    ],
    // Maluku / Halmahera
    [[0.71, 0.40], [0.76, 0.43], [0.73, 0.52], [0.69, 0.48]],
    [[0.71, 0.59], [0.79, 0.59], [0.78, 0.64], [0.70, 0.63]],
    // Papua
    [
      [0.79, 0.48], [0.87, 0.48], [0.92, 0.54], [0.99, 0.58],
      [0.99, 0.79], [0.93, 0.76], [0.88, 0.68], [0.81, 0.63],
      [0.83, 0.55], [0.77, 0.53],
    ],
  ],
  vietnam: [
    // S-shaped Vietnam
    [
      [0.35, 0.05], [0.52, 0.08], [0.58, 0.17], [0.49, 0.26],
      [0.45, 0.35], [0.55, 0.46], [0.64, 0.57], [0.66, 0.72],
      [0.56, 0.82], [0.44, 0.94], [0.37, 0.90], [0.44, 0.78],
      [0.52, 0.68], [0.53, 0.55], [0.44, 0.44], [0.35, 0.33],
      [0.39, 0.22], [0.28, 0.14],
    ],
    // Phu Quoc & islands
    [[0.33, 0.85], [0.36, 0.85], [0.35, 0.89], [0.32, 0.88]],
    [[0.74, 0.48], [0.77, 0.48], [0.77, 0.51], [0.74, 0.51]],
    [[0.78, 0.72], [0.81, 0.72], [0.81, 0.75], [0.78, 0.75]],
  ],
  india: [
    [
      [0.38, 0.05], [0.48, 0.08], [0.54, 0.19], [0.68, 0.29],
      [0.82, 0.28], [0.86, 0.36], [0.74, 0.44], [0.66, 0.52],
      [0.56, 0.68], [0.48, 0.94], [0.42, 0.86], [0.34, 0.62],
      [0.24, 0.46], [0.16, 0.39], [0.28, 0.26], [0.34, 0.15],
    ],
  ],
  usa: [
    [
      [0.06, 0.22], [0.24, 0.20], [0.52, 0.20], [0.72, 0.26],
      [0.86, 0.18], [0.95, 0.24], [0.88, 0.42], [0.81, 0.62],
      [0.85, 0.78], [0.79, 0.80], [0.73, 0.66], [0.58, 0.68],
      [0.49, 0.82], [0.38, 0.68], [0.22, 0.64], [0.10, 0.52], [0.05, 0.34],
    ],
  ],
  brazil: [
    [
      [0.34, 0.08], [0.54, 0.12], [0.78, 0.26], [0.88, 0.38],
      [0.82, 0.56], [0.68, 0.72], [0.54, 0.92], [0.42, 0.82],
      [0.40, 0.62], [0.22, 0.52], [0.14, 0.36], [0.24, 0.18],
    ],
  ],
  thailand: [
    [
      [0.36, 0.06], [0.56, 0.12], [0.68, 0.24], [0.66, 0.40],
      [0.54, 0.48], [0.46, 0.62], [0.50, 0.80], [0.56, 0.92],
      [0.46, 0.94], [0.40, 0.78], [0.38, 0.56], [0.34, 0.42],
      [0.28, 0.28], [0.30, 0.14],
    ],
  ],
  russia: [
    [
      [0.04, 0.42], [0.14, 0.26], [0.30, 0.20], [0.50, 0.14],
      [0.72, 0.18], [0.92, 0.24], [0.96, 0.38], [0.84, 0.54],
      [0.78, 0.74], [0.66, 0.68], [0.50, 0.74], [0.34, 0.70],
      [0.18, 0.76], [0.06, 0.64],
    ],
  ],
  china: [
    [
      [0.10, 0.34], [0.24, 0.24], [0.46, 0.26], [0.68, 0.14],
      [0.86, 0.16], [0.92, 0.32], [0.82, 0.44], [0.88, 0.62],
      [0.76, 0.82], [0.56, 0.86], [0.42, 0.76], [0.24, 0.74],
      [0.10, 0.56],
    ],
  ],
  africa: [
    [
      [0.26, 0.10], [0.48, 0.08], [0.66, 0.16], [0.76, 0.30],
      [0.86, 0.44], [0.74, 0.58], [0.66, 0.78], [0.54, 0.92],
      [0.44, 0.86], [0.38, 0.64], [0.32, 0.48], [0.16, 0.44],
      [0.14, 0.28],
    ],
  ],
};

export function drawMapScene(
  ctx: CanvasRenderingContext2D,
  cfg: MapSceneConfig,
  w: number,
  h: number,
  localTime: number,
  duration: number,
  customMapImg?: HTMLImageElement
) {
  ctx.save();
  // Pitch black documentary backdrop
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, w, h);

  // 1. Draw Vector Map (center area)
  const mapBoxX = w * 0.03;
  const mapBoxY = h * 0.31;
  const mapBoxW = w * 0.94;
  const mapBoxH = h * 0.34;

  // Subtle scale-in entrance
  const enterT = Math.min(1, localTime / 0.45);
  const scale = 0.92 + 0.08 * (1 - Math.pow(1 - enterT, 3));
  ctx.save();
  ctx.translate(w / 2, mapBoxY + mapBoxH / 2);
  ctx.scale(scale, scale);
  ctx.translate(-w / 2, -(mapBoxY + mapBoxH / 2));

  if (cfg.mapPreset === 'custom' && customMapImg && customMapImg.complete && customMapImg.naturalWidth > 0) {
    const aspect = customMapImg.naturalWidth / customMapImg.naturalHeight;
    let dw = mapBoxW;
    let dh = dw / aspect;
    if (dh > mapBoxH * 1.2) {
      dh = mapBoxH * 1.2;
      dw = dh * aspect;
    }
    ctx.drawImage(customMapImg, w / 2 - dw / 2, mapBoxY + mapBoxH / 2 - dh / 2, dw, dh);
  } else {
    const polys = MAP_SHAPES[cfg.mapPreset === 'custom' ? 'indonesia' : cfg.mapPreset];
    ctx.fillStyle = cfg.mapColor || '#1565f5';
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = Math.max(1.2, w * 0.002);
    for (const poly of polys) {
      ctx.beginPath();
      poly.forEach(([nx, ny], idx) => {
        const px = mapBoxX + nx * mapBoxW;
        const py = mapBoxY + ny * mapBoxH;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }
  ctx.restore();

  // 2. Typewriter Country Name with Gray Block Cursor (matches 22.mp4 00:05-00:07!)
  const fullText = (cfg.countryName || 'INDONESIA').toUpperCase();
  const typeDuration = Math.min(duration * 0.55, 1.15);
  const charsVisible = Math.min(
    fullText.length,
    Math.max(1, Math.floor((localTime / Math.max(0.1, typeDuration)) * fullText.length) + 1)
  );
  const typedText = fullText.slice(0, charsVisible);
  const isTyping = charsVisible < fullText.length;

  const fontSize = Math.round(w * 0.088);
  ctx.font = `900 ${fontSize}px "Anton", "Impact", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const textY = h * 0.235;

  ctx.fillStyle = '#ffffff';
  ctx.fillText(typedText, w / 2, textY);

  // Gray block cursor right after typed text while typing
  if (isTyping) {
    const measured = ctx.measureText(typedText).width;
    ctx.fillStyle = '#9e9e9e';
    ctx.fillRect(w / 2 + measured / 2 + w * 0.01, textY - fontSize * 0.52, fontSize * 0.36, fontSize * 0.95);
  }

  // 3. Bouncy Red GPS Pin Drop (drops right as typing finishes)
  const pinStart = typeDuration * 0.72;
  if (localTime >= pinStart) {
    const pt = Math.min(1, (localTime - pinStart) / 0.42);
    // Elastic drop from above
    const bounce =
      pt < 0.7
        ? Math.pow(pt / 0.7, 2)
        : 1 - Math.sin(((pt - 0.7) / 0.3) * Math.PI) * 0.14;
    const pinX = cfg.pinX * w;
    const pinY = cfg.pinY * h - (1 - bounce) * h * 0.14;
    const pinR = w * 0.044;

    // Pulse ring on landing
    if (pt > 0.65) {
      const ringProgress = ((localTime - pinStart - 0.25) % 0.9) / 0.9;
      if (ringProgress > 0) {
        ctx.strokeStyle = `rgba(255, 70, 50, ${Math.max(0, 0.75 * (1 - ringProgress))})`;
        ctx.lineWidth = Math.max(2, w * 0.005);
        ctx.beginPath();
        ctx.ellipse(
          cfg.pinX * w,
          cfg.pinY * h,
          pinR * (0.5 + ringProgress * 1.4),
          pinR * 0.45 * (0.5 + ringProgress * 1.4),
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }
    }

    // Teardrop Map Pin
    ctx.save();
    ctx.translate(pinX, pinY);
    ctx.fillStyle = cfg.pinColor || '#f44336';
    ctx.shadowColor = 'rgba(0,0,0,0.6)';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-pinR * 1.15, -pinR * 0.9, -pinR * 1.15, -pinR * 2.25, 0, -pinR * 2.25);
    ctx.bezierCurveTo(pinR * 1.15, -pinR * 2.25, pinR * 1.15, -pinR * 0.9, 0, 0);
    ctx.closePath();
    ctx.fill();

    // Inner dark hole
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#0d0d0d';
    ctx.beginPath();
    ctx.arc(0, -pinR * 1.38, pinR * 0.38, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}
