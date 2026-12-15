import { EasingType, ProjectData, Scene, StoryActor } from '../types';
import { drawActor } from './actors';
import { drawBackground, drawWeatherAtmosphere } from './backgrounds';
import { drawMapScene } from './maps';

export interface MediaCache {
  images: Map<string, HTMLImageElement>;
  videos: Map<string, HTMLVideoElement>;
}

export function getTotalDuration(project: ProjectData): number {
  return project.scenes.reduce((acc, s) => acc + Math.max(0.5, s.duration), 0);
}

export function findSceneAtTime(
  project: ProjectData,
  globalTime: number
): { scene: Scene; sceneIndex: number; localTime: number; sceneStart: number } | null {
  let cursor = 0;
  for (let i = 0; i < project.scenes.length; i++) {
    const s = project.scenes[i];
    const dur = Math.max(0.5, s.duration);
    if (globalTime < cursor + dur || i === project.scenes.length - 1) {
      return {
        scene: s,
        sceneIndex: i,
        localTime: Math.max(0, Math.min(dur, globalTime - cursor)),
        sceneStart: cursor,
      };
    }
    cursor += dur;
  }
  return null;
}

export function applyEasing(t: number, easing: EasingType): number {
  const c = Math.max(0, Math.min(1, t));
  switch (easing) {
    case 'easeIn':
      return c * c;
    case 'easeOut':
      return 1 - (1 - c) * (1 - c);
    case 'easeInOut':
      return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
    default:
      return c;
  }
}

export function getActorTransformAt(actor: StoryActor, localTime: number) {
  const dur = Math.max(0.001, actor.endTime - actor.startTime);
  const rawProgress = Math.max(0, Math.min(1, (localTime - actor.startTime) / dur));
  const e = applyEasing(rawProgress, actor.easing);
  return {
    x: actor.startX + (actor.endX - actor.startX) * e,
    y: actor.startY + (actor.endY - actor.startY) * e,
    scale: actor.startScale + (actor.endScale - actor.startScale) * e,
    rotation: actor.startRotation + (actor.endRotation - actor.startRotation) * e,
    progress: rawProgress,
  };
}

export function renderFrame(
  ctx: CanvasRenderingContext2D,
  project: ProjectData,
  globalTime: number,
  mediaCache: MediaCache,
  options?: {
    selectedActorId?: string | null;
    showGuides?: boolean;
  }
) {
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;
  ctx.clearRect(0, 0, w, h);

  const info = findSceneAtTime(project, globalTime);
  if (!info) {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, w, h);
    return;
  }

  const { scene, localTime } = info;

  switch (scene.kind) {
    case 'hook':
      renderHookScene(ctx, scene, w, h, localTime, mediaCache);
      break;
    case 'title':
      renderTitleScene(ctx, scene, w, h, localTime, mediaCache);
      break;
    case 'map':
      if (scene.map) {
        const customImg = scene.map.customMapUrl
          ? mediaCache.images.get(scene.map.customMapUrl)
          : undefined;
        drawMapScene(ctx, scene.map, w, h, localTime, scene.duration, customImg);
      }
      break;
    case 'story':
      renderStoryScene(ctx, scene, w, h, localTime, mediaCache, options);
      break;
  }

  // Drifting subtle channel watermark (just like MR.F in 22.mp4!)
  if (project.watermark.enabled && project.watermark.text.trim()) {
    renderWatermark(ctx, project, w, h, globalTime);
  }
}

