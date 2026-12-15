import { ActorPose, StoryActor } from '../types';

export function drawActor(
  ctx: CanvasRenderingContext2D,
  actor: StoryActor,
  w: number,
  h: number,
  x: number,
  y: number,
  scale: number,
  rotationDeg: number,
  actorTime: number,
  progress: number,
  customSprite?: HTMLImageElement
) {
  // Special case: Censor Mosaic operates in screen space on the existing canvas pixels!
  if (actor.type === 'censor_mosaic') {
    drawCensorMosaic(ctx, actor, w, h, x, y, scale, actorTime);
    return;
  }

  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, actor.opacity));
  ctx.translate(x, y);
  ctx.rotate((rotationDeg * Math.PI) / 180);
  const unit = (w / 720) * scale;
  ctx.scale(actor.flipX ? -unit : unit, unit);

  // Soft ground contact shadow for grounded actors/vehicles (adds immediate depth!)
  const hasGroundShadow =
    actor.type === 'woman' ||
    actor.type === 'man' ||
    actor.type === 'child' ||
    actor.type === 'police' ||
    actor.type === 'thief' ||
    actor.type === 'crowd' ||
    actor.type === 'dog' ||
    actor.type === 'elephant' ||
    actor.type === 'tiger' ||
    actor.type === 'bear' ||
    actor.type === 'wolf' ||
    actor.type === 'car' ||
    actor.type === 'police_car' ||
    actor.type === 'ambulance';

  if (hasGroundShadow && actor.pose !== 'fallen') {
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.26)';
    const sw =
      actor.type === 'car' || actor.type === 'police_car' || actor.type === 'ambulance'
        ? 125
        : actor.type === 'elephant' || actor.type === 'crowd'
        ? 110
        : actor.type === 'tiger' || actor.type === 'bear'
        ? 85
        : 38;
    ctx.beginPath();
    ctx.ellipse(0, 4, sw, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  switch (actor.type) {
    case 'woman':
      drawWoman(ctx, actor.pose, actorTime, !!actor.carryBasket);
      break;
    case 'man':
      drawMan(ctx, actor.pose, actorTime);
      break;
    case 'child':
      ctx.save();
      ctx.scale(0.68, 0.68);
      drawMan(ctx, actor.pose, actorTime * 1.25);
      ctx.restore();
      break;
    case 'police':
      drawPolice(ctx, actor.pose, actorTime);
      break;
    case 'thief':
      drawThief(ctx, actor.pose, actorTime);
      break;
    case 'crowd':
      drawCrowd(ctx, actor.pose, actorTime);
      break;
    case 'ghost_shadow':
      drawGhostShadow(ctx, actorTime);
      break;
    case 'dog':
      drawDog(ctx, actor.pose, actorTime);
      break;
    case 'elephant':
      drawElephant(ctx, actor.pose, actorTime, actor.collarColor);
      break;
    case 'tiger':
      drawTiger(ctx, actor.pose, actorTime);
      break;
    case 'bear':
      drawBear(ctx, actor.pose, actorTime);
      break;
    case 'crocodile':
      drawCrocodile(ctx, actor.pose, actorTime);
      break;
    case 'snake':
      drawSnake(ctx, actor.pose, actorTime);
      break;
    case 'shark':
      drawShark(ctx, actor.pose, actorTime);
      break;
    case 'wolf':
      drawWolf(ctx, actor.pose, actorTime);
      break;
    case 'car':
      drawCar(ctx, actorTime);
      break;
    case 'police_car':
      drawEmergencyVehicle(ctx, actorTime, 'police');
      break;
    case 'ambulance':
      drawEmergencyVehicle(ctx, actorTime, 'ambulance');
      break;
    case 'helicopter':
      drawHelicopter(ctx, actorTime);
      break;
    case 'boat':
      drawBoat(ctx);
      break;
    case 'coffin':
      drawCoffin(ctx, actor.pose === 'coffin_broken');
      break;
    case 'tombstone':
      drawTombstone(ctx);
      break;
    case 'fire':
      drawFire(ctx, actorTime);
      break;
    case 'water_hose':
      drawWaterHose(ctx, actorTime);
      break;
    case 'door_break':
      drawDoorBreak(ctx, progress);
      break;
    case 'phone_call':
      drawPhoneCall(ctx, actorTime, actor.calloutText || '113!');
      break;
    case 'explosion':
      drawExplosion(ctx, progress, actorTime);
      break;
    case 'dust_cloud':
      drawDustCloud(ctx, actorTime);
      break;
    case 'money_bag':
      drawMoneyBag(ctx);
      break;
    case 'text_callout':
      drawTextCallout(ctx, actor.calloutText || '!', actorTime, actor.flipX);
      break;
    case 'blood_pool':
      drawBloodPool(ctx, progress, actorTime);
      break;
    case 'question_mark':
      drawQuestionMark(ctx, actorTime);
      break;
    case 'warning_mark':
      drawWarningMark(ctx, actorTime);
      break;
    case 'speech_bubble':
      drawSpeechBubble(ctx, actorTime);
      break;
    case 'heart_icon':
      drawHeartIcon(ctx, actorTime);
      break;
    case 'shock_lines':
      drawShockLines(ctx, actorTime);
      break;
    case 'roar_waves':
      drawRoarWaves(ctx, actorTime);
      break;
    case 'ground_crack':
      drawGroundCrack(ctx, progress);
      break;
    case 'muzzle_flash':
      drawMuzzleFlash(ctx, actorTime);
      break;
    case 'custom_sprite':
      if (customSprite && customSprite.complete && customSprite.naturalWidth > 0) {
        const aspect = customSprite.naturalWidth / customSprite.naturalHeight;
        const sh = 180;
        const sw = sh * aspect;
        ctx.drawImage(customSprite, -sw / 2, -sh, sw, sh);
      }
      break;
  }

  ctx.restore();
}

