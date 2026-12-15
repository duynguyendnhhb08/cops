import {
  ActorPose,
  ActorType,
  BackgroundPreset,
  CameraShotPreset,
  HeroSubject,
  MapPreset,
  ProjectData,
  Scene,
  StoryActor,
  WeatherAtmosphere,
} from '../types';

export interface StoryGeneratorOptions {
  storyText: string;
  customTitle?: string;
  watermarkText: string;
  includeHook: boolean;
  includeSubtitles: boolean;
  includeCensor: boolean;
  geminiApiKey?: string;
}

export interface GenerationSummary {
  mode: 'local_smart' | 'gemini_ai';
  detectedTitle: string;
  detectedCountry: string;
  detectedCreature: HeroSubject;
  sceneCount: number;
  totalDuration: number;
  notes: string[];
}

export interface SampleStory {
  id: string;
  label: string;
  emoji: string;
  text: string;
}

export const SAMPLE_STORIES: SampleStory[] = [
  {
    id: 'tiger-storm-india',
    label: 'Hổ dữ đêm bão & Trực thăng (Ấn Độ)',
    emoji: '🐯',
    text: `Ở Ấn Độ, một người phụ nữ đi bộ qua khu làng yên bình vào buổi chiều. Khi cô bước vào rừng sâu đầy sương mù, cô bỗng nghe tiếng động lạ và dừng lại nhìn quanh. Bất ngờ một con hổ dữ lao ra tấn công dữ dội trong tiếng gầm kinh hoàng. Dân làng cầm búa và giáo chạy vào rừng giải cứu nhưng bị con hổ gầm đuổi phải bỏ chạy qua cây cầu gỗ trên núi. Đêm đó trời đổ mưa bão sấm sét, người dân phải trốn trong nhà gỗ trong khi con hổ rình rập bên ngoài. Sáng hôm sau trực thăng cứu hộ và cảnh sát soi đèn tìm kiếm rồi đội thợ săn mang súng trường bắn hạ con hổ.`,
  },
  {
    id: 'shark-ocean-usa',
    label: 'Cá mập khổng lồ ngoài biển (Mỹ)',
    emoji: '🦈',
    text: `Tại Mỹ, một người đàn ông chèo thuyền ra biển khơi câu cá giữa trời nắng đẹp. Bất ngờ mặt nước động mạnh và một con cá mập khổng lồ trồi lên tiếp cận chiếc thuyền. Con cá mập há hàm lao tới tấn công dữ dội làm nước biển nhuộm đỏ. Nạn nhân hoảng loạn bơi chạy trốn khỏi hàm cá mập trong cơn hoảng sợ. Cuối cùng trực thăng cứu hộ bay tới chiếu đèn và đội tuần tra mang súng bắn đuổi hạ gục con cá mập.`,
  },
  {
    id: 'wolf-night-russia',
    label: 'Đàn sói đêm trên phố & Đường rừng (Nga)',
    emoji: '🐺',
    text: `Ở Nga, một chiếc ô tô đang chạy trên con đường rừng ban đêm đầy sương mù thì bỗng dừng lại vì một con sói dữ đứng chắn phía trước. Tài xế xuống xe và bị con sói bất ngờ lao vào tấn công dữ dội. Anh cố gắng bỏ chạy vào con hẻm phố đêm dưới ánh đèn đường mờ ảo. Người dân đốt lửa xua đuổi đàn sói trong đêm tối. Cuối cùng cảnh sát mang súng trường tới nổ súng tiêu diệt con sói điên.`,
  },
  {
    id: 'croc-vietnam',
    label: 'Cá sấu khổng lồ bờ sông (Việt Nam)',
    emoji: '🐊',
    text: `Tại Việt Nam, một người phụ nữ xách giỏ ra bờ sông giặt quần áo bên chiếc thuyền gỗ. Bỗng mặt nước gợn sóng và một con cá sấu khổng lồ từ từ trồi lên. Con cá sấu bất ngờ lao lên bờ tấn công dữ dội. Hai người dân làng cầm búa và giáo chạy ra cứu nhưng phải bỏ chạy tán loạn. Đêm hôm sau lực lượng kiểm lâm mang súng trường phục kích bên bờ sông và nổ súng hạ gục con cá sấu.`,
  },
  {
    id: 'elephant-indo',
    label: 'Voi nổi giận báo thù (Indonesia)',
    emoji: '🐘',
    text: `Ở Indonesia, một phụ nữ xách giỏ ra bờ sông giặt đồ bên chiếc thuyền gỗ. Một con voi nổi giận tiến lại và tấn công cô dữ dội. Dân làng cầm búa và giáo chạy tới đuổi đánh nhưng bị nó quay lại dọa phải bỏ chạy. Đến ngày đám tang trên vách đá nghĩa trang, con voi quay lại khiến người đào huyệt và thân nhân chạy tán loạn, rồi giẫm vỡ quan tài làm nứt vách đá. Cuối cùng, hai con voi xuất hiện ở bờ sông và bị nhóm thợ săn cầm súng bắn hạ.`,
  },
];

const CAMERA_LABELS: Record<CameraShotPreset, string> = {
  wide: 'Toàn cảnh (Wide)',
  push_in: 'Zoom tiến (Push-In)',
  pull_out: 'Zoom lùi (Pull-Out)',
  pan_right: 'Lia phải (Pan →)',
  pan_left: 'Lia trái (Pan ←)',
  close_up: 'Cận cảnh (Close-Up)',
  dutch_tilt: 'Góc nghiêng kịch tính (Dutch Tilt)',
  impact_shake: 'Rung chấn cận cảnh (Impact Shake)',
};

const BG_LABELS: Record<BackgroundPreset, string> = {
  riverbank: 'Bờ sông',
  cliff_graveyard: 'Nghĩa trang vách đá',
  jungle_village: 'Đường rừng',
  night_road: 'Đường đêm',
  village_square: 'Ngôi làng',
  deep_forest: 'Rừng sâu',
  ocean_boat: 'Biển khơi',
  mountain_bridge: 'Cầu treo núi',
  city_alley: 'Phố đêm / Hẻm',
  indoor_house: 'Trong nhà gỗ',
  custom: 'Ảnh nền riêng',
};