function renderHookScene(
  ctx: CanvasRenderingContext2D,
  scene: Scene,
  w: number,
  h: number,
  localTime: number,
  mediaCache: MediaCache
) {
  const cfg = scene.hook ?? {
    mediaType: 'demo_clip',
    zoomStart: 1.0,
    zoomEnd: 1.12,
    letterboxHeight: 0.45,
  };

  ctx.save();
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, w, h);

  const boxH = h * Math.max(0.28, Math.min(1, cfg.letterboxHeight));
  const boxY = (h - boxH) / 2;

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, boxY, w, boxH);
  ctx.clip();

  const p = Math.min(1, localTime / Math.max(0.1, scene.duration));
  const zoom = cfg.zoomStart + (cfg.zoomEnd - cfg.zoomStart) * p;

  if (cfg.mediaType === 'video' && cfg.mediaUrl) {
    const vid = mediaCache.videos.get(cfg.mediaUrl);
    if (vid && vid.readyState >= 2) {
      const vw = vid.videoWidth || w;
      const vh = vid.videoHeight || boxH;
      const scale = Math.max(w / vw, boxH / vh) * zoom;
      const dw = vw * scale;
      const dh = vh * scale;
      ctx.drawImage(vid, (w - dw) / 2, boxY + (boxH - dh) / 2, dw, dh);
    } else {
      drawDemoFootage(ctx, w, boxY, boxH, localTime, cfg.heroSubject || 'elephant');
    }
  } else if (cfg.mediaType === 'image' && cfg.mediaUrl) {
    const img = mediaCache.images.get(cfg.mediaUrl);
    if (img && img.complete && img.naturalWidth > 0) {
      const scale = Math.max(w / img.naturalWidth, boxH / img.naturalHeight) * zoom;
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.drawImage(img, (w - dw) / 2, boxY + (boxH - dh) / 2, dw, dh);
    } else {
      drawDemoFootage(ctx, w, boxY, boxH, localTime, cfg.heroSubject || 'elephant');
    }
  } else {
    drawDemoFootage(ctx, w, boxY, boxH, localTime, cfg.heroSubject || 'elephant');
  }

  ctx.restore();

  if (cfg.caption) {
    ctx.font = `700 ${Math.round(w * 0.044)}px "Inter", sans-serif`;
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.textAlign = 'center';
    ctx.fillText(cfg.caption, w / 2, boxY - h * 0.035);
  }
  ctx.restore();
}