// Helper for rounded thick limbs
function limb(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  width: number
) {
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function drawWoman(
  ctx: CanvasRenderingContext2D,
  pose: ActorPose,
  t: number,
  carryBasket: boolean
) {
  ctx.fillStyle = '#080808';
  ctx.strokeStyle = '#080808';

  if (pose === 'kneel') {
    const wash = Math.sin(t * 7) * 8;
    // Head
    ctx.beginPath();
    ctx.arc(-14, -95, 19, 0, Math.PI * 2);
    ctx.fill();
    // Ponytail
    ctx.beginPath();
    ctx.moveTo(2, -100);
    ctx.quadraticCurveTo(28, -96, 22, -70);
    ctx.quadraticCurveTo(10, -82, 2, -88);
    ctx.fill();
    // Leaning torso & dress
    ctx.beginPath();
    ctx.moveTo(-14, -74);
    ctx.lineTo(14, -74);
    ctx.lineTo(34, -18);
    ctx.lineTo(-10, -18);
    ctx.closePath();
    ctx.fill();
    // Kneeling folded legs
    limb(ctx, -2, -20, 36, -12, 16);
    limb(ctx, 36, -12, 16, -2, 15);
    // Washing arms reaching toward water
    limb(ctx, -6, -66, -34, -38 + wash * 0.4, 12);
    limb(ctx, -34, -38 + wash * 0.4, -52 + wash, -22, 11);
    return;
  }

  if (pose === 'fallen') {
    // Fallen sideways silhouette
    ctx.save();
    ctx.rotate(-1.35);
    ctx.beginPath();
    ctx.arc(0, -135, 19, 0, Math.PI * 2);
    ctx.fill();
    // Dress torso
    ctx.beginPath();
    ctx.moveTo(-14, -112);
    ctx.lineTo(14, -112);
    ctx.lineTo(30, -35);
    ctx.lineTo(-30, -35);
    ctx.closePath();
    ctx.fill();
    limb(ctx, -12, -38, -22, 15, 14);
    limb(ctx, 12, -38, 25, 10, 14);
    limb(ctx, -14, -104, -44, -78, 11);
    limb(ctx, 14, -104, 42, -86, 11);
    ctx.restore();
    return;
  }

  const speed = pose === 'run' ? 11 : pose === 'walk' ? 6.5 : 0;
  const swing = speed > 0 ? Math.sin(t * speed) : 0;
  const bob = speed > 0 ? Math.abs(Math.sin(t * speed)) * 5 : 0;

  // Head
  ctx.beginPath();
  ctx.arc(0, -148 - bob, 19, 0, Math.PI * 2);
  ctx.fill();
  // Ponytail flowing behind
  ctx.beginPath();
  ctx.moveTo(14, -152 - bob);
  ctx.quadraticCurveTo(38, -146 - bob, 32 + swing * 4, -120 - bob);
  ctx.quadraticCurveTo(20, -132 - bob, 13, -139 - bob);
  ctx.fill();

  // A-line dress torso
  ctx.beginPath();
  ctx.moveTo(-14, -126 - bob);
  ctx.lineTo(14, -126 - bob);
  ctx.lineTo(28, -50 - bob);
  ctx.lineTo(-28, -50 - bob);
  ctx.closePath();
  ctx.fill();

  // Legs
  const stride = pose === 'run' ? 32 : 22;
  limb(ctx, -8, -52 - bob, -8 - swing * stride, -22 - bob * 0.5, 14);
  limb(ctx, -8 - swing * stride, -22 - bob * 0.5, -12 - swing * stride * 1.15, 0, 13);
  limb(ctx, 8, -52 - bob, 8 + swing * stride, -22 - bob * 0.5, 14);
  limb(ctx, 8 + swing * stride, -22 - bob * 0.5, 12 + swing * stride * 1.15, 0, 13);

  // Arms
  if (carryBasket) {
    // Front arm holding basket handle
    limb(ctx, -12, -118 - bob, -32, -84 - bob, 11);
    // Woven basket
    const bx = -44;
    const by = -68 - bob;
    ctx.strokeStyle = '#080808';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(bx, by - 12, 16, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = '#080808';
    ctx.beginPath();
    ctx.moveTo(bx - 22, by - 10);
    ctx.lineTo(bx + 22, by - 10);
    ctx.lineTo(bx + 15, by + 22);
    ctx.lineTo(bx - 15, by + 22);
    ctx.closePath();
    ctx.fill();
    // Basket slats highlight
    ctx.strokeStyle = '#e9c46a';
    ctx.lineWidth = 2.5;
    for (let s = -10; s <= 10; s += 10) {
      ctx.beginPath();
      ctx.moveTo(bx + s, by - 6);
      ctx.lineTo(bx + s * 0.75, by + 18);
      ctx.stroke();
    }
    ctx.strokeStyle = '#080808';
    limb(ctx, 12, -118 - bob, 22 + swing * 12, -80 - bob, 11);
  } else {
    limb(ctx, -12, -118 - bob, -18 + swing * 22, -78 - bob, 11);
    limb(ctx, 12, -118 - bob, 18 - swing * 22, -78 - bob, 11);
  }
}

function drawMan(ctx: CanvasRenderingContext2D, pose: ActorPose, t: number) {
  ctx.fillStyle = '#080808';
  ctx.strokeStyle = '#080808';

  const speed = pose === 'run' ? 12 : pose === 'walk' ? 6.5 : 0;
  const swing = speed > 0 ? Math.sin(t * speed) : 0;
  const bob = speed > 0 ? Math.abs(Math.sin(t * speed)) * 5 : 0;

  if (pose === 'dig') {
    const digCycle = Math.sin(t * 5);
    // Leaning forward digging with shovel
    ctx.beginPath();
    ctx.arc(10, -138 + digCycle * 4, 19, 0, Math.PI * 2);
    ctx.fill();
    // Torso bent slightly
    ctx.beginPath();
    ctx.moveTo(-12, -118);
    ctx.lineTo(18, -112);
    ctx.lineTo(8, -54);
    ctx.lineTo(-18, -56);
    ctx.closePath();
    ctx.fill();
    // Legs planted
    limb(ctx, -12, -56, -24, 0, 15);
    limb(ctx, 4, -56, 18, 0, 15);
    // Arms gripping shovel
    const handX = 28 + digCycle * 8;
    const handY = -74 + digCycle * 10;
    limb(ctx, 10, -108, handX, handY, 12);
    limb(ctx, -4, -108, handX - 18, handY - 12, 12);
    // Shovel shaft + blade
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(handX - 28, handY - 26);
    ctx.lineTo(handX + 22, handY + 56);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(handX + 12, handY + 48);
    ctx.lineTo(handX + 34, handY + 52);
    ctx.lineTo(handX + 26, handY + 76);
    ctx.lineTo(handX + 14, handY + 70);
    ctx.closePath();
    ctx.fill();
    return;
  }

  if (pose === 'mourn') {
    const sob = Math.sin(t * 6) * 2.5;
    ctx.beginPath();
    ctx.arc(0, -148 + sob, 19, 0, Math.PI * 2);
    ctx.fill();
    // Torso
    ctx.fillRect(-16, -126, 32, 72);
    limb(ctx, -9, -54, -11, 0, 15);
    limb(ctx, 9, -54, 11, 0, 15);
    // Hands raised to face crying
    limb(ctx, -14, -118, -24, -135 + sob, 11);
    limb(ctx, 14, -118, 22, -135 + sob, 11);
    // Small white/blue teardrops
    ctx.fillStyle = '#080808';
    const dropY = (t * 28) % 24;
    ctx.beginPath();
    ctx.arc(-22, -142 + dropY, 3, 0, Math.PI * 2);
    ctx.arc(20, -146 + ((dropY + 12) % 24), 3, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  if (pose === 'hammer_attack') {
    const smash = Math.sin(t * 9);
    ctx.beginPath();
    ctx.arc(0, -148, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-16, -126, 32, 72);
    limb(ctx, -10, -54, -22, 0, 15);
    limb(ctx, 10, -54, 22, 0, 15);
    // Arms raised swinging hammer
    const hx = 14 + smash * 26;
    const hy = -168 + smash * 18;
    limb(ctx, -14, -118, -28, -148, 12);
    limb(ctx, 14, -118, hx, hy, 12);
    // Hammer handle & head
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(hx - 14, hy + 18);
    ctx.lineTo(hx + 45, hy - 34);
    ctx.stroke();
    ctx.save();
    ctx.translate(hx + 45, hy - 34);
    ctx.rotate(-0.7);
    ctx.fillRect(-14, -20, 28, 40);
    ctx.restore();
    return;
  }

  if (pose === 'spear_attack') {
    const thrust = Math.sin(t * 9.5) * 20;
    ctx.beginPath();
    ctx.arc(0, -146, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-16, -124, 32, 68);
    limb(ctx, -10, -56, -28, 0, 15);
    limb(ctx, 10, -56, 26, 0, 15);
    limb(ctx, -12, -112, -32 + thrust * 0.6, -92, 12);
    limb(ctx, 12, -112, 22 + thrust, -98, 12);
    // Long spear pointing left-upward
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(58 + thrust, -84);
    ctx.lineTo(-105 + thrust, -138);
    ctx.stroke();
    // Spear tip
    ctx.beginPath();
    ctx.moveTo(-125 + thrust, -145);
    ctx.lineTo(-98 + thrust, -148);
    ctx.lineTo(-104 + thrust, -128);
    ctx.closePath();
    ctx.fill();
    return;
  }

  if (pose === 'hands_up') {
    const tremble = Math.sin(t * 16) * 2.5;
    ctx.beginPath();
    ctx.arc(tremble * 0.5, -148, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-16, -126, 32, 72);
    limb(ctx, -9, -54, -12, 0, 15);
    limb(ctx, 9, -54, 12, 0, 15);
    // Both hands raised high in surrender / fear
    limb(ctx, -14, -118, -38, -162 + tremble, 11);
    limb(ctx, 14, -118, 38, -162 - tremble, 11);
    return;
  }

  if (pose === 'knife_threat') {
    const thrust = Math.sin(t * 8) * 14;
    ctx.beginPath();
    ctx.arc(0, -148, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-16, -126, 32, 72);
    limb(ctx, -10, -54, -22, 0, 15);
    limb(ctx, 10, -54, 24, 0, 15);
    limb(ctx, -12, -116, -26, -86, 11);
    limb(ctx, 12, -116, 46 + thrust, -108, 11);
    // Gleaming knife blade
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.moveTo(48 + thrust, -112);
    ctx.lineTo(94 + thrust, -116);
    ctx.lineTo(54 + thrust, -102);
    ctx.closePath();
    ctx.fill();
    return;
  }

  if (pose === 'phone_hold') {
    ctx.beginPath();
    ctx.arc(0, -148, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-16, -126, 32, 72);
    limb(ctx, -9, -54, -11, 0, 15);
    limb(ctx, 9, -54, 11, 0, 15);
    limb(ctx, -14, -118, -22, -84, 11);
    limb(ctx, 14, -118, 22, -144, 11);
    // Glowing smartphone near ear
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(16, -154, 10, 18);
    return;
  }

  if (pose === 'rifle_aim') {
    const recoil = Math.max(0, Math.sin(t * 14)) * 3;
    ctx.beginPath();
    ctx.arc(0, -148, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-16, -126, 32, 72);
    limb(ctx, -10, -54, -20, 0, 15);
    limb(ctx, 10, -54, 22, 0, 15);
    // Holding rifle aiming right (flipX flips left!)
    limb(ctx, -10, -116, 16 - recoil, -112, 12);
    limb(ctx, 12, -116, 48 - recoil, -114, 12);
    // Rifle stock & barrel
    ctx.fillRect(-2 - recoil, -124, 24, 11);
    ctx.fillRect(18 - recoil, -126, 98, 6);
    ctx.fillRect(36 - recoil, -120, 12, 10);
    return;
  }

  // Default: idle, walk, run
  const lean = pose === 'run' ? 0.22 : 0;
  ctx.save();
  ctx.rotate(lean);

  ctx.beginPath();
  ctx.arc(0, -148 - bob, 19, 0, Math.PI * 2);
  ctx.fill();

  // Torso (rounded rectangle)
  ctx.beginPath();
  ctx.roundRect(-16, -126 - bob, 32, 74, 10);
  ctx.fill();

  // Legs
  const stride = pose === 'run' ? 38 : 22;
  const kneeLift = pose === 'run' ? 14 : 6;
  limb(ctx, -8, -54 - bob, -8 - swing * stride, -24 - Math.max(0, -swing) * kneeLift, 15);
  limb(ctx, -8 - swing * stride, -24 - Math.max(0, -swing) * kneeLift, -14 - swing * stride * 1.1, 0, 14);

  limb(ctx, 8, -54 - bob, 8 + swing * stride, -24 - Math.max(0, swing) * kneeLift, 15);
  limb(ctx, 8 + swing * stride, -24 - Math.max(0, swing) * kneeLift, 14 + swing * stride * 1.1, 0, 14);

  // Arms
  const armSwing = pose === 'run' ? 32 : 18;
  limb(ctx, -14, -118 - bob, -20 + swing * armSwing, -78 - bob, 12);
  limb(ctx, 14, -118 - bob, 20 - swing * armSwing, -78 - bob, 12);

  ctx.restore();
}

function drawElephant(
  ctx: CanvasRenderingContext2D,
  pose: ActorPose,
  t: number,
  collarColor?: string
) {
  ctx.save();
  ctx.fillStyle = '#060606';
  ctx.strokeStyle = '#060606';

  if (pose === 'elephant_fall') {
    // Collapsed elephant lying sideways
    ctx.translate(0, -52);
    ctx.rotate(0.22);
    ctx.scale(1, 0.85);
    // Body oval
    ctx.beginPath();
    ctx.ellipse(-10, 0, 118, 62, 0, 0, Math.PI * 2);
    ctx.fill();
    // Head
    ctx.beginPath();
    ctx.arc(100, -6, 48, 0, Math.PI * 2);
    ctx.fill();
    // Limp trunk
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(135, 0);
    ctx.quadraticCurveTo(175, 22, 165, 52);
    ctx.stroke();
    // Tusks
    ctx.fillStyle = '#e8e4d8';
    ctx.beginPath();
    ctx.moveTo(126, 18);
    ctx.quadraticCurveTo(156, 30, 178, 22);
    ctx.quadraticCurveTo(154, 42, 122, 28);
    ctx.closePath();
    ctx.fill();
    // Sprawled legs
    ctx.strokeStyle = '#060606';
    limb(ctx, -80, 42, -115, 78, 28);
    limb(ctx, -38, 46, -55, 84, 28);
    limb(ctx, 38, 44, 58, 80, 28);
    limb(ctx, 74, 40, 108, 68, 26);
    if (collarColor) {
      ctx.strokeStyle = collarColor;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(58, -50);
      ctx.quadraticCurveTo(68, 0, 56, 48);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  const isRear = pose === 'elephant_rear';
  const isStomp = pose === 'elephant_stomp';
  const isWalk = pose === 'elephant_walk' || pose === 'walk';

  const walkCycle = isWalk ? Math.sin(t * 5.5) : 0;
  const rearAngle = isRear ? -0.34 + Math.sin(t * 7) * 0.08 : isStomp ? 0.06 + Math.sin(t * 10) * 0.08 : 0;
  const stompOffset = isStomp ? Math.max(0, Math.sin(t * 9)) * 28 : 0;

  ctx.translate(0, -145);
  ctx.rotate(rearAngle);

  // Tail
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  const tailWag = Math.sin(t * 6) * 10;
  ctx.beginPath();
  ctx.moveTo(-125, -24);
  ctx.quadraticCurveTo(-152, 8, -145 + tailWag, 42);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(-145 + tailWag, 46, 6, 10, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Back legs
  const legW = 34;
  limb(ctx, -90, 28, -96 - walkCycle * 22, 132, legW);
  limb(ctx, -50, 32, -46 + walkCycle * 22, 132, legW);

  // Front legs (raised high during rear/stomp!)
  if (isRear) {
    const kick = Math.sin(t * 8) * 18;
    limb(ctx, 48, 24, 92, 65 - kick, legW);
    limb(ctx, 78, 18, 122, 48 + kick, legW - 2);
  } else {
    limb(ctx, 44, 30, 48 - walkCycle * 22, 132 - stompOffset, legW);
    limb(ctx, 82, 26, 86 + walkCycle * 22, 132, legW);
  }

  // Massive domed elephant torso
  ctx.beginPath();
  ctx.moveTo(-128, -18);
  ctx.bezierCurveTo(-122, -92, -32, -104, 48, -96);
  ctx.bezierCurveTo(96, -92, 118, -56, 112, 12);
  ctx.bezierCurveTo(96, 56, -78, 62, -118, 36);
  ctx.closePath();
  ctx.fill();

  // Head
  ctx.beginPath();
  ctx.arc(112, -48, 52, 0, Math.PI * 2);
  ctx.fill();

  // Big Ear flap (subtle darker contour line)
  ctx.beginPath();
  ctx.ellipse(68, -46, 36, 48, -0.18, 0, Math.PI * 2);
  ctx.fill();

  // Optional yellow/white tracking collar (like 22.mp4!)
  if (collarColor) {
    ctx.strokeStyle = collarColor;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(68, -96);
    ctx.quadraticCurveTo(86, -34, 70, 28);
    ctx.stroke();
    ctx.strokeStyle = '#060606';
  }

  // Trunk (curved up trumpeting when rearing, swaying downward when walking)
  ctx.lineWidth = 24;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(150, -40);
  if (isRear) {
    const wave = Math.sin(t * 9) * 10;
    ctx.bezierCurveTo(195, -52, 212 + wave, -125, 168 + wave, -142);
  } else {
    const sway = Math.sin(t * 4) * 12;
    ctx.bezierCurveTo(182, -18, 188 + sway, 46, 162 + sway, 78);
  }
  ctx.stroke();

  // Ivory Tusks
  ctx.fillStyle = '#ece8d9';
  ctx.beginPath();
  ctx.moveTo(138, -20);
  ctx.quadraticCurveTo(176, -8, 206, -24);
  ctx.quadraticCurveTo(180, 10, 134, -6);
  ctx.closePath();
  ctx.fill();

  // Small white glint for eye
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(128, -56, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawTiger(ctx: CanvasRenderingContext2D, pose: ActorPose, t: number) {
  ctx.save();
  ctx.fillStyle = '#070707';
  ctx.strokeStyle = '#070707';

  if (pose === 'animal_fall' || pose === 'fallen') {
    ctx.translate(0, -32);
    ctx.rotate(0.18);
    ctx.beginPath();
    ctx.ellipse(0, 0, 92, 32, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(88, -6, 26, 0, Math.PI * 2);
    ctx.fill();
    limb(ctx, -65, 18, -92, 46, 16);
    limb(ctx, 48, 18, 76, 44, 16);
    ctx.restore();
    return;
  }

  const isAttack = pose === 'animal_attack' || pose === 'elephant_rear';
  const stride = pose === 'animal_walk' || pose === 'walk' || pose === 'run' ? Math.sin(t * 9) : 0;
  ctx.translate(0, -82);
  if (isAttack) {
    ctx.rotate(-0.38 + Math.sin(t * 10) * 0.1);
  }

  // Long curved tiger tail
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  const tailWag = Math.sin(t * 7) * 14;
  ctx.beginPath();
  ctx.moveTo(-88, -10);
  ctx.bezierCurveTo(-132, -26, -148, -65 + tailWag, -126, -86 + tailWag);
  ctx.stroke();

  // Sleek muscular feline torso
  ctx.beginPath();
  ctx.ellipse(0, -12, 88, 34, -0.05, 0, Math.PI * 2);
  ctx.fill();

  // Legs
  limb(ctx, -64, 8, -74 - stride * 26, 76, 18);
  limb(ctx, -38, 12, -32 + stride * 26, 76, 17);
  if (isAttack) {
    const swipe = Math.sin(t * 12) * 16;
    limb(ctx, 46, 4, 96, -12 + swipe, 18);
    limb(ctx, 56, 12, 108, 18 - swipe, 17);
  } else {
    limb(ctx, 40, 10, 46 - stride * 26, 76, 18);
    limb(ctx, 64, 8, 74 + stride * 26, 76, 17);
  }

  // Head + ears + roaring jaws
  ctx.beginPath();
  ctx.arc(88, -26, 28, 0, Math.PI * 2);
  ctx.fill();
  // Ears
  ctx.beginPath();
  ctx.arc(74, -50, 9, 0, Math.PI * 2);
  ctx.arc(92, -52, 9, 0, Math.PI * 2);
  ctx.fill();
  // Snout / open jaw on attack
  if (isAttack) {
    ctx.beginPath();
    ctx.moveTo(106, -34);
    ctx.lineTo(132, -28);
    ctx.lineTo(112, -22);
    ctx.lineTo(130, -10);
    ctx.lineTo(100, -12);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.ellipse(110, -22, 16, 11, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Glowing yellow fierce eye
  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.arc(98, -32, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawBear(ctx: CanvasRenderingContext2D, pose: ActorPose, t: number) {
  ctx.save();
  ctx.fillStyle = '#070707';
  ctx.strokeStyle = '#070707';

  if (pose === 'animal_fall' || pose === 'fallen') {
    ctx.translate(0, -40);
    ctx.beginPath();
    ctx.ellipse(0, 0, 96, 46, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(92, -4, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  const isAttack = pose === 'animal_attack' || pose === 'elephant_rear';
  const stride = Math.sin(t * 6.5);

  if (isAttack) {
    // Huge Grizzly standing upright on hind legs!
    const sway = Math.sin(t * 8) * 6;
    ctx.translate(0, -130);
    // Massive torso upright
    ctx.beginPath();
    ctx.ellipse(0, 0, 56, 86, 0, 0, Math.PI * 2);
    ctx.fill();
    // Legs
    limb(ctx, -28, 68, -36, 128, 30);
    limb(ctx, 28, 68, 38, 128, 30);
    // Swiping arms with claws
    limb(ctx, 30, -34, 96, -54 + sway, 26);
    limb(ctx, 34, -14, 92, 6 - sway, 25);
    // Head + round ears + open snout
    ctx.beginPath();
    ctx.arc(16, -98, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-4, -128, 11, 0, Math.PI * 2);
    ctx.arc(28, -128, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(48, -94, 22, 16, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(34, -104, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  // Bear walking on all fours
  ctx.translate(0, -96);
  // Humped furry body
  ctx.beginPath();
  ctx.ellipse(-6, -12, 92, 54, -0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(36, -34, 42, 0, Math.PI * 2);
  ctx.fill();
  // Thick legs
  limb(ctx, -64, 20, -68 - stride * 20, 88, 28);
  limb(ctx, -32, 24, -28 + stride * 20, 88, 28);
  limb(ctx, 34, 20, 38 - stride * 20, 88, 28);
  limb(ctx, 64, 18, 68 + stride * 20, 88, 28);
  // Head & snout
  ctx.beginPath();
  ctx.arc(98, -26, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(84, -56, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(126, -20, 20, 14, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(110, -32, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawCrocodile(ctx: CanvasRenderingContext2D, pose: ActorPose, t: number) {
  ctx.save();
  ctx.fillStyle = '#070707';
  ctx.strokeStyle = '#070707';

  const isAttack = pose === 'animal_attack' || pose === 'elephant_rear';
  const isFall = pose === 'animal_fall' || pose === 'fallen';
  const wiggle = isFall ? 0 : Math.sin(t * 7) * 6;
  const jawOpen = isAttack ? 0.35 + Math.abs(Math.sin(t * 10)) * 0.25 : 0.05;

  ctx.translate(0, -36);
  if (isFall) ctx.scale(1, -0.85);

  // Long serrated tail
  ctx.beginPath();
  ctx.moveTo(-40, -10);
  ctx.quadraticCurveTo(-115, -18 + wiggle, -185, 6 + wiggle);
  ctx.quadraticCurveTo(-115, 22 + wiggle, -40, 20);
  ctx.closePath();
  ctx.fill();

  // Low armored body
  ctx.beginPath();
  ctx.ellipse(8, 2, 76, 24, 0, 0, Math.PI * 2);
  ctx.fill();

  // Spiky dorsal ridge bumps
  for (let i = -110; i <= 50; i += 22) {
    ctx.beginPath();
    ctx.moveTo(i - 7, -14);
    ctx.lineTo(i, -26);
    ctx.lineTo(i + 7, -14);
    ctx.closePath();
    ctx.fill();
  }

  // Short clawed legs
  const legSwing = isFall ? 0 : Math.sin(t * 7) * 12;
  limb(ctx, -32, 16, -42 - legSwing, 34, 15);
  limb(ctx, 42, 16, 52 + legSwing, 34, 15);

  // Upper & lower snapping jaws
  ctx.save();
  ctx.translate(76, -4);
  ctx.rotate(-jawOpen);
  ctx.beginPath();
  ctx.moveTo(0, -12);
  ctx.lineTo(86, -4);
  ctx.lineTo(82, 6);
  ctx.lineTo(0, 6);
  ctx.closePath();
  ctx.fill();
  // Teeth
  ctx.fillStyle = '#f8fafc';
  for (let tx = 18; tx <= 74; tx += 14) {
    ctx.beginPath();
    ctx.moveTo(tx, 5);
    ctx.lineTo(tx + 4, 13);
    ctx.lineTo(tx + 8, 5);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Lower jaw
  ctx.fillStyle = '#070707';
  ctx.save();
  ctx.translate(76, 4);
  ctx.rotate(jawOpen * 0.7);
  ctx.beginPath();
  ctx.moveTo(0, -4);
  ctx.lineTo(82, 0);
  ctx.lineTo(78, 12);
  ctx.lineTo(0, 12);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Yellow reptilian eye
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(82, -16, 3.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawSnake(ctx: CanvasRenderingContext2D, pose: ActorPose, t: number) {
  ctx.save();
  ctx.strokeStyle = '#070707';
  ctx.fillStyle = '#070707';
  const isAttack = pose === 'animal_attack' || pose === 'elephant_rear';
  const slither = pose === 'animal_fall' ? 0 : t * 7;

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Undulating giant python/anaconda body
  ctx.lineWidth = 24;
  ctx.beginPath();
  for (let i = 0; i <= 14; i++) {
    const px = -140 + i * 20;
    const py =
      isAttack && i > 9
        ? -24 - (i - 9) * 26 + Math.sin(slither + i) * 6
        : -16 + Math.sin(slither - i * 0.75) * 18;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  // Head
  const hx = 144;
  const hy = isAttack ? -152 : -16 + Math.sin(slither - 10) * 16;
  ctx.beginPath();
  ctx.ellipse(hx, hy, 22, 13, isAttack ? 0.25 : 0, 0, Math.PI * 2);
  ctx.fill();

  // Forked red tongue flickering
  if (Math.sin(t * 14) > 0) {
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(hx + 20, hy);
    ctx.lineTo(hx + 42, hy);
    ctx.lineTo(hx + 50, hy - 6);
    ctx.moveTo(hx + 42, hy);
    ctx.lineTo(hx + 50, hy + 6);
    ctx.stroke();
  }

  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.arc(hx + 6, hy - 4, 2.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawCar(ctx: CanvasRenderingContext2D, t: number) {
  ctx.save();
  const bounce = Math.sin(t * 18) * 2;
  ctx.translate(0, -32 + bounce);
  ctx.fillStyle = '#111827';
  ctx.beginPath();
  ctx.roundRect(-125, -42, 250, 48, 12);
  ctx.fill();
  // Cabin
  ctx.beginPath();
  ctx.moveTo(-78, -40);
  ctx.lineTo(-42, -92);
  ctx.lineTo(48, -92);
  ctx.lineTo(86, -40);
  ctx.closePath();
  ctx.fill();
  // Windows
  ctx.fillStyle = '#94a3b8';
  ctx.beginPath();
  ctx.moveTo(-64, -44);
  ctx.lineTo(-36, -82);
  ctx.lineTo(42, -82);
  ctx.lineTo(70, -44);
  ctx.closePath();
  ctx.fill();
  // Headlight beam
  ctx.fillStyle = 'rgba(254, 240, 138, 0.35)';
  ctx.beginPath();
  ctx.moveTo(124, -24);
  ctx.lineTo(280, -64);
  ctx.lineTo(280, 26);
  ctx.closePath();
  ctx.fill();
  // Wheels
  ctx.fillStyle = '#030712';
  ctx.beginPath();
  ctx.arc(-72, 10, 24, 0, Math.PI * 2);
  ctx.arc(72, 10, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#64748b';
  ctx.beginPath();
  ctx.arc(-72, 10, 10, 0, Math.PI * 2);
  ctx.arc(72, 10, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawCrowd(ctx: CanvasRenderingContext2D, pose: ActorPose, t: number) {
  // 3 staggered silhouettes moving together to create rich crowd energy
  const members: [number, number, number, number][] = [
    [-78, -6, 0.88, 0.3],
    [0, 0, 0.98, 0],
    [76, -4, 0.90, 0.7],
  ];
  for (const [ox, oy, sc, dt] of members) {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(sc, sc);
    drawMan(ctx, pose === 'idle' ? 'walk' : pose, t + dt);
    ctx.restore();
  }
}

function drawGhostShadow(ctx: CanvasRenderingContext2D, t: number) {
  const floatY = Math.sin(t * 3.5) * 14;
  ctx.save();
  ctx.translate(0, -115 + floatY);
  ctx.globalAlpha = 0.72 + Math.sin(t * 5) * 0.15;
  ctx.fillStyle = '#05070c';
  ctx.beginPath();
  ctx.arc(0, -45, 34, Math.PI, 0);
  ctx.lineTo(44, 65);
  ctx.quadraticCurveTo(22, 48, 0, 68);
  ctx.quadraticCurveTo(-22, 48, -44, 65);
  ctx.closePath();
  ctx.fill();
  // Eerie glowing eyes
  ctx.fillStyle = '#e0f2fe';
  ctx.beginPath();
  ctx.arc(-11, -46, 4.5, 0, Math.PI * 2);
  ctx.arc(11, -46, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawEmergencyVehicle(
  ctx: CanvasRenderingContext2D,
  t: number,
  kind: 'police' | 'ambulance'
) {
  ctx.save();
  const bounce = Math.sin(t * 20) * 1.8;
  ctx.translate(0, -34 + bounce);

  // Vehicle body
  ctx.fillStyle = kind === 'ambulance' ? '#f1f5f9' : '#0f172a';
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 3;
  if (kind === 'ambulance') {
    ctx.beginPath();
    ctx.roundRect(-130, -88, 255, 96, 10);
    ctx.fill();
    ctx.stroke();
    // Red stripe & cross
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-128, -32, 251, 14);
    ctx.fillRect(-56, -74, 34, 10);
    ctx.fillRect(-44, -86, 10, 34);
    // Windshield
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(62, -76, 54, 34);
  } else {
    ctx.beginPath();
    ctx.roundRect(-128, -44, 256, 50, 12);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-78, -42);
    ctx.lineTo(-42, -92);
    ctx.lineTo(48, -92);
    ctx.lineTo(86, -42);
    ctx.closePath();
    ctx.fill();
    // White police door stripe
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-46, -40, 92, 34);
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(-64, -44);
    ctx.lineTo(-36, -82);
    ctx.lineTo(42, -82);
    ctx.lineTo(70, -44);
    ctx.closePath();
    ctx.fill();
  }

  // Flashing Red/Blue Roof Siren Lights!
  const isRed = Math.sin(t * 18) > 0;
  const sirenY = kind === 'ambulance' ? -98 : -102;
  ctx.fillStyle = isRed ? '#ef4444' : '#3b82f6';
  ctx.fillRect(-16, sirenY, 32, 12);
  const glow = ctx.createRadialGradient(0, sirenY, 6, 0, sirenY, 130);
  glow.addColorStop(0, isRed ? 'rgba(239,68,68,0.65)' : 'rgba(59,130,246,0.65)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, sirenY, 130, 0, Math.PI * 2);
  ctx.fill();

  // Headlight beam
  ctx.fillStyle = 'rgba(254, 240, 138, 0.32)';
  ctx.beginPath();
  ctx.moveTo(126, -24);
  ctx.lineTo(270, -64);
  ctx.lineTo(270, 22);
  ctx.closePath();
  ctx.fill();

  // Wheels
  ctx.fillStyle = '#030712';
  ctx.beginPath();
  ctx.arc(-74, 12, 24, 0, Math.PI * 2);
  ctx.arc(74, 12, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#94a3b8';
  ctx.beginPath();
  ctx.arc(-74, 12, 9, 0, Math.PI * 2);
  ctx.arc(74, 12, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawWaterHose(ctx: CanvasRenderingContext2D, t: number) {
  ctx.save();
  // High-pressure white/cyan water stream arching across into flames
  for (let i = 0; i < 14; i++) {
    const p = ((i / 14) + t * 2.2) % 1;
    const x = p * 260;
    const y = -Math.sin(p * Math.PI) * 58 + Math.sin(t * 20 + i) * 5;
    const r = 6 + p * 18;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(224, 242, 254, 0.85)' : 'rgba(56, 189, 248, 0.65)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawDoorBreak(ctx: CanvasRenderingContext2D, progress: number) {
  const burst = Math.min(1, progress * 2.2);
  ctx.save();
  ctx.fillStyle = '#78350f';
  ctx.strokeStyle = '#290f02';
  ctx.lineWidth = 3;
  const shards: [number, number, number, number, number][] = [
    [-20 - burst * 60, -90 - burst * 35, -0.6 - burst, 58, 16],
    [10 + burst * 85, -60 - burst * 20, 0.5 + burst, 64, 18],
    [25 + burst * 110, -15 + burst * 25, -0.8 + burst * 1.4, 52, 14],
    [-10 + burst * 70, 25 + burst * 45, 0.9 - burst, 48, 15],
  ];
  for (const [x, y, rot, sw, sh] of shards) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillRect(-sw / 2, -sh / 2, sw, sh);
    ctx.strokeRect(-sw / 2, -sh / 2, sw, sh);
    ctx.restore();
  }
  ctx.restore();
}

function drawPhoneCall(ctx: CanvasRenderingContext2D, t: number, label: string) {
  ctx.save();
  const pulse = 1 + Math.sin(t * 10) * 0.08;
  ctx.scale(pulse, pulse);
  // Glowing signal waves
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 4;
  for (let i = 1; i <= 3; i++) {
    const r = 24 + (((t * 45 + i * 18) % 54));
    ctx.globalAlpha = Math.max(0, 1 - r / 80);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Pill badge
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(-56, -24, 112, 48, 24);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 26px "Inter", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 0, 1);
  ctx.restore();
}

function drawExplosion(ctx: CanvasRenderingContext2D, progress: number, t: number) {
  const s = 0.5 + Math.sin(Math.min(1, progress * 1.6) * Math.PI * 0.65) * 1.25;
  ctx.save();
  ctx.scale(s, s);
  // Spiky fiery blast
  ctx.fillStyle = '#ea580c';
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + t * 0.8;
    const r = i % 2 === 0 ? 115 : 58;
    if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(0, 0, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawDustCloud(ctx: CanvasRenderingContext2D, t: number) {
  ctx.save();
  ctx.fillStyle = 'rgba(226, 214, 190, 0.62)';
  for (let i = 0; i < 4; i++) {
    const p = ((t * 1.8 + i * 0.25) % 1);
    ctx.globalAlpha = (1 - p) * 0.65;
    ctx.beginPath();
    ctx.arc(-p * 75, -p * 28 - 10, 16 + p * 22, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawMoneyBag(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.fillStyle = '#b45309';
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(0, -24, 34, 32, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fef08a';
  ctx.font = '900 30px "Inter", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('$', 0, -22);
  ctx.restore();
}

function drawTextCallout(
  ctx: CanvasRenderingContext2D,
  text: string,
  t: number,
  flipped: boolean
) {
  const pop = Math.min(1, t / 0.22);
  const s = 0.4 + Math.sin(pop * Math.PI * 0.65) * 0.72;
  ctx.save();
  if (flipped) ctx.scale(-1, 1); // never mirror text!
  ctx.scale(s, s);
  ctx.font = '900 32px "Anton", "Inter", sans-serif';
  const tw = Math.max(90, ctx.measureText(text).width + 38);
  ctx.fillStyle = '#ef4444';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-tw / 2, -26, tw, 52, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 1);
  ctx.restore();
}

function drawThief(ctx: CanvasRenderingContext2D, pose: ActorPose, t: number) {
  // Hooded shadowy stranger / intruder silhouette
  ctx.save();
  drawMan(ctx, pose === 'idle' ? 'walk' : pose, pose === 'idle' ? 0 : t);
  // Pointed dark hood & slight mask shadow over head
  ctx.fillStyle = '#050505';
  ctx.beginPath();
  ctx.arc(0, -150, 23, Math.PI * 0.9, Math.PI * 2.15);
  ctx.lineTo(-24, -124);
  ctx.lineTo(24, -124);
  ctx.closePath();
  ctx.fill();
  // Subtle pale menacing eyes
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(4, -152, 7, 3);
  ctx.restore();
}

function drawDog(ctx: CanvasRenderingContext2D, pose: ActorPose, t: number) {
  ctx.save();
  ctx.fillStyle = '#080808';
  ctx.strokeStyle = '#080808';
  const isRun = pose === 'run' || pose === 'animal_walk' || pose === 'walk';
  const isBark = pose === 'animal_attack';
  const stride = isRun ? Math.sin(t * 11) : 0;
  const wag = Math.sin(t * 14) * 12;

  ctx.translate(0, -52);
  // Wagging upturned dog tail
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-46, -6);
  ctx.quadraticCurveTo(-68, -26 + wag * 0.5, -58 + wag * 0.5, -42);
  ctx.stroke();
  // Dog torso
  ctx.beginPath();
  ctx.ellipse(0, -4, 48, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  // Legs
  limb(ctx, -32, 8, -38 - stride * 18, 48, 10);
  limb(ctx, -18, 10, -14 + stride * 18, 48, 10);
  limb(ctx, 22, 8, 28 - stride * 18, 48, 10);
  limb(ctx, 36, 8, 42 + stride * 18, 48, 10);
  // Friendly dog head + floppy ear + snout
  ctx.beginPath();
  ctx.arc(50, -22, 17, 0, Math.PI * 2);
  ctx.fill();
  // Floppy ear
  ctx.beginPath();
  ctx.ellipse(40, -18, 7, 14, 0.25, 0, Math.PI * 2);
  ctx.fill();
  // Snout (opens slightly when barking)
  ctx.beginPath();
  ctx.ellipse(68, -19, 13, isBark ? 9 : 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // Red pet collar
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(36, -12);
  ctx.lineTo(44, 6);
  ctx.stroke();
  ctx.restore();
}

function drawSpeechBubble(ctx: CanvasRenderingContext2D, t: number) {
  const bob = Math.sin(t * 4) * 4;
  ctx.save();
  ctx.translate(0, bob);
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-48, -34, 96, 56, 18);
  ctx.fill();
  ctx.stroke();
  // Tail triangle
  ctx.beginPath();
  ctx.moveTo(-12, 22);
  ctx.lineTo(-24, 40);
  ctx.lineTo(4, 22);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Animated typing dots inside speech bubble
  ctx.fillStyle = '#0f172a';
  for (let i = 0; i < 3; i++) {
    const dy = Math.sin(t * 8 - i * 1.1) * 4;
    ctx.beginPath();
    ctx.arc(-22 + i * 22, -6 + dy, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawHeartIcon(ctx: CanvasRenderingContext2D, t: number) {
  const pulse = 1 + Math.sin(t * 6) * 0.1;
  ctx.save();
  ctx.scale(pulse, pulse);
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.moveTo(0, 26);
  ctx.bezierCurveTo(-48, -6, -42, -48, 0, -20);
  ctx.bezierCurveTo(42, -48, 48, -6, 0, 26);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawPolice(ctx: CanvasRenderingContext2D, pose: ActorPose, t: number) {
  // Base silhouette officer body
  drawMan(ctx, pose === 'flashlight' ? 'idle' : pose, t);

  // Peaked police / ranger cap + shiny badge
  ctx.fillStyle = '#0b192c';
  ctx.fillRect(-20, -172, 36, 12);
  ctx.fillRect(-14, -178, 26, 8);
  ctx.fillRect(6, -166, 20, 5); // visor
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(0, -169, 3, 0, Math.PI * 2);
  ctx.fill();

  // Sweeping flashlight beam if in flashlight pose
  if (pose === 'flashlight') {
    const sweep = Math.sin(t * 2.5) * 0.25;
    ctx.save();
    ctx.translate(22, -108);
    ctx.rotate(sweep);
    const beam = ctx.createLinearGradient(0, 0, 240, 0);
    beam.addColorStop(0, 'rgba(254, 240, 138, 0.55)');
    beam.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(240, -68);
    ctx.lineTo(240, 68);
    ctx.lineTo(0, 6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function drawShark(ctx: CanvasRenderingContext2D, pose: ActorPose, t: number) {
  ctx.save();
  ctx.fillStyle = '#070b12';
  const isAttack = pose === 'animal_attack' || pose === 'elephant_rear';
  const isFall = pose === 'animal_fall' || pose === 'fallen';
  const swim = Math.sin(t * 7) * 8;

  ctx.translate(0, -56);
  if (isAttack) ctx.rotate(-0.42 + Math.sin(t * 9) * 0.08);
  if (isFall) ctx.scale(1, -0.8);

  // Powerful crescent tail fin
  ctx.beginPath();
  ctx.moveTo(-98, 0);
  ctx.lineTo(-155, -52 + swim);
  ctx.lineTo(-125, 0);
  ctx.lineTo(-148, 42 + swim);
  ctx.closePath();
  ctx.fill();

  // Torpedo shark body
  ctx.beginPath();
  ctx.ellipse(0, 0, 108, 36, 0, 0, Math.PI * 2);
  ctx.fill();

  // Iconic sharp dorsal fin
  ctx.beginPath();
  ctx.moveTo(-20, -32);
  ctx.quadraticCurveTo(10, -96, 36, -30);
  ctx.closePath();
  ctx.fill();

  // Pectoral fin
  ctx.beginPath();
  ctx.moveTo(18, 22);
  ctx.lineTo(-16, 68);
  ctx.lineTo(44, 28);
  ctx.closePath();
  ctx.fill();

  // Pointed snout & snapping teeth
  ctx.beginPath();
  ctx.moveTo(85, -24);
  ctx.lineTo(148, -6);
  ctx.lineTo(104, 8);
  ctx.closePath();
  ctx.fill();

  if (isAttack) {
    // Open lower jaw + white jagged teeth
    ctx.beginPath();
    ctx.moveTo(82, 8);
    ctx.lineTo(132, 32);
    ctx.lineTo(74, 28);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(94 + i * 10, 4);
      ctx.lineTo(98 + i * 10, 14);
      ctx.lineTo(102 + i * 10, 4);
      ctx.closePath();
      ctx.fill();
    }
  }

  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath();
  ctx.arc(104, -10, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawWolf(ctx: CanvasRenderingContext2D, pose: ActorPose, t: number) {
  ctx.save();
  ctx.fillStyle = '#070707';
  ctx.strokeStyle = '#070707';
  if (pose === 'animal_fall' || pose === 'fallen') {
    ctx.translate(0, -24);
    ctx.beginPath();
    ctx.ellipse(0, 0, 72, 24, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }
  const isAttack = pose === 'animal_attack' || pose === 'elephant_rear';
  const run = Math.sin(t * 11);
  ctx.translate(0, -72);
  if (isAttack) ctx.rotate(-0.32);

  // Bushy tail
  ctx.beginPath();
  ctx.ellipse(-86, -6, 36, 12, -0.35, 0, Math.PI * 2);
  ctx.fill();
  // Lean canine body
  ctx.beginPath();
  ctx.ellipse(0, -8, 68, 26, -0.05, 0, Math.PI * 2);
  ctx.fill();
  // Legs
  limb(ctx, -48, 8, -58 - run * 24, 68, 13);
  limb(ctx, -28, 10, -22 + run * 24, 68, 13);
  limb(ctx, 32, 8, 42 - run * 24, 68, 13);
  limb(ctx, 50, 8, 62 + run * 24, 68, 13);
  // Pointed head, sharp ears & muzzle
  ctx.beginPath();
  ctx.arc(72, -26, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(62, -44);
  ctx.lineTo(56, -66);
  ctx.lineTo(74, -48);
  ctx.moveTo(74, -44);
  ctx.lineTo(80, -68);
  ctx.lineTo(88, -42);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(86, -32);
  ctx.lineTo(118, -22);
  ctx.lineTo(84, -14);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(82, -30, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawHelicopter(ctx: CanvasRenderingContext2D, t: number) {
  ctx.save();
  const hover = Math.sin(t * 3.5) * 9;
  ctx.translate(0, -60 + hover);

  // Sweeping searchlight beam downward
  const sweep = Math.sin(t * 2.1) * 0.28;
  ctx.save();
  ctx.translate(30, 20);
  ctx.rotate(sweep);
  const beam = ctx.createLinearGradient(0, 0, 0, 420);
  beam.addColorStop(0, 'rgba(254, 240, 138, 0.5)');
  beam.addColorStop(1, 'rgba(254, 240, 138, 0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(-8, 0);
  ctx.lineTo(-140, 420);
  ctx.lineTo(140, 420);
  ctx.lineTo(8, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Body & tail boom
  ctx.fillStyle = '#0a0f18';
  ctx.beginPath();
  ctx.ellipse(16, 0, 68, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-135, -8, 90, 14);
  ctx.beginPath();
  ctx.moveTo(-135, -8);
  ctx.lineTo(-152, -34);
  ctx.lineTo(-125, -8);
  ctx.closePath();
  ctx.fill();

  // Skids
  ctx.strokeStyle = '#0a0f18';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-25, 38);
  ctx.lineTo(68, 38);
  ctx.moveTo(-8, 26);
  ctx.lineTo(-12, 38);
  ctx.moveTo(42, 26);
  ctx.lineTo(46, 38);
  ctx.stroke();

  // Cockpit glass
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.ellipse(48, -6, 26, 15, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Spinning rotor blades
  const bladeW = 140 * Math.abs(Math.cos(t * 36)) + 30;
  ctx.fillStyle = '#111827';
  ctx.fillRect(10, -44, 8, 18);
  ctx.fillRect(14 - bladeW, -46, bladeW * 2, 6);

  // Blinking red strobe beacon
  if (Math.sin(t * 10) > 0) {
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(-140, -24, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawFire(ctx: CanvasRenderingContext2D, t: number) {
  ctx.save();
  const f1 = Math.sin(t * 14) * 10;
  const f2 = Math.cos(t * 17) * 8;

  // Outer red-orange flame
  ctx.fillStyle = '#ea580c';
  ctx.beginPath();
  ctx.moveTo(-48, 0);
  ctx.quadraticCurveTo(-55, -62, -16 + f1, -112);
  ctx.quadraticCurveTo(4, -76, 12 + f2, -130);
  ctx.quadraticCurveTo(48, -74, 48, 0);
  ctx.closePath();
  ctx.fill();

  // Inner bright yellow core
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.moveTo(-26, 0);
  ctx.quadraticCurveTo(-24, -46, 0 + f2 * 0.6, -82);
  ctx.quadraticCurveTo(26, -42, 26, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawWarningMark(ctx: CanvasRenderingContext2D, t: number) {
  const pulse = 0.9 + Math.abs(Math.sin(t * 12)) * 0.25;
  ctx.save();
  ctx.scale(pulse, pulse);
  ctx.font = '900 112px "Inter", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ef4444';
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 8;
  ctx.strokeText('!', 0, 0);
  ctx.fillText('!', 0, 0);
  ctx.restore();
}

function drawRoarWaves(ctx: CanvasRenderingContext2D, t: number) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const phase = ((t * 2.4 + i * 0.33) % 1);
    const radius = 28 + phase * 115;
    ctx.globalAlpha = 1 - phase;
    ctx.beginPath();
    ctx.arc(0, 0, radius, -0.75, 0.75);
    ctx.stroke();
  }
  ctx.restore();
}

function drawBoat(ctx: CanvasRenderingContext2D) {
  // Illustrated wooden rowboat matching 22.mp4 riverbank scene
  ctx.fillStyle = '#a85124';
  ctx.strokeStyle = '#5a290f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-145, -18);
  ctx.quadraticCurveTo(-80, 32, 0, 34);
  ctx.quadraticCurveTo(95, 34, 150, -14);
  ctx.quadraticCurveTo(60, -34, -145, -18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Inner hull
  ctx.fillStyle = '#c86a35';
  ctx.beginPath();
  ctx.ellipse(2, -14, 128, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Wooden benches
  ctx.fillStyle = '#8b3e17';
  ctx.fillRect(-68, -26, 22, 24);
  ctx.fillRect(14, -27, 22, 26);
}

function drawCoffin(ctx: CanvasRenderingContext2D, broken: boolean) {
  ctx.fillStyle = '#2d2d2d';
  ctx.strokeStyle = '#0e0e0e';
  ctx.lineWidth = 3;

  if (!broken) {
    ctx.beginPath();
    ctx.moveTo(-95, -24);
    ctx.lineTo(-45, -42);
    ctx.lineTo(95, -28);
    ctx.lineTo(95, 6);
    ctx.lineTo(-45, 16);
    ctx.lineTo(-95, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Highlight lid ridge
    ctx.strokeStyle = '#555';
    ctx.beginPath();
    ctx.moveTo(-88, -12);
    ctx.lineTo(-44, -26);
    ctx.lineTo(88, -14);
    ctx.stroke();
  } else {
    // Shattered broken wooden planks
    const planks = [
      [-60, -28, -0.35, 72, 18],
      [18, -32, 0.42, 68, 16],
      [-22, -4, 0.18, 82, 18],
      [35, 12, -0.5, 55, 15],
    ];
    for (const [px, py, rot, pw, ph] of planks) {
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(rot);
      ctx.fillRect(-pw / 2, -ph / 2, pw, ph);
      ctx.strokeRect(-pw / 2, -ph / 2, pw, ph);
      ctx.restore();
    }
  }
}

function drawTombstone(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#8d9298';
  ctx.strokeStyle = '#373b40';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-36, 0);
  ctx.lineTo(-32, -88);
  ctx.quadraticCurveTo(0, -114, 32, -88);
  ctx.lineTo(36, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cross engraving
  ctx.fillStyle = '#232629';
  ctx.fillRect(-5, -82, 10, 44);
  ctx.fillRect(-18, -70, 36, 10);
}

function drawBloodPool(ctx: CanvasRenderingContext2D, progress: number, t: number) {
  const grow = Math.min(1, progress * 1.8 + 0.15);
  const pulse = 1 + Math.sin(t * 2) * 0.015;
  ctx.save();
  ctx.scale(grow * pulse, grow * pulse);

  // Outer crimson pool
  ctx.fillStyle = '#c61a1a';
  ctx.beginPath();
  ctx.ellipse(0, 0, 110, 38, 0, 0, Math.PI * 2);
  ctx.ellipse(-62, 14, 58, 22, 0.12, 0, Math.PI * 2);
  ctx.ellipse(68, -8, 52, 20, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Deeper red core
  ctx.fillStyle = '#8b0000';
  ctx.beginPath();
  ctx.ellipse(-6, 4, 72, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawQuestionMark(ctx: CanvasRenderingContext2D, t: number) {
  const pop = Math.min(1, t / 0.25);
  const s = pop < 1 ? 0.4 + 0.72 * Math.sin(pop * Math.PI * 0.65) : 1 + Math.sin(t * 5) * 0.04;
  ctx.save();
  ctx.scale(s, s);
  ctx.font = '900 105px "Inter", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#080808';
  ctx.fillText('?', 0, 0);
  ctx.restore();
}

function drawShockLines(ctx: CanvasRenderingContext2D, t: number) {
  const pulse = 0.85 + Math.abs(Math.sin(t * 14)) * 0.3;
  ctx.save();
  ctx.scale(pulse, pulse);
  ctx.strokeStyle = '#0a0a0a';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  const angles = [-2.4, -2.0, -1.57, -1.14, -0.74];
  for (const a of angles) {
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 24, Math.sin(a) * 24);
    ctx.lineTo(Math.cos(a) * 52, Math.sin(a) * 52);
    ctx.stroke();
  }
  ctx.restore();
}

function drawGroundCrack(ctx: CanvasRenderingContext2D, progress: number) {
  const p = Math.min(1, progress * 3 + 0.2);
  ctx.save();
  ctx.scale(p, p);
  ctx.strokeStyle = '#140c06';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const branches: [number, number][][] = [
    [[0, 0], [-24, 34], [-14, 72], [-48, 118], [-64, 152]],
    [[0, 0], [32, 28], [26, 68], [62, 108], [88, 134]],
    [[0, 0], [-56, 16], [-104, 46], [-132, 74]],
    [[0, 0], [64, 12], [112, 34], [140, 56]],
    [[-24, 34], [-68, 62], [-88, 96]],
    [[32, 28], [76, 58], [94, 92]],
    [[0, 0], [4, 58], [-12, 108], [14, 162]],
  ];

  branches.forEach((pts, idx) => {
    ctx.lineWidth = idx < 2 ? 6.5 : 3.5;
    ctx.beginPath();
    pts.forEach(([px, py], i) => {
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
  });
  ctx.restore();
}

function drawMuzzleFlash(ctx: CanvasRenderingContext2D, t: number) {
  // Rapid firing burst cycle (blinks sharply like semi-auto gunshots)
  const phase = (t * 6.5) % 1;
  if (phase > 0.42) return;

  const intensity = 1 - phase / 0.42;
  ctx.save();
  ctx.scale(0.8 + intensity * 0.45, 0.8 + intensity * 0.45);

  // Outer orange spikes
  ctx.fillStyle = '#ff6d00';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(32, -26);
  ctx.lineTo(24, -10);
  ctx.lineTo(68, -14);
  ctx.lineTo(36, 0);
  ctx.lineTo(74, 8);
  ctx.lineTo(26, 12);
  ctx.lineTo(34, 28);
  ctx.closePath();
  ctx.fill();

  // Inner yellow-white core
  ctx.fillStyle = '#fff59d';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(24, -11);
  ctx.lineTo(44, 0);
  ctx.lineTo(24, 11);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// TRUE PIXELATION CENSOR MOSAIC (pixelates the live canvas region underneath, camera-transform aware!)
function drawCensorMosaic(
  ctx: CanvasRenderingContext2D,
  actor: StoryActor,
  w: number,
  h: number,
  cx: number,
  cy: number,
  scale: number,
  t: number
) {
  // Project (cx, cy) through active virtual camera transform so censor locks to target during pan/zoom!
  const mat = ctx.getTransform();
  const pt = mat.transformPoint(new DOMPoint(cx, cy));
  const camScale = Math.hypot(mat.a, mat.b) || 1;

  const mw = Math.max(24, Math.round((actor.mosaicWidth ?? 0.36) * w * scale * camScale));
  const mh = Math.max(24, Math.round((actor.mosaicHeight ?? 0.16) * h * scale * camScale));
  const rx = Math.max(0, Math.min(w - mw, Math.round(pt.x - mw / 2)));
  const ry = Math.max(0, Math.min(h - mh, Math.round(pt.y - mh / 2)));
  const blockSize = Math.max(12, Math.round(((actor.mosaicBlockSize ?? 28) * w * camScale) / 720));

  try {
    const imgData = ctx.getImageData(rx, ry, mw, mh);
    const data = imgData.data;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = actor.opacity;
    for (let by = 0; by < mh; by += blockSize) {
      for (let bx = 0; bx < mw; bx += blockSize) {
        const bw = Math.min(blockSize, mw - bx);
        const bh = Math.min(blockSize, mh - by);
        const sx = Math.min(mw - 1, bx + (bw >> 1));
        const sy = Math.min(mh - 1, by + (bh >> 1));
        const idx = (sy * mw + sx) * 4;
        const jitter = ((bx + by + Math.floor(t * 6)) % 3 - 1) * 6;
        const r = Math.max(0, Math.min(255, data[idx] + jitter));
        const g = Math.max(0, Math.min(255, data[idx + 1] + jitter));
        const b = Math.max(0, Math.min(255, data[idx + 2] + jitter));
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(rx + bx, ry + by, bw + 0.5, bh + 0.5);
      }
    }
    ctx.restore();
  } catch {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#111';
    ctx.fillRect(rx, ry, mw, mh);
    ctx.restore();
  }
}