function stripAccents(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

function hasAny(normText: string, keywords: string[]): boolean {
  return keywords.some((kw) => normText.includes(kw));
}

function detectCountry(norm: string): {
  name: string;
  preset: MapPreset;
  pinX: number;
  pinY: number;
} {
  if (hasAny(norm, ['viet nam', 'vietnam', 'sai gon', 'ha noi', 'mekong', 'mien tay', 'tay nguyen', 'ca mau'])) {
    return { name: 'VIETNAM', preset: 'vietnam', pinX: 0.51, pinY: 0.52 };
  }
  if (hasAny(norm, ['an do', 'india', 'bengal', 'mumbai', 'delhi'])) {
    return { name: 'INDIA', preset: 'india', pinX: 0.52, pinY: 0.46 };
  }
  if (hasAny(norm, ['thai lan', 'thailand', 'bangkok'])) {
    return { name: 'THAILAND', preset: 'thailand', pinX: 0.48, pinY: 0.44 };
  }
  if (hasAny(norm, ['my', 'hoa ky', 'usa', 'america', 'alaska', 'texas', 'california', 'florida'])) {
    return { name: 'USA', preset: 'usa', pinX: 0.42, pinY: 0.44 };
  }
  if (hasAny(norm, ['brazil', 'braxin', 'amazon'])) {
    return { name: 'BRAZIL', preset: 'brazil', pinX: 0.52, pinY: 0.46 };
  }
  if (hasAny(norm, ['nga', 'russia', 'siberia'])) {
    return { name: 'RUSSIA', preset: 'russia', pinX: 0.56, pinY: 0.42 };
  }
  if (hasAny(norm, ['trung quoc', 'china', 'van nam', 'yunnan'])) {
    return { name: 'CHINA', preset: 'china', pinX: 0.58, pinY: 0.48 };
  }
  if (hasAny(norm, ['chau phi', 'africa', 'kenya', 'nam phi', 'congo', 'tanzania'])) {
    return { name: 'AFRICA', preset: 'africa', pinX: 0.54, pinY: 0.50 };
  }
  return { name: 'INDONESIA', preset: 'indonesia', pinX: 0.39, pinY: 0.46 };
}

function detectCreature(norm: string): {
  subject: HeroSubject;
  actorType: ActorType;
  defaultTitle: string;
  label: string;
} {
  if (hasAny(norm, ['ca map', 'shark', 'jaws'])) {
    return { subject: 'shark', actorType: 'shark', defaultTitle: 'GIANT SHARK', label: 'Shark' };
  }
  if (hasAny(norm, ['ca sau', 'crocodile', 'alligator', 'croc'])) {
    return {
      subject: 'crocodile',
      actorType: 'crocodile',
      defaultTitle: 'GIANT CROCODILE',
      label: 'Crocodile',
    };
  }
  if (hasAny(norm, ['con soi', 'dan soi', 'cho soi', 'bay soi', 'soi du', 'soi dien', 'wolf', 'wolves'])) {
    return { subject: 'wolf', actorType: 'wolf', defaultTitle: 'WILD WOLF', label: 'Wolf' };
  }
  if (hasAny(norm, ['con ho', 'ho du', 'ho vang', 'con cop', 'su tu', 'con bao', 'bao gam', 'tiger', 'lion', 'leopard'])) {
    return { subject: 'tiger', actorType: 'tiger', defaultTitle: 'ANGRY TIGER', label: 'Tiger' };
  }
  if (hasAny(norm, ['gau', 'bear', 'grizzly'])) {
    return { subject: 'bear', actorType: 'bear', defaultTitle: 'ANGRY BEAR', label: 'Bear' };
  }
  if (hasAny(norm, ['tran', 'ran ', 'con ran', 'anaconda', 'python', 'snake', 'cobra'])) {
    return {
      subject: 'snake',
      actorType: 'snake',
      defaultTitle: 'GIANT PYTHON',
      label: 'Giant Python',
    };
  }
  if (hasAny(norm, ['voi', 'elephant'])) {
    return {
      subject: 'elephant',
      actorType: 'elephant',
      defaultTitle: 'ANGRY ELEPHANT',
      label: 'Elephant',
    };
  }
  return { subject: 'tiger', actorType: 'tiger', defaultTitle: 'TRUE STORY', label: 'Beast' };
}

function detectBackgroundForBeat(
  norm: string,
  prevBg: BackgroundPreset,
  creature: HeroSubject
): BackgroundPreset {
  if (hasAny(norm, ['dam tang', 'nghia trang', 'vach da', 'quan tai', 'chon', 'dao huyet', 'funeral', 'grave', 'cliff'])) {
    return 'cliff_graveyard';
  }
  if (hasAny(norm, ['trong nha', 'tron trong nha', 'can nha', 'nha go', 'cua so', 'cua chinh', 'indoor', 'inside house', 'cabin', 'bedroom'])) {
    return 'indoor_house';
  }
  if (hasAny(norm, ['cau go', 'cau treo', 'cay cau', 'hem nui', 'vuc sau', 'bridge', 'canyon', 'mountain'])) {
    return 'mountain_bridge';
  }
  if (hasAny(norm, ['bien', 'dai duong', 'ngoai khoi', 'bai bien', 'cau ca', 'ocean', 'sea', 'beach'])) {
    return 'ocean_boat';
  }
  if (hasAny(norm, ['pho dem', 'con hem', 'thanh pho', 'duong pho', 'den duong', 'city', 'alley', 'street', 'town'])) {
    return 'city_alley';
  }
  if (hasAny(norm, ['o to', 'xe hoi', 'xe tai', 'duong dem', 'duong rung ban dem', 'cao toc', 'tai xe', 'night road', 'car', 'highway', 'driving'])) {
    return 'night_road';
  }
  if (hasAny(norm, ['rung sau', 'rung ram', 'trong rung', 'deep forest', 'dark forest', 'woods'])) {
    return 'deep_forest';
  }
  if (hasAny(norm, ['bo song', 'song ', 'suoi', 'giat', 'thuyen', 'river', 'stream', 'wash'])) {
    return 'riverbank';
  }
  if (hasAny(norm, ['ngoi lang', 'khu lang', 'lang que', 'san lang', 'village', 'farm'])) {
    return 'village_square';
  }
  if (hasAny(norm, ['duong mon', 'rung', 'jungle', 'trail'])) {
    return 'jungle_village';
  }
  // Keep previous location continuity if sentence doesn't mention a new place
  if (prevBg) return prevBg;
  if (creature === 'shark') return 'ocean_boat';
  if (creature === 'crocodile') return 'riverbank';
  return 'jungle_village';
}

function detectWeatherForBeat(norm: string): WeatherAtmosphere {
  if (hasAny(norm, ['sam set', 'mua bao', 'giong bao', 'con bao', 'storm', 'lightning', 'thunder'])) {
    return 'storm';
  }
  if (hasAny(norm, ['troi mua', 'con mua', 'mua lon', 'mua tam ta', 'rain', 'drizzle'])) {
    return 'rain';
  }
  if (hasAny(norm, ['dot lua', 'ngon lua', 'chay rung', 'chay nha', 'boc chay', 'dam chay', 'lua chay', 'cam duoc', 'fire', 'flame', 'torch'])) {
    return 'fire_glow';
  }
  if (hasAny(norm, ['suong mu', 'mo ao', 'am u', 'bi an', 'fog', 'mist'])) {
    return 'fog';
  }
  if (hasAny(norm, ['nhuom do', 'dam mau', 'kinh hoang', 'vung mau', 'blood', 'horror'])) {
    return 'blood_vignette';
  }
  return 'none';
}

function getGroundY(bg: BackgroundPreset): number {
  switch (bg) {
    case 'riverbank':
      return 0.58;
    case 'cliff_graveyard':
      return 0.585;
    case 'ocean_boat':
      return 0.62;
    case 'mountain_bridge':
      return 0.685;
    case 'indoor_house':
      return 0.76;
    case 'village_square':
      return 0.72;
    case 'night_road':
      return 0.76;
    case 'city_alley':
      return 0.76;
    default:
      return 0.73;
  }
}

function splitStoryBeats(raw: string): string[] {
  const sentences = raw
    .split(/(?:\r?\n)+|(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 4);

  if (sentences.length <= 7) return sentences;

  // Merge excess very short sentences into ~7 crisp cinematic beats
  const merged: string[] = [];
  const step = Math.ceil(sentences.length / 7);
  for (let i = 0; i < sentences.length; i += step) {
    merged.push(sentences.slice(i, i + step).join(' '));
  }
  return merged;
}

function getCreaturePoses(actorType: ActorType): {
  walk: ActorPose;
  attack: ActorPose;
  fall: ActorPose;
} {
  if (actorType === 'elephant') {
    return { walk: 'elephant_walk', attack: 'elephant_rear', fall: 'elephant_fall' };
  }
  return { walk: 'animal_walk', attack: 'animal_attack', fall: 'animal_fall' };
}

type BeatArchetype =
  | 'funeral_cliff'
  | 'rescue_helicopter'
  | 'standoff_shootout'
  | 'water_attack'
  | 'vehicle_encounter'
  | 'hiding_shelter'
  | 'villagers_fight'
  | 'fire_defense'
  | 'chase_escape'
  | 'ambush_attack'
  | 'discovery_suspense'
  | 'routine_travel';

function classifyBeat(
  norm: string,
  index: number,
  total: number,
  bg: BackgroundPreset,
  creature: HeroSubject
): BeatArchetype {
  if (hasAny(norm, ['dam tang', 'nghia trang', 'quan tai', 'vach da', 'dao huyet', 'funeral', 'grave', 'coffin'])) {
    return 'funeral_cliff';
  }
  if (hasAny(norm, ['truc thang', 'cuu ho', 'helicopter', 'chopper', 'searchlight'])) {
    return hasAny(norm, ['sung', 'ban ', 'ha guc', 'tieu diet', 'shoot', 'rifle'])
      ? 'standoff_shootout'
      : 'rescue_helicopter';
  }
  if (hasAny(norm, ['sung', 'ban ', 'tho san', 'tieu diet', 'ha guc', 'phuc kich', 'hunter', 'shoot', 'rifle', 'gun'])) {
    return 'standoff_shootout';
  }
  if (hasAny(norm, ['dot lua', 'ngon lua', 'chay rung', 'boc chay', 'dam chay', 'cam duoc', 'fire', 'flame', 'torch'])) {
    return 'fire_defense';
  }
  if (bg === 'indoor_house' || hasAny(norm, ['tron trong nha', 'an nap', 'khoa cua', 'rinh rap ben ngoai', 'hiding', 'locked inside'])) {
    return 'hiding_shelter';
  }
  if (hasAny(norm, ['dan lang', 'bua', 'giao', 'gay', 'duoi danh', 'giai cuu', 'chong tra', 'villager', 'spear', 'hammer', 'rescue'])) {
    return 'villagers_fight';
  }
  if (hasAny(norm, ['o to', 'xe hoi', 'xe tai', 'tai xe', 'lai xe', 'car', 'truck', 'driving', 'brake'])) {
    return 'vehicle_encounter';
  }
  if (hasAny(norm, ['bo chay', 'chay tron', 'thao chay', 'truy duoi', 'boi chay', 'flee', 'escape', 'chase', 'running away'])) {
    return 'chase_escape';
  }
  if (
    (bg === 'ocean_boat' || creature === 'shark') &&
    hasAny(norm, ['tan cong', 'lao toi', 'can ', 'ha ham', 'attack', 'bite', 'lunge'])
  ) {
    return 'water_attack';
  }
  if (hasAny(norm, ['tan cong', 'lao ra', 'lao toi', 'can ', 'gam ', 'nhuom do', 'giet', 'vo ', 'attack', 'ambush', 'bite', 'mauled', 'strike'])) {
    return 'ambush_attack';
  }
  if (hasAny(norm, ['bat ngo', 'nghe tieng', 'bong ', 'phat hien', 'troi len', 'xuat hien', 'nhin quanh', 'tien lai', 'suddenly', 'heard', 'spotted', 'shadow', 'emerged'])) {
    return 'discovery_suspense';
  }
  if (index === total - 1 && total > 2) {
    return 'standoff_shootout';
  }
  return index === 0 ? 'routine_travel' : 'discovery_suspense';
}

function pickDiverseCamera(
  archetype: BeatArchetype,
  prevCam: CameraShotPreset | null,
  beatIndex: number
): { preset: CameraShotPreset; focusX: number; focusY: number; shake: number } {
  const candidates: Record<
    BeatArchetype,
    { preset: CameraShotPreset; focusX: number; focusY: number; shake: number }[]
  > = {
    routine_travel: [
      { preset: 'wide', focusX: 0.5, focusY: 0.58, shake: 0 },
      { preset: 'pan_left', focusX: 0.5, focusY: 0.6, shake: 0 },
      { preset: 'pull_out', focusX: 0.55, focusY: 0.6, shake: 0 },
    ],
    discovery_suspense: [
      { preset: 'push_in', focusX: 0.55, focusY: 0.58, shake: 0 },
      { preset: 'dutch_tilt', focusX: 0.45, focusY: 0.58, shake: 0.1 },
      { preset: 'close_up', focusX: 0.58, focusY: 0.56, shake: 0 },
    ],
    ambush_attack: [
      { preset: 'impact_shake', focusX: 0.52, focusY: 0.58, shake: 0.85 },
      { preset: 'close_up', focusX: 0.52, focusY: 0.58, shake: 0.65 },
      { preset: 'dutch_tilt', focusX: 0.5, focusY: 0.58, shake: 0.7 },
    ],
    water_attack: [
      { preset: 'impact_shake', focusX: 0.5, focusY: 0.62, shake: 0.8 },
      { preset: 'close_up', focusX: 0.52, focusY: 0.6, shake: 0.55 },
    ],
    chase_escape: [
      { preset: 'pan_right', focusX: 0.55, focusY: 0.66, shake: 0.25 },
      { preset: 'pan_left', focusX: 0.45, focusY: 0.66, shake: 0.25 },
      { preset: 'dutch_tilt', focusX: 0.5, focusY: 0.66, shake: 0.3 },
    ],
    villagers_fight: [
      { preset: 'wide', focusX: 0.5, focusY: 0.64, shake: 0.35 },
      { preset: 'pull_out', focusX: 0.5, focusY: 0.64, shake: 0.3 },
    ],
    hiding_shelter: [
      { preset: 'dutch_tilt', focusX: 0.38, focusY: 0.5, shake: 0.15 },
      { preset: 'push_in', focusX: 0.38, focusY: 0.48, shake: 0.1 },
    ],
    vehicle_encounter: [
      { preset: 'pan_right', focusX: 0.52, focusY: 0.72, shake: 0.2 },
      { preset: 'push_in', focusX: 0.68, focusY: 0.72, shake: 0.25 },
    ],
    fire_defense: [
      { preset: 'push_in', focusX: 0.5, focusY: 0.68, shake: 0.2 },
      { preset: 'dutch_tilt', focusX: 0.5, focusY: 0.68, shake: 0.2 },
    ],
    funeral_cliff: [
      { preset: 'wide', focusX: 0.52, focusY: 0.58, shake: 0.2 },
      { preset: 'pull_out', focusX: 0.58, focusY: 0.62, shake: 0.25 },
    ],
    rescue_helicopter: [
      { preset: 'pull_out', focusX: 0.5, focusY: 0.45, shake: 0.15 },
      { preset: 'pan_right', focusX: 0.5, focusY: 0.5, shake: 0.15 },
    ],
    standoff_shootout: [
      { preset: 'pull_out', focusX: 0.45, focusY: 0.62, shake: 0.45 },
      { preset: 'wide', focusX: 0.5, focusY: 0.62, shake: 0.4 },
      { preset: 'impact_shake', focusX: 0.46, focusY: 0.6, shake: 0.5 },
    ],
  };

  const list = candidates[archetype];
  // Never pick the exact same camera preset twice in a row!
  const nonRepeat = list.find((c) => c.preset !== prevCam);
  return nonRepeat || list[beatIndex % list.length];
}

function buildBeatScene(params: {
  sceneIndex: number;
  beatIndex: number;
  sentence: string;
  norm: string;
  archetype: BeatArchetype;
  bg: BackgroundPreset;
  weather: WeatherAtmosphere;
  camera: { preset: CameraShotPreset; focusX: number; focusY: number; shake: number };
  creature: { subject: HeroSubject; actorType: ActorType; label: string };
  defaultVictim: ActorType;
  includeSubtitles: boolean;
  includeCensor: boolean;
}): Scene {
  const {
    sceneIndex,
    beatIndex,
    sentence,
    norm,
    archetype,
    bg,
    weather,
    camera,
    creature,
    defaultVictim,
    includeSubtitles,
    includeCensor,
  } = params;

  const idPrefix = `b${beatIndex}`;
  const poses = getCreaturePoses(creature.actorType);
  const gy = getGroundY(bg);
  const cScale =
    creature.actorType === 'elephant'
      ? 1.05
      : creature.actorType === 'bear'
      ? 1.05
      : creature.actorType === 'shark'
      ? 1.15
      : 1.1;

  // Detect per-beat victim type (child, woman, man, police)
  const beatVictim: ActorType = hasAny(norm, ['em be', 'dua tre', 'cau be', 'be gai', 'hoc sinh', 'child', 'kid', 'boy'])
    ? 'child'
    : hasAny(norm, ['phu nu', 'co gai', 'co ', 'ba ', 'woman', 'girl', 'lady'])
    ? 'woman'
    : hasAny(norm, ['canh sat', 'kiem lam', 'police', 'officer', 'ranger'])
    ? 'police'
    : hasAny(norm, ['dan ong', 'anh ', 'tai xe', 'nguoi cha', 'man', 'driver'])
    ? 'man'
    : defaultVictim;

  const hasHeli = hasAny(norm, ['truc thang', 'cuu ho', 'helicopter', 'chopper']);
  const hasTwoCreatures = hasAny(norm, ['hai con', '2 con', 'dan ', 'cap ', 'two ', 'pack']);
  const actors: StoryActor[] = [];
  let duration = 6.5;

  // Ambient scene props matching background
  if (bg === 'riverbank' || bg === 'ocean_boat') {
    actors.push({
      id: `${idPrefix}-boat`,
      name: 'Wooden Boat',
      type: 'boat',
      pose: 'idle',
      startTime: 0,
      endTime: 16,
      startX: bg === 'ocean_boat' ? 0.56 : 0.54,
      startY: bg === 'ocean_boat' ? 0.61 : 0.46,
      endX: bg === 'ocean_boat' ? 0.52 : 0.54,
      endY: bg === 'ocean_boat' ? 0.62 : 0.46,
      startScale: bg === 'ocean_boat' ? 1.15 : 1.0,
      endScale: bg === 'ocean_boat' ? 1.15 : 1.0,
      startRotation: bg === 'ocean_boat' ? -3 : 0,
      endRotation: bg === 'ocean_boat' ? 4 : 0,
      flipX: false,
      easing: 'easeInOut',
      opacity: 1,
      zIndex: 2,
    });
  }

  switch (archetype) {
    case 'routine_travel': {
      duration = 5.5;
      actors.push({
        id: `${idPrefix}-v`,
        name: 'Protagonist',
        type: beatVictim,
        pose: bg === 'ocean_boat' ? 'idle' : 'walk',
        carryBasket: beatVictim === 'woman' && bg === 'riverbank',
        startTime: 0,
        endTime: duration,
        startX: bg === 'ocean_boat' ? 0.56 : 0.92,
        startY: bg === 'ocean_boat' ? 0.59 : gy,
        endX: bg === 'ocean_boat' ? 0.52 : 0.44,
        endY: bg === 'ocean_boat' ? 0.60 : gy,
        startScale: 0.88,
        endScale: 0.88,
        startRotation: 0,
        endRotation: 0,
        flipX: beatVictim !== 'woman' && bg !== 'ocean_boat',
        easing: 'easeOut',
        opacity: 1,
        zIndex: 5,
      });
      break;
    }

    case 'discovery_suspense': {
      duration = 6.0;
      actors.push(
        {
          id: `${idPrefix}-v`,
          name: 'Victim Sensing Danger',
          type: beatVictim,
          pose: beatVictim === 'woman' && bg === 'riverbank' ? 'kneel' : 'idle',
          startTime: 0,
          endTime: duration,
          startX: 0.60,
          startY: gy,
          endX: 0.60,
          endY: gy,
          startScale: 0.86,
          endScale: 0.86,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 5,
        },
        {
          id: `${idPrefix}-q`,
          name: 'Question Mark (?)',
          type: 'question_mark',
          pose: 'idle',
          startTime: 0.9,
          endTime: duration,
          startX: 0.60,
          startY: gy - 0.16,
          endX: 0.60,
          endY: gy - 0.16,
          startScale: 0.88,
          endScale: 0.88,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 12,
        },
        {
          id: `${idPrefix}-b`,
          name: `${creature.label} Creeps In`,
          type: creature.actorType,
          pose: poses.walk,
          collarColor: creature.actorType === 'elephant' ? '#b3e5fc' : undefined,
          startTime: 1.5,
          endTime: duration,
          startX: -0.22,
          startY: gy + 0.02,
          endX: 0.28,
          endY: gy + 0.02,
          startScale: cScale,
          endScale: cScale,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 6,
        }
      );
      break;
    }

    case 'ambush_attack':
    case 'water_attack': {
      duration = 7.5;
      actors.push(
        {
          id: `${idPrefix}-b`,
          name: `${creature.label} Attacks`,
          type: creature.actorType,
          pose: poses.attack,
          collarColor: creature.actorType === 'elephant' ? '#b3e5fc' : undefined,
          startTime: 0,
          endTime: duration,
          startX: 0.26,
          startY: gy + 0.02,
          endX: 0.44,
          endY: gy + 0.02,
          startScale: cScale * 1.1,
          endScale: cScale * 1.15,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 7,
        },
        {
          id: `${idPrefix}-roar`,
          name: 'Roar Soundwaves',
          type: 'roar_waves',
          pose: 'idle',
          startTime: 0.2,
          endTime: 3.5,
          startX: 0.52,
          startY: gy - 0.09,
          endX: 0.56,
          endY: gy - 0.09,
          startScale: 0.9,
          endScale: 1.1,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 0.9,
          zIndex: 11,
        },
        {
          id: `${idPrefix}-warn`,
          name: 'Danger Alert (!)',
          type: 'warning_mark',
          pose: 'idle',
          startTime: 0.1,
          endTime: 2.0,
          startX: 0.64,
          startY: gy - 0.18,
          endX: 0.64,
          endY: gy - 0.18,
          startScale: 0.85,
          endScale: 0.85,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 12,
        },
        {
          id: `${idPrefix}-vfall`,
          name: 'Victim Knocked Down',
          type: beatVictim,
          pose: 'fallen',
          startTime: 0.4,
          endTime: duration,
          startX: 0.60,
          startY: gy + 0.02,
          endX: 0.64,
          endY: gy + 0.04,
          startScale: 0.84,
          endScale: 0.84,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 5,
        }
      );

      if (includeCensor) {
        actors.push(
          {
            id: `${idPrefix}-blood`,
            name: 'Blood Pool',
            type: 'blood_pool',
            pose: 'idle',
            startTime: 1.2,
            endTime: duration,
            startX: 0.61,
            startY: gy + 0.04,
            endX: 0.61,
            endY: gy + 0.04,
            startScale: 0.65,
            endScale: 1.35,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'easeOut',
            opacity: 0.92,
            zIndex: 4,
          },
          {
            id: `${idPrefix}-censor`,
            name: 'Censor Mosaic Box',
            type: 'censor_mosaic',
            pose: 'idle',
            startTime: 0.9,
            endTime: duration,
            startX: 0.61,
            startY: gy - 0.01,
            endX: 0.61,
            endY: gy - 0.01,
            startScale: 1.0,
            endScale: 1.0,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'linear',
            opacity: 1,
            zIndex: 9,
            mosaicWidth: 0.38,
            mosaicHeight: 0.16,
            mosaicBlockSize: 30,
          }
        );
      }
      break;
    }

    case 'villagers_fight': {
      duration = 8.5;
      actors.push(
        {
          id: `${idPrefix}-b1`,
          name: `${creature.label} Confronted`,
          type: creature.actorType,
          pose: poses.attack,
          collarColor: creature.actorType === 'elephant' ? '#b3e5fc' : undefined,
          startTime: 0,
          endTime: 4.6,
          startX: 0.45,
          startY: gy,
          endX: 0.47,
          endY: gy,
          startScale: cScale,
          endScale: cScale,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 6,
        },
        {
          id: `${idPrefix}-b2`,
          name: `${creature.label} Charges Back`,
          type: creature.actorType,
          pose: poses.walk,
          collarColor: creature.actorType === 'elephant' ? '#b3e5fc' : undefined,
          startTime: 4.6,
          endTime: duration,
          startX: 0.47,
          startY: gy + 0.04,
          endX: 0.54,
          endY: gy + 0.06,
          startScale: cScale * 1.1,
          endScale: cScale * 1.15,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'easeInOut',
          opacity: 1,
          zIndex: 8,
        },
        {
          id: `${idPrefix}-v1`,
          name: 'Villager (Hammer)',
          type: 'man',
          pose: 'hammer_attack',
          startTime: 0.2,
          endTime: 4.8,
          startX: 0.02,
          startY: gy + 0.10,
          endX: 0.24,
          endY: gy + 0.10,
          startScale: 0.94,
          endScale: 0.94,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 10,
        },
        {
          id: `${idPrefix}-v2`,
          name: 'Villager (Spear)',
          type: 'man',
          pose: 'spear_attack',
          startTime: 0.6,
          endTime: 5.0,
          startX: 0.98,
          startY: gy + 0.10,
          endX: 0.72,
          endY: gy + 0.10,
          startScale: 0.94,
          endScale: 0.94,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 10,
        },
        {
          id: `${idPrefix}-v1r`,
          name: 'Villager 1 Flees',
          type: 'man',
          pose: 'run',
          startTime: 4.8,
          endTime: 7.4,
          startX: 0.24,
          startY: gy + 0.10,
          endX: -0.18,
          endY: gy + 0.11,
          startScale: 0.94,
          endScale: 0.94,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'easeIn',
          opacity: 1,
          zIndex: 10,
        },
        {
          id: `${idPrefix}-v2r`,
          name: 'Villager 2 Flees',
          type: 'man',
          pose: 'run',
          startTime: 5.0,
          endTime: 7.6,
          startX: 0.72,
          startY: gy + 0.10,
          endX: 1.18,
          endY: gy + 0.11,
          startScale: 0.94,
          endScale: 0.94,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeIn',
          opacity: 1,
          zIndex: 10,
        }
      );
      break;
    }

    case 'chase_escape': {
      duration = 6.2;
      actors.push(
        {
          id: `${idPrefix}-run`,
          name: 'Victim Sprinting',
          type: beatVictim,
          pose: 'run',
          startTime: 0,
          endTime: duration,
          startX: 0.28,
          startY: gy,
          endX: 0.98,
          endY: gy,
          startScale: 0.88,
          endScale: 0.88,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 6,
        },
        {
          id: `${idPrefix}-shock`,
          name: 'Panic Shock Lines',
          type: 'shock_lines',
          pose: 'idle',
          startTime: 0.2,
          endTime: 4.5,
          startX: 0.30,
          startY: gy - 0.16,
          endX: 0.80,
          endY: gy - 0.16,
          startScale: 0.75,
          endScale: 0.75,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 11,
        },
        {
          id: `${idPrefix}-chase`,
          name: `${creature.label} Chasing`,
          type: creature.actorType,
          pose: poses.walk,
          startTime: 0.3,
          endTime: duration,
          startX: -0.18,
          startY: gy + 0.01,
          endX: 0.68,
          endY: gy + 0.01,
          startScale: cScale,
          endScale: cScale,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeIn',
          opacity: 1,
          zIndex: 7,
        }
      );
      break;
    }

    case 'hiding_shelter': {
      duration = 6.5;
      actors.push(
        {
          id: `${idPrefix}-hide`,
          name: 'Hiding Indoors',
          type: beatVictim,
          pose: 'mourn',
          startTime: 0,
          endTime: duration,
          startX: 0.62,
          startY: gy,
          endX: 0.64,
          endY: gy,
          startScale: 0.92,
          endScale: 0.92,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'linear',
          opacity: 1,
          zIndex: 6,
        },
        {
          id: `${idPrefix}-shock`,
          name: 'Fear Marks',
          type: 'shock_lines',
          pose: 'idle',
          startTime: 1.5,
          endTime: 5.5,
          startX: 0.62,
          startY: gy - 0.18,
          endX: 0.62,
          endY: gy - 0.18,
          startScale: 0.85,
          endScale: 0.85,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 10,
        },
        {
          id: `${idPrefix}-stalk`,
          name: `${creature.label} Outside Window`,
          type: creature.actorType,
          pose: poses.attack,
          startTime: 1.2,
          endTime: duration,
          startX: 0.22,
          startY: 0.46,
          endX: 0.38,
          endY: 0.46,
          startScale: 0.68,
          endScale: 0.78,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 0.82,
          zIndex: 4,
        }
      );
      break;
    }

    case 'vehicle_encounter': {
      duration = 7.0;
      actors.push(
        {
          id: `${idPrefix}-car1`,
          name: 'Car Driving & Braking',
          type: 'car',
          pose: 'idle',
          startTime: 0,
          endTime: 3.4,
          startX: -0.25,
          startY: gy + 0.01,
          endX: 0.34,
          endY: gy + 0.01,
          startScale: 0.85,
          endScale: 0.85,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 5,
        },
        {
          id: `${idPrefix}-car2`,
          name: 'Car Stopped',
          type: 'car',
          pose: 'idle',
          startTime: 3.4,
          endTime: duration,
          startX: 0.34,
          startY: gy + 0.01,
          endX: 0.34,
          endY: gy + 0.01,
          startScale: 0.85,
          endScale: 0.85,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 5,
        },
        {
          id: `${idPrefix}-b`,
          name: `${creature.label} Blocks Road`,
          type: creature.actorType,
          pose: poses.attack,
          startTime: 1.6,
          endTime: duration,
          startX: 1.12,
          startY: gy,
          endX: 0.76,
          endY: gy,
          startScale: cScale * 0.96,
          endScale: cScale * 1.02,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 7,
        },
        {
          id: `${idPrefix}-warn`,
          name: 'Alert (!)',
          type: 'warning_mark',
          pose: 'idle',
          startTime: 2.4,
          endTime: 5.5,
          startX: 0.36,
          startY: gy - 0.16,
          endX: 0.36,
          endY: gy - 0.16,
          startScale: 0.85,
          endScale: 0.85,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 11,
        }
      );
      break;
    }

    case 'fire_defense': {
      duration = 6.5;
      actors.push(
        {
          id: `${idPrefix}-fire`,
          name: 'Bonfire / Flames',
          type: 'fire',
          pose: 'idle',
          startTime: 0,
          endTime: duration,
          startX: 0.48,
          startY: gy + 0.02,
          endX: 0.48,
          endY: gy + 0.02,
          startScale: 1.15,
          endScale: 1.35,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 8,
        },
        {
          id: `${idPrefix}-v1`,
          name: 'Defender 1',
          type: 'man',
          pose: 'spear_attack',
          startTime: 0,
          endTime: duration,
          startX: 0.24,
          startY: gy + 0.02,
          endX: 0.28,
          endY: gy + 0.02,
          startScale: 0.92,
          endScale: 0.92,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'linear',
          opacity: 1,
          zIndex: 6,
        },
        {
          id: `${idPrefix}-b`,
          name: `${creature.label} Backing Off`,
          type: creature.actorType,
          pose: poses.attack,
          startTime: 0.4,
          endTime: duration,
          startX: 0.72,
          startY: gy + 0.02,
          endX: 0.94,
          endY: gy + 0.02,
          startScale: cScale,
          endScale: cScale,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'easeInOut',
          opacity: 1,
          zIndex: 6,
        }
      );
      break;
    }

    case 'funeral_cliff': {
      duration = 11.5;
      actors.push(
        {
          id: `${idPrefix}-tomb`,
          name: 'Tombstone',
          type: 'tombstone',
          pose: 'idle',
          startTime: 0,
          endTime: duration,
          startX: 0.39,
          startY: 0.585,
          endX: 0.39,
          endY: 0.585,
          startScale: 0.9,
          endScale: 0.9,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 3,
        },
        {
          id: `${idPrefix}-cof1`,
          name: 'Coffin (Intact)',
          type: 'coffin',
          pose: 'idle',
          startTime: 0,
          endTime: 4.5,
          startX: 0.64,
          startY: 0.578,
          endX: 0.64,
          endY: 0.578,
          startScale: 0.95,
          endScale: 0.95,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 5,
        },
        {
          id: `${idPrefix}-dig`,
          name: 'Gravedigger',
          type: 'man',
          pose: 'dig',
          startTime: 0,
          endTime: 2.0,
          startX: 0.50,
          startY: 0.58,
          endX: 0.50,
          endY: 0.58,
          startScale: 0.8,
          endScale: 0.8,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 4,
        },
        {
          id: `${idPrefix}-mourn`,
          name: 'Mourners',
          type: 'man',
          pose: 'mourn',
          startTime: 0,
          endTime: 2.1,
          startX: 0.84,
          startY: 0.58,
          endX: 0.84,
          endY: 0.58,
          startScale: 0.82,
          endScale: 0.82,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 4,
        },
        {
          id: `${idPrefix}-flee1`,
          name: 'Mourners Flee',
          type: 'man',
          pose: 'run',
          startTime: 2.0,
          endTime: 4.2,
          startX: 0.52,
          startY: 0.58,
          endX: 1.18,
          endY: 0.58,
          startScale: 0.8,
          endScale: 0.8,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeIn',
          opacity: 1,
          zIndex: 6,
        },
        {
          id: `${idPrefix}-bin`,
          name: `${creature.label} Returns`,
          type: creature.actorType,
          pose: poses.walk,
          collarColor: creature.actorType === 'elephant' ? '#d4e157' : undefined,
          startTime: 0.6,
          endTime: 4.0,
          startX: -0.22,
          startY: 0.585,
          endX: 0.46,
          endY: 0.585,
          startScale: cScale,
          endScale: cScale,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 7,
        },
        {
          id: `${idPrefix}-bsmash`,
          name: `${creature.label} Smashes Coffin`,
          type: creature.actorType,
          pose: poses.attack,
          collarColor: creature.actorType === 'elephant' ? '#d4e157' : undefined,
          startTime: 4.0,
          endTime: 7.4,
          startX: 0.46,
          startY: 0.585,
          endX: 0.52,
          endY: 0.585,
          startScale: cScale * 1.05,
          endScale: cScale * 1.05,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 7,
        },
        {
          id: `${idPrefix}-cof2`,
          name: 'Shattered Coffin',
          type: 'coffin',
          pose: 'coffin_broken',
          startTime: 4.5,
          endTime: duration,
          startX: 0.66,
          startY: 0.582,
          endX: 0.66,
          endY: 0.582,
          startScale: 0.95,
          endScale: 0.95,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 6,
        },
        {
          id: `${idPrefix}-crack`,
          name: 'Cliff Ground Crack',
          type: 'ground_crack',
          pose: 'idle',
          startTime: 4.5,
          endTime: duration,
          startX: 0.66,
          startY: 0.585,
          endX: 0.66,
          endY: 0.585,
          startScale: 1.15,
          endScale: 1.15,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 5,
        },
        {
          id: `${idPrefix}-fall`,
          name: 'Body Falls Off Cliff',
          type: beatVictim,
          pose: 'fallen',
          startTime: 5.2,
          endTime: 8.8,
          startX: 0.62,
          startY: 0.58,
          endX: 0.44,
          endY: 1.08,
          startScale: 0.78,
          endScale: 0.78,
          startRotation: 15,
          endRotation: -95,
          flipX: false,
          easing: 'easeIn',
          opacity: 1,
          zIndex: 8,
        },
        {
          id: `${idPrefix}-bleave`,
          name: `${creature.label} Leaves`,
          type: creature.actorType,
          pose: poses.walk,
          collarColor: creature.actorType === 'elephant' ? '#d4e157' : undefined,
          startTime: 7.4,
          endTime: duration,
          startX: 0.52,
          startY: 0.585,
          endX: -0.25,
          endY: 0.585,
          startScale: cScale,
          endScale: cScale,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'easeInOut',
          opacity: 1,
          zIndex: 7,
        }
      );
      break;
    }

    case 'rescue_helicopter': {
      duration = 6.5;
      actors.push(
        {
          id: `${idPrefix}-heli`,
          name: 'Rescue Helicopter',
          type: 'helicopter',
          pose: 'idle',
          startTime: 0,
          endTime: duration,
          startX: -0.15,
          startY: 0.25,
          endX: 0.62,
          endY: 0.23,
          startScale: 0.95,
          endScale: 1.05,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 10,
        },
        {
          id: `${idPrefix}-pol1`,
          name: 'Officer Searching',
          type: 'police',
          pose: 'flashlight',
          startTime: 0.4,
          endTime: duration,
          startX: 0.16,
          startY: gy + 0.05,
          endX: 0.28,
          endY: gy + 0.05,
          startScale: 0.95,
          endScale: 0.95,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 7,
        },
        {
          id: `${idPrefix}-pol2`,
          name: 'Officer Support',
          type: 'police',
          pose: 'rifle_aim',
          startTime: 0.8,
          endTime: duration,
          startX: 0.88,
          startY: gy + 0.05,
          endX: 0.78,
          endY: gy + 0.05,
          startScale: 0.95,
          endScale: 0.95,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 7,
        }
      );
      break;
    }

    case 'standoff_shootout': {
      duration = 8.5;
      const shooterType: ActorType = hasAny(norm, ['canh sat', 'kiem lam', 'tuan tra', 'police', 'officer', 'ranger'])
        ? 'police'
        : 'man';
      if (hasHeli) {
        actors.push({
          id: `${idPrefix}-heli`,
          name: 'Search Helicopter',
          type: 'helicopter',
          pose: 'idle',
          startTime: 0,
          endTime: duration,
          startX: 0.22,
          startY: 0.22,
          endX: 0.56,
          endY: 0.21,
          startScale: 0.85,
          endScale: 0.92,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeInOut',
          opacity: 1,
          zIndex: 10,
        });
      }
      actors.push(
        {
          id: `${idPrefix}-bs`,
          name: `${creature.label} Cornered`,
          type: creature.actorType,
          pose: poses.attack,
          collarColor: creature.actorType === 'elephant' ? '#ffee58' : undefined,
          startTime: 0,
          endTime: 3.8,
          startX: 0.30,
          startY: gy,
          endX: 0.44,
          endY: gy,
          startScale: cScale,
          endScale: cScale,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 6,
        },
        {
          id: `${idPrefix}-bf`,
          name: `${creature.label} Defeated`,
          type: creature.actorType,
          pose: poses.fall,
          collarColor: creature.actorType === 'elephant' ? '#ffee58' : undefined,
          startTime: 3.8,
          endTime: duration,
          startX: 0.44,
          startY: gy + 0.03,
          endX: 0.44,
          endY: gy + 0.04,
          startScale: cScale,
          endScale: cScale,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 6,
        },
        {
          id: `${idPrefix}-blood`,
          name: 'Blood Pool',
          type: 'blood_pool',
          pose: 'idle',
          startTime: 3.6,
          endTime: duration,
          startX: 0.44,
          startY: gy + 0.04,
          endX: 0.44,
          endY: gy + 0.04,
          startScale: 0.55,
          endScale: 1.5,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 0.9,
          zIndex: 4,
        },
        {
          id: `${idPrefix}-h1`,
          name: 'Shooter Left',
          type: shooterType,
          pose: 'rifle_aim',
          startTime: 0.8,
          endTime: duration,
          startX: -0.08,
          startY: 0.79,
          endX: 0.11,
          endY: 0.79,
          startScale: 1.02,
          endScale: 1.02,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 9,
        },
        {
          id: `${idPrefix}-h2`,
          name: 'Shooter Right 1',
          type: shooterType,
          pose: 'rifle_aim',
          startTime: 0.6,
          endTime: duration,
          startX: 1.08,
          startY: 0.79,
          endX: 0.75,
          endY: 0.79,
          startScale: 1.02,
          endScale: 1.02,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 9,
        },
        {
          id: `${idPrefix}-h3`,
          name: 'Shooter Right 2',
          type: shooterType,
          pose: 'rifle_aim',
          startTime: 1.0,
          endTime: duration,
          startX: 1.15,
          startY: 0.76,
          endX: 0.90,
          endY: 0.76,
          startScale: 0.98,
          endScale: 0.98,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 8,
        },
        {
          id: `${idPrefix}-f1`,
          name: 'Muzzle Flash 1',
          type: 'muzzle_flash',
          pose: 'idle',
          startTime: 1.8,
          endTime: 5.8,
          startX: 0.28,
          startY: 0.69,
          endX: 0.28,
          endY: 0.69,
          startScale: 0.95,
          endScale: 0.95,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 11,
        },
        {
          id: `${idPrefix}-f2`,
          name: 'Muzzle Flash 2',
          type: 'muzzle_flash',
          pose: 'idle',
          startTime: 2.0,
          endTime: 6.0,
          startX: 0.56,
          startY: 0.69,
          endX: 0.56,
          endY: 0.69,
          startScale: 0.9,
          endScale: 0.9,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'linear',
          opacity: 1,
          zIndex: 11,
        }
      );

      if (hasTwoCreatures) {
        actors.push(
          {
            id: `${idPrefix}-b2s`,
            name: `${creature.label} #2`,
            type: creature.actorType,
            pose: poses.walk,
            startTime: 0,
            endTime: 4.9,
            startX: 0.16,
            startY: gy - 0.07,
            endX: 0.34,
            endY: gy - 0.07,
            startScale: cScale * 0.9,
            endScale: cScale * 0.9,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'easeOut',
            opacity: 1,
            zIndex: 5,
          },
          {
            id: `${idPrefix}-b2f`,
            name: `${creature.label} #2 Falls`,
            type: creature.actorType,
            pose: poses.fall,
            startTime: 4.9,
            endTime: duration,
            startX: 0.34,
            startY: gy - 0.04,
            endX: 0.34,
            endY: gy - 0.03,
            startScale: cScale * 0.9,
            endScale: cScale * 0.9,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'easeOut',
            opacity: 1,
            zIndex: 5,
          }
        );
      }
      break;
    }
  }

  return {
    id: `gen-beat-${beatIndex}`,
    name: `${sceneIndex}. ${BG_LABELS[bg]} [${camera.preset.replace('_', ' ').toUpperCase()}]`,
    kind: 'story',
    duration,
    story: {
      background: bg,
      subtitle: includeSubtitles ? sentence : undefined,
      cameraPreset: camera.preset,
      cameraFocusX: camera.focusX,
      cameraFocusY: camera.focusY,
      cameraShake: camera.shake,
      weather,
      cameraZoomStart: 1.0,
      cameraZoomEnd: 1.04,
      actors,
    },
  };
}

/**
 * Sentence-by-sentence cinematic Story-to-Video auto-director:
 * Matches every sentence to its own illustrated location, weather, actors, and diverse camera angle!
 */
export function generateProjectFromStoryLocal(
  opts: StoryGeneratorOptions
): { project: ProjectData; summary: GenerationSummary } {
  const rawText = opts.storyText.trim() || SAMPLE_STORIES[0].text;
  const fullNorm = stripAccents(rawText);
  const beats = splitStoryBeats(rawText);

  const country = detectCountry(fullNorm);
  const creature = detectCreature(fullNorm);
  const detectedTitle = (opts.customTitle?.trim() || creature.defaultTitle).toUpperCase();
  const defaultVictim: ActorType = hasAny(fullNorm, [
    'phu nu', 'co gai', 'ba lao', 'woman', 'girl', 'lady', 'giat',
  ])
    ? 'woman'
    : 'man';

  const scenes: Scene[] = [];
  const notes: string[] = [];

  if (opts.includeHook) {
    scenes.push({
      id: 'gen-hook',
      name: '1. Hook Footage',
      kind: 'hook',
      duration: 3.0,
      hook: {
        mediaType: 'demo_clip',
        heroSubject: creature.subject,
        zoomStart: 1.0,
        zoomEnd: 1.08,
        letterboxHeight: 0.44,
      },
    });
  }

  scenes.push({
    id: 'gen-title',
    name: `${scenes.length + 1}. Title & Loading`,
    kind: 'title',
    duration: 2.2,
    title: {
      title: detectedTitle,
      loadingText: 'Loading...',
      useDemoElephantPhoto: true,
      heroSubject: creature.subject,
      titleColor: '#ffffff',
      barColor: '#ffffff',
    },
  });

  scenes.push({
    id: 'gen-map',
    name: `${scenes.length + 1}. Map — ${country.name}`,
    kind: 'map',
    duration: 2.3,
    map: {
      countryName: country.name,
      mapPreset: country.preset,
      mapColor: '#1a66ff',
      pinX: country.pinX,
      pinY: country.pinY,
      pinColor: '#f44336',
    },
  });

  // Initial environment guess from whole story
  let currentBg: BackgroundPreset =
    creature.subject === 'shark'
      ? 'ocean_boat'
      : hasAny(fullNorm, ['bo song', 'giat', 'river'])
      ? 'riverbank'
      : hasAny(fullNorm, ['lang ', 'village'])
      ? 'village_square'
      : 'jungle_village';

  let prevCam: CameraShotPreset | null = null;

  beats.forEach((sentence, idx) => {
    const norm = stripAccents(sentence);
    let bg = detectBackgroundForBeat(norm, currentBg, creature.subject);
    const weather = detectWeatherForBeat(norm);
    const archetype = classifyBeat(norm, idx, beats.length, bg, creature.subject);
    // Helicopters, cars, and outdoor shootouts never happen indoors!
    if (
      bg === 'indoor_house' &&
      (archetype === 'rescue_helicopter' ||
        archetype === 'standoff_shootout' ||
        archetype === 'vehicle_encounter' ||
        hasAny(norm, ['truc thang', 'sang hom sau', 'ngoai troi', 'helicopter', 'outside']))
    ) {
      bg = creature.subject === 'shark' ? 'ocean_boat' : 'jungle_village';
    }
    currentBg = bg;
    const camera = pickDiverseCamera(archetype, prevCam, idx);
    prevCam = camera.preset;

    const scene = buildBeatScene({
      sceneIndex: scenes.length + 1,
      beatIndex: idx + 1,
      sentence,
      norm,
      archetype,
      bg,
      weather,
      camera,
      creature,
      defaultVictim,
      includeSubtitles: opts.includeSubtitles,
      includeCensor: opts.includeCensor,
    });

    scenes.push(scene);
    const weatherTag = weather !== 'none' ? ` + ${weather.toUpperCase()}` : '';
    notes.push(
      `Cảnh ${idx + 1}: ${BG_LABELS[bg]} • ${CAMERA_LABELS[camera.preset]}${weatherTag}`
    );
  });

  const totalDuration = scenes.reduce((sum, s) => sum + s.duration, 0);

  const project: ProjectData = {
    id: `auto-${Date.now()}`,
    title: `${detectedTitle} — ${country.name}`,
    fps: 30,
    width: 720,
    height: 1280,
    watermark: {
      enabled: !!opts.watermarkText.trim(),
      text: opts.watermarkText.trim() || 'MR.F',
      opacity: 0.42,
      fontSize: 32,
      drift: true,
    },
    audio: {
      enabled: true,
      mode: 'demo_retro',
      volume: 0.7,
      sfxEnabled: true,
    },
    scenes,
  };

  return {
    project,
    summary: {
      mode: 'local_smart',
      detectedTitle,
      detectedCountry: country.name,
      detectedCreature: creature.subject,
      sceneCount: scenes.length,
      totalDuration,
      notes,
    },
  };
}

/**
 * Optional Gemini AI LLM Director with full access to all 10 backgrounds, 8 camera shots,
 * weather effects, and 20+ actors; automatically falls back to local beat director if no key.
 */
export async function generateProjectFromStory(
  opts: StoryGeneratorOptions
): Promise<{ project: ProjectData; summary: GenerationSummary }> {
  const apiKey = opts.geminiApiKey?.trim();
  if (!apiKey) {
    return generateProjectFromStoryLocal(opts);
  }

  const baseResult = generateProjectFromStoryLocal(opts);

  try {
    const prompt = `You are a cinematic 2D silhouette true-story viral vertical video director (9:16 MR.F style).
Convert EVERY sentence/beat of the user's story into a dedicated scene with matching environment, actors, weather, and VARIED camera angles (never repeat the same cameraPreset consecutively!).

Available backgrounds: "riverbank", "cliff_graveyard", "jungle_village", "night_road", "village_square", "deep_forest", "ocean_boat", "mountain_bridge", "city_alley", "indoor_house".
Available cameraPreset: "wide", "push_in", "pull_out", "pan_right", "pan_left", "close_up", "dutch_tilt", "impact_shake".
Available weather: "none", "rain", "storm", "fog", "fire_glow", "blood_vignette".
Available mapPreset: "indonesia", "vietnam", "india", "thailand", "usa", "brazil", "russia", "china", "africa".
Available heroSubject: "elephant", "tiger", "bear", "crocodile", "snake", "shark", "wolf".
Available actor types: "woman", "man", "child", "police", "elephant", "tiger", "bear", "crocodile", "snake", "shark", "wolf", "car", "helicopter", "boat", "coffin", "tombstone", "fire", "censor_mosaic", "blood_pool", "question_mark", "warning_mark", "shock_lines", "roar_waves", "ground_crack", "muzzle_flash".
Available poses: "idle", "walk", "run", "kneel", "fallen", "dig", "mourn", "hammer_attack", "spear_attack", "rifle_aim", "flashlight", "elephant_walk", "elephant_rear", "elephant_stomp", "elephant_fall", "animal_walk", "animal_attack", "animal_fall", "coffin_broken".

User Story:
"""
${opts.storyText}
"""

Reference JSON schema example:
${JSON.stringify(baseResult.project)}`;

    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.45,
          },
        }),
      }
    );

    if (!resp.ok) throw new Error(`Gemini API HTTP ${resp.status}`);
    const json = await resp.json();
    const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) throw new Error('Empty AI response');

    const parsed = JSON.parse(rawText) as ProjectData;
    if (!parsed.scenes || !Array.isArray(parsed.scenes) || parsed.scenes.length === 0) {
      throw new Error('AI returned invalid scenes');
    }

    parsed.fps = parsed.fps || 30;
    parsed.width = parsed.width || 720;
    parsed.height = parsed.height || 1280;
    parsed.audio = parsed.audio || baseResult.project.audio;
    parsed.watermark = parsed.watermark || baseResult.project.watermark;

    const totalDuration = parsed.scenes.reduce((acc, s) => acc + Math.max(0.5, s.duration || 4), 0);
    return {
      project: parsed,
      summary: {
        mode: 'gemini_ai',
        detectedTitle: parsed.title || baseResult.summary.detectedTitle,
        detectedCountry: baseResult.summary.detectedCountry,
        detectedCreature: baseResult.summary.detectedCreature,
        sceneCount: parsed.scenes.length,
        totalDuration,
        notes: ['Kịch bản, bối cảnh & góc quay được biên đạo trực tiếp bởi Gemini AI'],
      },
    };
  } catch (err) {
    console.warn('Gemini AI director failed, using local smart engine:', err);
    return {
      ...baseResult,
      summary: {
        ...baseResult.summary,
        notes: [
          ...baseResult.summary.notes,
          `Lưu ý: Không gọi được Gemini API (${err instanceof Error ? err.message : 'lỗi'}), đã tự động dùng bộ đạo diễn nội bộ.`,
        ],
      },
    };
  }
}