// Built-in handheld "real viral footage" demo hook (adapts to heroSubject!)
function drawDemoFootage(
  ctx: CanvasRenderingContext2D,
  w: number,
  boxY: number,
  boxH: number,
  t: number,
  subject: string = 'elephant'
) {
  ctx.save();
  const shakeX = Math.sin(t * 17) * 4 + Math.cos(t * 29) * 2;
  const shakeY = Math.cos(t * 13) * 3.5;
  ctx.translate(shakeX, boxY + shakeY);

  const isWater = subject === 'crocodile' || subject === 'shark';
  const bg = ctx.createLinearGradient(0, 0, 0, boxH);
  bg.addColorStop(0, isWater ? '#90a4ae' : '#cfd8dc');
  bg.addColorStop(0.35, isWater ? '#456b5d' : '#8c9c70');
  bg.addColorStop(0.62, isWater ? '#355c6e' : '#a38969');
  bg.addColorStop(1, isWater ? '#1f3640' : '#5d4736');
  ctx.fillStyle = bg;
  ctx.fillRect(-20, -20, w + 40, boxH + 40);

  ctx.fillStyle = '#4e6338';
  for (let i = 0; i < 12; i++) {
    ctx.beginPath();
    ctx.arc((w * i) / 10 - (t * 24) % 80, boxH * 0.18, w * 0.14, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = isWater ? '#2c5364' : '#6c8748';
  ctx.fillRect(-20, boxH * 0.36, w + 40, boxH * 0.16);
  ctx.fillStyle = isWater ? '#203a43' : '#8b6f56';
  ctx.fillRect(-20, boxH * 0.5, w + 40, boxH * 0.52);

  // Moving subject in distant handheld frame
  const ex = w * (0.85 - t * 0.17);
  const ey = boxH * 0.54;
  const actorType =
    subject === 'tiger' ||
    subject === 'bear' ||
    subject === 'crocodile' ||
    subject === 'snake' ||
    subject === 'shark' ||
    subject === 'wolf' ||
    subject === 'dog' ||
    subject === 'thief'
      ? subject
      : subject === 'human' || subject === 'mystery'
      ? 'man'
      : 'elephant';
  ctx.save();
  ctx.globalAlpha = 0.72;
  drawActor(
    ctx,
    {
      id: 'hook-sub',
      name: 'Hook Subject',
      type: actorType,
      pose: actorType === 'elephant' ? 'elephant_walk' : 'animal_walk',
      startTime: 0,
      endTime: 10,
      startX: 0,
      startY: 0,
      endX: 0,
      endY: 0,
      startScale: 0.65,
      endScale: 0.65,
      startRotation: 0,
      endRotation: 0,
      flipX: true,
      easing: 'linear',
      opacity: 0.85,
      zIndex: 1,
    },
    w,
    boxH,
    ex,
    ey,
    0.62,
    0,
    t * 1.4,
    0.5
  );
  ctx.restore();

  // Cut at t > 1.8s: foreground bystander behind a tree watching!
  if (t > 1.8) {
    ctx.fillStyle = '#3b2b20';
    ctx.fillRect(-10, -10, w * 0.28, boxH + 20);
    ctx.fillStyle = '#181412';
    ctx.beginPath();
    ctx.arc(w * 0.44, boxH * 0.88, w * 0.11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2d4519';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.ellipse(w * (0.52 + i * 0.045), boxH * (0.06 + i * 0.08), 26, 12, 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const vig = ctx.createRadialGradient(w / 2, boxH / 2, boxH * 0.25, w / 2, boxH / 2, w * 0.78);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.42)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, boxH);

  ctx.restore();
}

function renderTitleScene(
  ctx: CanvasRenderingContext2D,
  scene: Scene,
  w: number,
  h: number,
  localTime: number,
  mediaCache: MediaCache
) {
  const cfg = scene.title ?? {
    title: 'ANGRY ELEPHANT',
    loadingText: 'Loading...',
    useDemoElephantPhoto: true,
    titleColor: '#ffffff',
    barColor: '#ffffff',
  };

  ctx.save();
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, w, h);

  // 1. Bold condensed uppercase title above photo
  const titleFont = Math.round(w * 0.092);
  ctx.font = `900 ${titleFont}px "Anton", "Impact", sans-serif`;
  ctx.fillStyle = cfg.titleColor || '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText((cfg.title || 'UNTITLED').toUpperCase(), w / 2, h * 0.215);

  // 2. Hero Rectangular Photo in middle (matches 00:04-00:05 of 22.mp4!)
  const photoY = h * 0.255;
  const photoH = h * 0.39;
  const img = cfg.imageUrl ? mediaCache.images.get(cfg.imageUrl) : undefined;

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, photoY, w, photoH);
  ctx.clip();

  const p = Math.min(1, localTime / Math.max(0.1, scene.duration));
  const subtleZoom = 1 + p * 0.05;

  if (img && img.complete && img.naturalWidth > 0) {
    const scale = Math.max(w / img.naturalWidth, photoH / img.naturalHeight) * subtleZoom;
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    ctx.drawImage(img, (w - dw) / 2, photoY + (photoH - dh) / 2, dw, dh);
  } else {
    drawDemoTitleHeroArtwork(ctx, w, photoY, photoH, subtleZoom, cfg.heroSubject || 'elephant');
  }
  ctx.restore();

  // 3. Rounded Progress Loading Bar + "Loading..." caption
  const barW = w * 0.38;
  const barH = h * 0.025;
  const barX = (w - barW) / 2;
  const barY = h * 0.665;
  const radius = barH / 2;

  ctx.strokeStyle = cfg.barColor || '#ffffff';
  ctx.lineWidth = Math.max(2.5, w * 0.004);
  ctx.beginPath();
  ctx.roundRect(barX, barY, barW, barH, radius);
  ctx.stroke();

  // Fill smoothly from 10% -> 100%
  const fillProgress = Math.min(1, Math.max(0.08, p * 1.05));
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(barX + 3, barY + 3, barW - 6, barH - 6, Math.max(2, radius - 3));
  ctx.clip();
  ctx.fillStyle = cfg.barColor || '#ffffff';
  ctx.fillRect(barX + 3, barY + 3, (barW - 6) * fillProgress, barH - 6);
  ctx.restore();

  // Animated dots on Loading...
  const dots = '.'.repeat(Math.floor(localTime * 3) % 4);
  const baseLabel = (cfg.loadingText || 'Loading').replace(/\.+$/, '');
  ctx.font = `500 ${Math.round(w * 0.032)}px "Inter", sans-serif`;
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.textAlign = 'center';
  ctx.fillText(`${baseLabel}${dots}`, w / 2, barY + barH + h * 0.025);

  ctx.restore();
}

function drawDemoTitleHeroArtwork(
  ctx: CanvasRenderingContext2D,
  w: number,
  y: number,
  h: number,
  zoom: number,
  subject: string
) {
  if (subject !== 'elephant') {
    ctx.save();
    ctx.translate(w / 2, y + h / 2);
    ctx.scale(zoom, zoom);
    ctx.translate(-w / 2, -(y + h / 2));

    const bg = ctx.createLinearGradient(0, y, 0, y + h);
    if (subject === 'crocodile' || subject === 'shark') {
      bg.addColorStop(0, subject === 'shark' ? '#0c4a6e' : '#1e3a3a');
      bg.addColorStop(0.55, subject === 'shark' ? '#075985' : '#134e4a');
      bg.addColorStop(1, '#082022');
    } else if (subject === 'tiger') {
      bg.addColorStop(0, '#7c2d12');
      bg.addColorStop(0.55, '#431407');
      bg.addColorStop(1, '#1c0a04');
    } else if (subject === 'bear' || subject === 'wolf') {
      bg.addColorStop(0, '#334155');
      bg.addColorStop(0.55, '#1e293b');
      bg.addColorStop(1, '#090d16');
    } else {
      bg.addColorStop(0, '#365314');
      bg.addColorStop(0.55, '#1a2e05');
      bg.addColorStop(1, '#0b1403');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, y, w, h);

    const halo = ctx.createRadialGradient(w * 0.5, y + h * 0.52, w * 0.05, w * 0.5, y + h * 0.52, w * 0.45);
    halo.addColorStop(0, 'rgba(255,230,170,0.34)');
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, y, w, h);

    const actorType =
      subject === 'tiger' ||
      subject === 'bear' ||
      subject === 'crocodile' ||
      subject === 'snake' ||
      subject === 'shark' ||
      subject === 'wolf' ||
      subject === 'dog' ||
      subject === 'thief'
        ? subject
        : 'man';
    drawActor(
      ctx,
      {
        id: 'title-hero',
        name: 'Hero',
        type: actorType,
        pose:
          actorType === 'man' || actorType === 'thief'
            ? 'walk'
            : actorType === 'dog'
            ? 'animal_walk'
            : 'animal_attack',
        startTime: 0,
        endTime: 10,
        startX: 0,
        startY: 0,
        endX: 0,
        endY: 0,
        startScale: 1.85,
        endScale: 1.85,
        startRotation: 0,
        endRotation: 0,
        flipX: false,
        easing: 'linear',
        opacity: 1,
        zIndex: 1,
      },
      w,
      h,
      w * 0.48,
      y + h * 0.85,
      actorType === 'crocodile' || actorType === 'snake' ? 1.75 : 1.9,
      0,
      0.8,
      0.5
    );
    ctx.restore();
    return;
  }

  ctx.save();
  ctx.translate(w / 2, y + h / 2);
  ctx.scale(zoom, zoom);
  ctx.translate(-w / 2, -(y + h / 2));

  // Sunlit jungle forest background
  const bg = ctx.createLinearGradient(0, y, 0, y + h);
  bg.addColorStop(0, '#5a7850');
  bg.addColorStop(0.55, '#3b5234');
  bg.addColorStop(1, '#1e2b19');
  ctx.fillStyle = bg;
  ctx.fillRect(0, y, w, h);

  // Tree trunks
  ctx.fillStyle = '#8b8378';
  ctx.fillRect(w * 0.04, y, w * 0.11, h);
  ctx.fillStyle = '#736c63';
  ctx.fillRect(w * 0.84, y, w * 0.09, h);

  // Detailed stylized dramatic elephant raising trunk
  ctx.save();
  ctx.translate(w * 0.48, y + h * 0.64);
  const u = (w / 720) * 1.45;
  ctx.scale(u, u);

  // Dark textured grey body
  const bodyGrad = ctx.createRadialGradient(20, -40, 20, 0, 0, 180);
  bodyGrad.addColorStop(0, '#5e5d5a');
  bodyGrad.addColorStop(0.6, '#393937');
  bodyGrad.addColorStop(1, '#1c1c1b');
  ctx.fillStyle = bodyGrad;

  // Body + Hind
  ctx.beginPath();
  ctx.ellipse(-65, -10, 118, 86, -0.1, 0, Math.PI * 2);
  ctx.fill();
  // Legs
  ctx.fillRect(-150, 30, 48, 120);
  ctx.fillRect(-85, 36, 46, 120);
  ctx.fillRect(18, 20, 46, 125);
  // Head
  ctx.beginPath();
  ctx.arc(62, -62, 58, 0, Math.PI * 2);
  ctx.fill();
  // Ear
  ctx.fillStyle = '#474542';
  ctx.beginPath();
  ctx.ellipse(8, -56, 44, 58, -0.2, 0, Math.PI * 2);
  ctx.fill();
  // Raised angry trunk
  ctx.strokeStyle = '#3f3e3c';
  ctx.lineWidth = 30;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(106, -54);
  ctx.bezierCurveTo(162, -64, 178, -142, 134, -158);
  ctx.stroke();
  // Gleaming curved white tusks
  ctx.fillStyle = '#f4efe1';
  ctx.beginPath();
  ctx.moveTo(96, -34);
  ctx.quadraticCurveTo(148, -12, 182, -48);
  ctx.quadraticCurveTo(156, 4, 86, -20);
  ctx.closePath();
  ctx.fill();
  // Intense eye
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.arc(82, -74, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(83, -75, 1.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
  ctx.restore();
}

function computeVirtualCamera(
  cfg: NonNullable<Scene['story']>,
  w: number,
  h: number,
  localTime: number,
  duration: number
) {
  const p = Math.max(0, Math.min(1, localTime / Math.max(0.1, duration)));
  const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  const preset = cfg.cameraPreset || 'wide';
  const focusX = cfg.cameraFocusX ?? 0.5;
  const focusY = cfg.cameraFocusY ?? 0.56;

  let zoom = cfg.cameraZoomStart + (cfg.cameraZoomEnd - cfg.cameraZoomStart) * ease;
  let panX = 0; // normalized offset (-0.5..0.5)
  let panY = 0;
  let tiltRad = 0;
  let shakeAmp = (cfg.cameraShake ?? 0) * 10;

  switch (preset) {
    case 'push_in':
      zoom = Math.max(zoom, 1.0 + ease * 0.36);
      panX = (0.5 - focusX) * (zoom - 1) * 0.9;
      panY = (0.5 - focusY) * (zoom - 1) * 0.9;
      break;
    case 'pull_out':
      zoom = 1.44 - ease * 0.44;
      panX = (0.5 - focusX) * (zoom - 1) * 0.9;
      panY = (0.5 - focusY) * (zoom - 1) * 0.9;
      break;
    case 'pan_right':
      zoom = Math.max(zoom, 1.28);
      panX = (0.10 - ease * 0.20) * zoom;
      panY = (0.5 - focusY) * (zoom - 1) * 0.65;
      break;
    case 'pan_left':
      zoom = Math.max(zoom, 1.28);
      panX = (-0.10 + ease * 0.20) * zoom;
      panY = (0.5 - focusY) * (zoom - 1) * 0.65;
      break;
    case 'close_up':
      zoom = 1.52 + ease * 0.14;
      panX = (0.5 - focusX) * (zoom - 1) * 0.95;
      panY = (0.5 - focusY) * (zoom - 1) * 0.95;
      break;
    case 'dutch_tilt':
      zoom = 1.18 + ease * 0.14;
      tiltRad = (-0.065 + ease * 0.03) * (focusX < 0.5 ? -1 : 1);
      panX = (0.5 - focusX) * (zoom - 1) * 0.6;
      panY = (0.5 - focusY) * (zoom - 1) * 0.6;
      break;
    case 'impact_shake':
      zoom = 1.26 + Math.sin(p * Math.PI) * 0.18;
      panX = (0.5 - focusX) * (zoom - 1) * 0.8;
      panY = (0.5 - focusY) * (zoom - 1) * 0.8;
      shakeAmp = Math.max(shakeAmp, 9.5);
      break;
    default:
      // wide
      panX = (0.5 - focusX) * Math.max(0, zoom - 1) * 0.5;
      panY = (0.5 - focusY) * Math.max(0, zoom - 1) * 0.5;
      break;
  }

  // Clamp pan so zoomed background edges never expose blank black corners
  const maxPan = Math.max(0, (zoom - 1) / (2 * zoom));
  const clampedPanX = Math.max(-maxPan, Math.min(maxPan, panX / Math.max(1, zoom))) * w;
  const clampedPanY = Math.max(-maxPan, Math.min(maxPan, panY / Math.max(1, zoom))) * h;

  const sx =
    shakeAmp > 0
      ? (Math.sin(localTime * 47) * 0.6 + Math.cos(localTime * 73) * 0.4) * shakeAmp * (w / 720)
      : 0;
  const sy =
    shakeAmp > 0
      ? (Math.cos(localTime * 53) * 0.6 + Math.sin(localTime * 67) * 0.4) * shakeAmp * (w / 720)
      : 0;

  return { zoom, offsetX: clampedPanX + sx, offsetY: clampedPanY + sy, tiltRad };
}

function renderStoryScene(
  ctx: CanvasRenderingContext2D,
  scene: Scene,
  w: number,
  h: number,
  localTime: number,
  mediaCache: MediaCache,
  options?: { selectedActorId?: string | null; showGuides?: boolean }
) {
  const cfg = scene.story;
  if (!cfg) return;

  const cam = computeVirtualCamera(cfg, w, h, localTime, scene.duration);

  ctx.save();
  ctx.translate(w / 2 + cam.offsetX, h / 2 + cam.offsetY);
  if (Math.abs(cam.tiltRad) > 0.0005) {
    ctx.rotate(cam.tiltRad);
  }
  if (Math.abs(cam.zoom - 1) > 0.001) {
    ctx.scale(cam.zoom, cam.zoom);
  }
  ctx.translate(-w / 2, -h / 2);

  // 1. Background
  const customBg = cfg.customBgUrl ? mediaCache.images.get(cfg.customBgUrl) : undefined;
  drawBackground(ctx, cfg.background, w, h, localTime, customBg);

  // 2. Depth-sorted actors (censor_mosaic runs camera-transform-aware in zIndex order!)
  const visibleActors = cfg.actors
    .filter((a) => localTime >= a.startTime && localTime <= a.endTime)
    .sort((a, b) => a.zIndex - b.zIndex);

  for (const actor of visibleActors) {
    const tr = getActorTransformAt(actor, localTime);
    const px = tr.x * w;
    const py = tr.y * h;
    const sprite = actor.customImageUrl
      ? mediaCache.images.get(actor.customImageUrl)
      : undefined;

    drawActor(
      ctx,
      actor,
      w,
      h,
      px,
      py,
      tr.scale,
      tr.rotation,
      localTime - actor.startTime,
      tr.progress,
      sprite
    );

    // Editor selection highlight (never drawn when showGuides is false/exporting)
    if (options?.showGuides && options.selectedActorId === actor.id) {
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = Math.max(2, w * 0.004);
      ctx.setLineDash([8, 6]);
      const bw = actor.type === 'censor_mosaic' ? (actor.mosaicWidth ?? 0.36) * w * tr.scale : w * 0.22 * tr.scale;
      const bh = actor.type === 'censor_mosaic' ? (actor.mosaicHeight ?? 0.16) * h * tr.scale : h * 0.14 * tr.scale;
      const bx = px - bw / 2;
      const by = actor.type === 'censor_mosaic' ? py - bh / 2 : py - bh;
      ctx.strokeRect(bx, by, bw, bh);
      ctx.setLineDash([]);
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(px, py, Math.max(5, w * 0.01), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  ctx.restore();

  // 3. Weather & Cinematic Atmosphere Overlay (screen space)
  drawWeatherAtmosphere(ctx, cfg.weather, w, h, localTime);

  // Subtle quick cut flash at very beginning of dramatic shots (first 0.12s)
  if (localTime < 0.12 && (cfg.cameraPreset === 'impact_shake' || cfg.cameraPreset === 'close_up')) {
    ctx.save();
    ctx.fillStyle = `rgba(255, 255, 255, ${(1 - localTime / 0.12) * 0.22})`;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  // Optional clean viral bottom caption/subtitle on Story scenes
  if (cfg.subtitle && cfg.subtitle.trim()) {
    ctx.save();
    const fontSize = Math.round(w * 0.04);
    ctx.font = `700 ${fontSize}px "Inter", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const maxW = w * 0.86;
    const words = cfg.subtitle.trim().split(/\s+/);
    const lines: string[] = [];
    let current = '';
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxW && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    const showLines = lines.slice(0, 3);
    const lineH = fontSize * 1.32;
    const startY = h * 0.88 - ((showLines.length - 1) * lineH) / 2;

    const boxW = Math.min(w * 0.92, Math.max(...showLines.map((l) => ctx.measureText(l).width)) + 34);
    const boxH = showLines.length * lineH + 18;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
    ctx.beginPath();
    ctx.roundRect((w - boxW) / 2, startY - lineH / 2 - 9, boxW, boxH, 12);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    showLines.forEach((line, idx) => {
      ctx.fillText(line, w / 2, startY + idx * lineH);
    });
    ctx.restore();
  }
}

function renderWatermark(
  ctx: CanvasRenderingContext2D,
  project: ProjectData,
  w: number,
  h: number,
  globalTime: number
) {
  const wm = project.watermark;
  ctx.save();
  const fontSize = Math.round((wm.fontSize * w) / 720);
  ctx.font = `700 ${fontSize}px "Anton", "Inter", sans-serif`;
  ctx.fillStyle = `rgba(255, 255, 255, ${wm.opacity})`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  let wx = w * 0.18;
  let wy = h * 0.76;

  if (wm.drift) {
    // Reposition smoothly across safe zones like MR.F in 22.mp4
    const safeT = Math.max(0, Number.isFinite(globalTime) ? globalTime : 0);
    const spots: [number, number][] = [
      [0.18, 0.76],
      [0.82, 0.24],
      [0.20, 0.26],
      [0.80, 0.72],
    ];
    const seg = ((Math.floor(safeT / 12) % spots.length) + spots.length) % spots.length;
    const [tx, ty] = spots[seg];
    wx = w * tx + Math.sin(safeT * 0.6) * w * 0.025;
    wy = h * ty + Math.cos(safeT * 0.5) * h * 0.015;
  }

  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 4;
  ctx.fillText(wm.text, wx, wy);
  ctx.restore();
}
