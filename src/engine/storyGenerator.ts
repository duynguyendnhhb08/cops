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

export type BeatArchetype =
  | 'walking_journey'
  | 'working_daily'
  | 'meeting_dialogue'
  | 'discovery_suspense'
  | 'intruder_hiding'
  | 'conflict_attack'
  | 'villagers_group'
  | 'chase_escape'
  | 'vehicle_drive'
  | 'water_boat'
  | 'fire_disaster'
  | 'rescue_heroic'
  | 'police_arrival'
  | 'shootout_climax'
  | 'funeral_memorial'
  | 'happy_reunion'
  | 'mystery_ending';

export interface CountryInfo {
  name: string;
  preset: MapPreset;
  pinX: number;
  pinY: number;
}

export interface ScriptBeatPlan {
  id: string;
  index: number;
  text: string;
  actionLabel: string;
  archetype: BeatArchetype;
  background: BackgroundPreset;
  weather: WeatherAtmosphere;
  cameraPreset: CameraShotPreset;
  cameraFocusX: number;
  cameraFocusY: number;
  cameraShake: number;
  duration: number;
  actorsInBeat: ActorType[];
  castLabels: string[];
  hasViolence: boolean;
}

export interface ScriptPlan {
  mode: 'local_full_script' | 'gemini_ai';
  title: string;
  heroSubject: HeroSubject;
  country: CountryInfo | null;
  protagonist: ActorType;
  companion: ActorType | null;
  antagonist: ActorType | null;
  castSummary: string[];
  endingTone: string;
  beats: ScriptBeatPlan[];
  totalDuration: number;
  warnings: string[];
}

export interface SampleStory {
  id: string;
  label: string;
  emoji: string;
  text: string;
}

export const SAMPLE_STORIES: SampleStory[] = [
  {
    id: 'thief-rain-vn',
    label: 'Kẻ trộm đêm mưa & Cảnh sát (Việt Nam)',
    emoji: '🕵️',
    text: `Tại Việt Nam, một người phụ nữ sống một mình trong ngôi nhà gỗ yên tĩnh. Đêm hôm đó trời đổ mưa bão sấm sét dữ dội, cô bỗng nghe tiếng động lạ ngoài cửa sổ và giật mình nghi ngờ. Một kẻ trộm mặc áo trùm đầu đang rình rập tìm cách đột nhập bên ngoài trong khi cô hoảng sợ khóa cửa trốn trong nhà. Kẻ trộm phá cửa xông vào khiến cô vùng chạy ra con hẻm phố đêm kêu cứu. May mắn cảnh sát kịp thời lao tới rọi đèn pin bao vây và bắt giữ tên trộm, người phụ nữ bình an trở về.`,
  },
  {
    id: 'dog-fire-rescue',
    label: 'Chú chó cứu em bé khỏi đám cháy',
    emoji: '🐕',
    text: `Ở một ngôi làng nhỏ yên bình, một cậu bé đang vui đùa cùng chú chó trung thành trước sân nhà. Chiều hôm đó bất ngờ một đám cháy lớn bùng phát dữ dội kèm khói lửa bao trùm căn nhà gỗ. Cậu bé bị mắc kẹt hoảng loạn bên trong, còn chú chó chạy khắp làng sủa vang cầu cứu dân làng. Dân làng và đội cứu hộ nhanh chóng chạy tới dập lửa và giải cứu cậu bé an toàn. Cuối cùng cậu bé và chú chó đoàn tụ hạnh phúc trong niềm vui vỡ òa của cả làng.`,
  },
  {
    id: 'tiger-storm-india',
    label: 'Hổ dữ đêm bão & Trực thăng (Ấn Độ)',
    emoji: '🐯',
    text: `Ở Ấn Độ, một người phụ nữ đi bộ qua khu làng yên bình vào buổi chiều. Khi cô bước vào rừng sâu đầy sương mù, cô bỗng nghe tiếng động lạ và dừng lại nhìn quanh. Bất ngờ một con hổ dữ lao ra tấn công dữ dội trong tiếng gầm kinh hoàng. Dân làng cầm búa và giáo chạy vào rừng giải cứu nhưng bị con hổ đuổi phải chạy qua cây cầu treo trên núi. Đêm đó trời đổ mưa bão sấm sét, người dân phải trốn trong nhà gỗ trong khi con hổ rình rập bên ngoài. Sáng hôm sau trực thăng cứu hộ và cảnh sát soi đèn tìm kiếm rồi đội thợ săn mang súng trường bắn hạ con hổ.`,
  },
  {
    id: 'night-car-usa',
    label: 'Bóng đen bí ẩn trên đường đêm (Mỹ)',
    emoji: '🚗',
    text: `Tại Mỹ, một tài xế lái chiếc ô tô một mình trên con đường cao tốc ban đêm đầy sương mù. Bỗng nhiên một kẻ lạ mặt bí ẩn xuất hiện đứng chặn giữa đường khiến chiếc xe phanh gấp. Tài xế bước xuống hỏi chuyện nhưng kẻ lạ đột ngột lao tới truy đuổi khiến anh phải bỏ chạy vào rừng sâu. Sau đó cảnh sát có mặt rọi đèn tìm kiếm khắp khu rừng suốt đêm. Nhưng kẻ lạ mặt đã biến mất hoàn toàn trong màn sương mù bí ẩn không để lại dấu vết.`,
  },
  {
    id: 'elephant-indo',
    label: 'Voi nổi giận báo thù (Indonesia)',
    emoji: '🐘',
    text: `Ở Indonesia, một phụ nữ xách giỏ ra bờ sông giặt đồ bên chiếc thuyền gỗ. Một con voi nổi giận tiến lại và tấn công cô dữ dội. Dân làng cầm búa và giáo chạy tới đuổi đánh nhưng bị nó quay lại dọa phải bỏ chạy. Đến ngày đám tang trên vách đá nghĩa trang, con voi quay lại khiến người đào huyệt và thân nhân chạy tán loạn, rồi giẫm vỡ quan tài làm nứt vách đá. Cuối cùng, hai con voi xuất hiện ở bờ sông và bị nhóm thợ săn cầm súng bắn hạ.`,
  },
];

export const CAMERA_LABELS: Record<CameraShotPreset, string> = {
  wide: 'Toàn cảnh (Wide)',
  push_in: 'Zoom tiến (Push-In)',
  pull_out: 'Zoom lùi (Pull-Out)',
  pan_right: 'Lia phải (Pan →)',
  pan_left: 'Lia trái (Pan ←)',
  close_up: 'Cận cảnh (Close-Up)',
  dutch_tilt: 'Góc nghiêng (Dutch Tilt)',
  impact_shake: 'Rung chấn (Impact Shake)',
};

export const BG_LABELS: Record<BackgroundPreset, string> = {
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

const ACTOR_VI_LABELS: Partial<Record<ActorType, string>> = {
  woman: 'Người phụ nữ',
  man: 'Người đàn ông',
  child: 'Em bé / Cậu bé',
  police: 'Cảnh sát / Cứu hộ',
  thief: 'Kẻ lạ / Tên trộm',
  dog: 'Chú chó',
  elephant: 'Con voi',
  tiger: 'Con hổ',
  bear: 'Con gấu',
  crocodile: 'Cá sấu',
  snake: 'Trăn / Rắn',
  shark: 'Cá mập',
  wolf: 'Con sói',
  car: 'Ô tô',
  helicopter: 'Trực thăng',
  boat: 'Thuyền gỗ',
  fire: 'Đám cháy',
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

function detectCountryStrict(norm: string): CountryInfo | null {
  if (hasAny(norm, ['viet nam', 'vietnam', 'sai gon', 'ha noi', 'mekong', 'mien tay', 'tay nguyen', 'ca mau', 'da nang'])) {
    return { name: 'VIETNAM', preset: 'vietnam', pinX: 0.51, pinY: 0.52 };
  }
  if (hasAny(norm, ['an do', 'india', 'bengal', 'mumbai', 'delhi'])) {
    return { name: 'INDIA', preset: 'india', pinX: 0.52, pinY: 0.46 };
  }
  if (hasAny(norm, ['indonesia', 'indo', 'sumatra', 'kalimantan', 'java', 'bali'])) {
    return { name: 'INDONESIA', preset: 'indonesia', pinX: 0.39, pinY: 0.46 };
  }
  if (hasAny(norm, ['thai lan', 'thailand', 'bangkok'])) {
    return { name: 'THAILAND', preset: 'thailand', pinX: 0.48, pinY: 0.44 };
  }
  if (hasAny(norm, ['tai my', 'o my', 'nuoc my', 'hoa ky', 'usa', 'america', 'alaska', 'texas', 'california', 'florida'])) {
    return { name: 'USA', preset: 'usa', pinX: 0.42, pinY: 0.44 };
  }
  if (hasAny(norm, ['brazil', 'braxin', 'amazon'])) {
    return { name: 'BRAZIL', preset: 'brazil', pinX: 0.52, pinY: 0.46 };
  }
  if (hasAny(norm, ['o nga', 'tai nga', 'nuoc nga', 'russia', 'siberia'])) {
    return { name: 'RUSSIA', preset: 'russia', pinX: 0.56, pinY: 0.42 };
  }
  if (hasAny(norm, ['trung quoc', 'china', 'van nam', 'yunnan'])) {
    return { name: 'CHINA', preset: 'china', pinX: 0.58, pinY: 0.48 };
  }
  if (hasAny(norm, ['chau phi', 'africa', 'kenya', 'nam phi', 'congo', 'tanzania'])) {
    return { name: 'AFRICA', preset: 'africa', pinX: 0.54, pinY: 0.50 };
  }
  return null;
}

function detectGlobalCast(norm: string): {
  protagonist: ActorType;
  companion: ActorType | null;
  antagonist: ActorType | null;
  heroSubject: HeroSubject;
  castSummary: string[];
} {
  // 1. Protagonist strictly from script
  let protagonist: ActorType = 'man';
  if (hasAny(norm, ['cau be', 'em be', 'be gai', 'be trai', 'dua tre', 'hoc sinh', 'child', 'kid', 'boy'])) {
    protagonist = 'child';
  } else if (hasAny(norm, ['phu nu', 'co gai', 'nguoi me', 'ba lao', 'chi ', 'woman', 'girl', 'lady', 'giat'])) {
    protagonist = 'woman';
  } else if (hasAny(norm, ['canh sat', 'tham tu', 'officer', 'police']) && !hasAny(norm, ['phu nu', 'dan ong', 'tai xe', 'cau be'])) {
    protagonist = 'police';
  }

  // 2. Companion (pet dog or second person)
  let companion: ActorType | null = null;
  if (hasAny(norm, ['chu cho', 'con cho', 'cho nha', 'cun ', 'cho trung thanh', 'dog', 'puppy'])) {
    companion = 'dog';
  } else if (hasAny(norm, ['hai nguoi ban', 'vo chong', 'hai me con', 'ban than', 'friends', 'couple'])) {
    companion = protagonist === 'woman' ? 'man' : 'woman';
  }

  // 3. Antagonist ONLY if actually mentioned in the script! (Never hallucinate an animal!)
  let antagonist: ActorType | null = null;
  if (hasAny(norm, ['ca map', 'shark', 'jaws'])) antagonist = 'shark';
  else if (hasAny(norm, ['ca sau', 'crocodile', 'alligator'])) antagonist = 'crocodile';
  else if (hasAny(norm, ['con soi', 'dan soi', 'cho soi', 'bay soi', 'soi du', 'wolf', 'wolves'])) antagonist = 'wolf';
  else if (hasAny(norm, ['con ho', 'ho du', 'ho vang', 'con cop', 'su tu', 'con bao', 'tiger', 'lion', 'leopard'])) antagonist = 'tiger';
  else if (hasAny(norm, ['con gau', 'gau xam', 'gau den', 'gau du', 'bear', 'grizzly'])) antagonist = 'bear';
  else if (hasAny(norm, ['con tran', 'tran khong lo', 'con ran', 'ran doc', 'anaconda', 'python', 'snake', 'cobra'])) antagonist = 'snake';
  else if (hasAny(norm, ['con voi', 'voi du', 'voi noi gian', 'hai con voi', 'elephant'])) antagonist = 'elephant';
  else if (hasAny(norm, ['ke trom', 'ten trom', 'ke cuop', 'ten cuop', 'ke la', 'sat nhan', 'dot nhap', 'bong den', 'thief', 'intruder', 'robber', 'killer', 'stranger'])) {
    antagonist = 'thief';
  }

  // Hero visual subject for Title/Hook card
  let heroSubject: HeroSubject = 'human';
  if (
    antagonist === 'elephant' ||
    antagonist === 'tiger' ||
    antagonist === 'bear' ||
    antagonist === 'crocodile' ||
    antagonist === 'snake' ||
    antagonist === 'shark' ||
    antagonist === 'wolf' ||
    antagonist === 'thief'
  ) {
    heroSubject = antagonist;
  } else if (companion === 'dog') {
    heroSubject = 'dog';
  } else if (hasAny(norm, ['bi an', 'mystery', 'ghost', 'ma '])) {
    heroSubject = 'mystery';
  }

  const castSummary: string[] = [];
  castSummary.push(ACTOR_VI_LABELS[protagonist] || protagonist);
  if (companion) castSummary.push(ACTOR_VI_LABELS[companion] || companion);
  if (antagonist) castSummary.push(ACTOR_VI_LABELS[antagonist] || antagonist);
  if (hasAny(norm, ['canh sat', 'kiem lam', 'cuu ho', 'police', 'ranger', 'rescuer'])) {
    castSummary.push('Cảnh sát / Cứu hộ');
  }
  if (hasAny(norm, ['dan lang', 'nguoi dan', 'villager', 'crowd'])) {
    castSummary.push('Dân làng');
  }
  if (hasAny(norm, ['tho san', 'hunter'])) {
    castSummary.push('Thợ săn');
  }

  return { protagonist, companion, antagonist, heroSubject, castSummary };
}

function buildSmartTitle(
  rawText: string,
  norm: string,
  customTitle: string | undefined,
  cast: ReturnType<typeof detectGlobalCast>
): string {
  if (customTitle && customTitle.trim()) return customTitle.trim().toUpperCase();

  // If first line is explicitly a short title (e.g. "Tiêu đề: ..." or < 40 chars without period)
  const firstLine = rawText.split(/\r?\n/)[0]?.trim() || '';
  if (/^(tieu de|title)\s*:/i.test(stripAccents(firstLine))) {
    return firstLine.replace(/^[^:]+:/, '').trim().toUpperCase();
  }
  if (firstLine.length >= 4 && firstLine.length <= 36 && !/[.!?]/.test(firstLine)) {
    return firstLine.toUpperCase();
  }

  if (cast.antagonist === 'elephant') return 'ANGRY ELEPHANT';
  if (cast.antagonist === 'tiger') return 'ANGRY TIGER';
  if (cast.antagonist === 'bear') return 'ANGRY BEAR';
  if (cast.antagonist === 'crocodile') return 'GIANT CROCODILE';
  if (cast.antagonist === 'shark') return 'GIANT SHARK';
  if (cast.antagonist === 'snake') return 'GIANT PYTHON';
  if (cast.antagonist === 'wolf') return 'WILD WOLF';
  if (cast.antagonist === 'thief') {
    return hasAny(norm, ['duong dem', 'cao toc', 'o to', 'highway'])
      ? 'MYSTERY ON NIGHT ROAD'
      : 'THE NIGHT INTRUDER';
  }
  if (cast.companion === 'dog' && hasAny(norm, ['cuu', 'dam chay', 'fire', 'save'])) {
    return 'HEROIC DOG RESCUE';
  }
  if (hasAny(norm, ['dam chay', 'chay nha', 'fire'])) return 'FIRE RESCUE STORY';
  if (hasAny(norm, ['tai nan', 'accident'])) return 'TRUE ACCIDENT STORY';
  return 'TRUE STORY';
}

function detectEndingTone(norm: string): string {
  if (hasAny(norm, ['doan tu', 'hanh phuc', 'binh an', 'song sot', 'an toan', 'duoc cuu', 'survived', 'reunited', 'safe'])) {
    return 'Giải cứu / Bình an';
  }
  if (hasAny(norm, ['bat giu', 'bi bat', 'cong an bat', 'canh sat bat', 'arrested'])) {
    return 'Cảnh sát bắt giữ';
  }
  if (hasAny(norm, ['ban ha', 'no sung', 'tieu diet', 'ha guc', 'shot down'])) {
    return 'Hạ gục bằng súng';
  }
  if (hasAny(norm, ['bien mat', 'khong dau vet', 'bi an', 'vanished', 'mystery'])) {
    return 'Kết mở bí ẩn';
  }
  if (hasAny(norm, ['dam tang', 'qua doi', 'tu vong', 'bi kich', 'died', 'funeral'])) {
    return 'Bi kịch / Tưởng niệm';
  }
  return 'Tự sự chân thực';
}

function detectBackgroundForBeat(
  norm: string,
  prevBg: BackgroundPreset | null,
  antagonist: ActorType | null
): BackgroundPreset {
  if (hasAny(norm, ['dam tang', 'nghia trang', 'vach da', 'quan tai', 'dao huyet', 'funeral', 'grave', 'cliff'])) {
    return 'cliff_graveyard';
  }
  if (hasAny(norm, ['trong nha', 'tron trong nha', 'ben trong', 'can nha go', 'nha go', 'cua so', 'khoa cua', 'pha cua', 'indoor', 'inside house', 'cabin'])) {
    return 'indoor_house';
  }
  if (hasAny(norm, ['cau go', 'cau treo', 'cay cau', 'hem nui', 'vuc sau', 'bridge', 'canyon'])) {
    return 'mountain_bridge';
  }
  if (hasAny(norm, ['bien', 'dai duong', 'ngoai khoi', 'cau ca', 'ocean', 'sea', 'beach'])) {
    return 'ocean_boat';
  }
  if (hasAny(norm, ['pho dem', 'con hem', 'thanh pho', 'duong pho', 'den duong', 'city', 'alley', 'street'])) {
    return 'city_alley';
  }
  if (hasAny(norm, ['o to', 'xe hoi', 'xe tai', 'duong dem', 'cao toc', 'tai xe', 'phanh gap', 'night road', 'car', 'highway', 'driving'])) {
    return 'night_road';
  }
  if (hasAny(norm, ['rung sau', 'rung ram', 'khu rung', 'trong rung', 'deep forest', 'dark forest', 'woods'])) {
    return 'deep_forest';
  }
  if (hasAny(norm, ['bo song', 'song ', 'suoi', 'giat', 'thuyen', 'river', 'stream', 'wash'])) {
    return 'riverbank';
  }
  if (hasAny(norm, ['ngoi lang', 'khu lang', 'lang nho', 'san nha', 'khap lang', 'ca lang', 'village', 'farm'])) {
    return 'village_square';
  }
  if (hasAny(norm, ['duong mon', 'rung', 'jungle', 'trail'])) {
    return 'jungle_village';
  }
  if (prevBg) return prevBg;
  if (antagonist === 'shark') return 'ocean_boat';
  if (antagonist === 'crocodile') return 'riverbank';
  return 'village_square';
}

function detectWeatherForBeat(norm: string): WeatherAtmosphere {
  if (hasAny(norm, ['sam set', 'mua bao', 'giong bao', 'con bao', 'storm', 'lightning', 'thunder'])) {
    return 'storm';
  }
  if (hasAny(norm, ['troi mua', 'con mua', 'mua lon', 'dem mua', 'rain', 'drizzle'])) {
    return 'rain';
  }
  if (hasAny(norm, ['dam chay', 'chay lon', 'chay nha', 'chay rung', 'boc chay', 'dot lua', 'ngon lua', 'khoi lua', 'dap lua', 'fire', 'flame', 'burn'])) {
    return 'fire_glow';
  }
  if (hasAny(norm, ['suong mu', 'mo ao', 'am u', 'man suong', 'fog', 'mist'])) {
    return 'fog';
  }
  if (hasAny(norm, ['nhuom do', 'dam mau', 'kinh hoang', 'vung mau', 'blood'])) {
    return 'blood_vignette';
  }
  return 'none';
}

function splitScriptIntoBeats(raw: string): string[] {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  // Drop explicit title line if present
  const contentLines =
    lines.length > 1 &&
    (/^(tieu de|title)\s*:/i.test(stripAccents(lines[0])) ||
      (lines[0].length <= 36 && !/[.!?]/.test(lines[0])))
      ? lines.slice(1)
      : lines;

  const sentences = contentLines
    .join('\n')
    .split(/(?:\r?\n)+|(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 4);

  if (sentences.length <= 10) return sentences;

  // Group gracefully into max 10 beats so long scripts stay well-paced
  const merged: string[] = [];
  const step = Math.ceil(sentences.length / 10);
  for (let i = 0; i < sentences.length; i += step) {
    merged.push(sentences.slice(i, i + step).join(' '));
  }
  return merged;
}

function classifyBeatStrictly(
  norm: string,
  index: number,
  total: number,
  bg: BackgroundPreset,
  antagonist: ActorType | null
): { archetype: BeatArchetype; actionLabel: string; hasViolence: boolean } {
  // 1. Funeral / Graveyard
  if (hasAny(norm, ['dam tang', 'nghia trang', 'quan tai', 'vach da', 'dao huyet', 'funeral', 'grave', 'coffin'])) {
    return { archetype: 'funeral_memorial', actionLabel: 'Đám tang / Vách đá', hasViolence: false };
  }
  // 2. Shootout — ONLY if guns/hunters/shooting explicitly appear in THIS beat!
  if (hasAny(norm, ['sung', 'no sung', 'ban ha', 'ban duoi', 'tho san', 'rifle', 'gun', 'shoot'])) {
    return { archetype: 'shootout_climax', actionLabel: 'Đấu súng / Bắn hạ', hasViolence: true };
  }
  // 3. Happy Reunion / Peace / Safe Return
  if (
    index >= total - 2 &&
    hasAny(norm, ['doan tu', 'hanh phuc', 'binh an', 'niem vui', 'tro ve', 'an toan', 'reunited', 'happy', 'safe']) &&
    !hasAny(norm, ['bat giu', 'canh sat', 'dap lua', 'giai cuu'])
  ) {
    return { archetype: 'happy_reunion', actionLabel: 'Đoàn tụ / Bình an', hasViolence: false };
  }
  // 4. Mystery Vanished Ending
  if (
    index === total - 1 &&
    hasAny(norm, ['bien mat', 'khong dau vet', 'khong de lai', 'bi an', 'vanished', 'disappeared'])
  ) {
    return { archetype: 'mystery_ending', actionLabel: 'Biến mất bí ẩn', hasViolence: false };
  }
  // 5. Police Arrival / Arrest / Search
  if (hasAny(norm, ['canh sat', 'bat giu', 'cong an', 'soi den', 'roi den', 'tim kiem', 'police', 'arrest', 'flashlight'])) {
    return {
      archetype: 'police_arrival',
      actionLabel: hasAny(norm, ['bat giu', 'arrest']) ? 'Cảnh sát bắt giữ' : 'Cảnh sát tìm kiếm',
      hasViolence: false,
    };
  }
  // 6. Heroic Rescue / Helicopter / Firefighter
  if (hasAny(norm, ['giai cuu', 'cuu ho', 'dap lua', 'truc thang', 'cuu song', 'rescue', 'saved', 'helicopter'])) {
    return { archetype: 'rescue_heroic', actionLabel: 'Giải cứu / Cứu hộ', hasViolence: false };
  }
  // 7. Fire Disaster
  if (hasAny(norm, ['dam chay', 'chay lon', 'chay nha', 'chay rung', 'boc chay', 'dot lua', 'khoi lua', 'mac ket', 'fire', 'burn'])) {
    return { archetype: 'fire_disaster', actionLabel: 'Hỏa hoạn / Đám cháy', hasViolence: false };
  }
  // 8. Hiding / Intruder at Home
  if (
    hasAny(norm, ['tron trong nha', 'khoa cua', 'rinh rap', 'dot nhap', 'pha cua', 'an nap', 'hiding', 'intruder', 'break in']) ||
    (bg === 'indoor_house' && antagonist !== null && index > 0)
  ) {
    return { archetype: 'intruder_hiding', actionLabel: 'Rình rập / Trốn trong nhà', hasViolence: false };
  }
  // 9. Villagers / Crowd confronting or helping
  if (hasAny(norm, ['dan lang', 'bua', 'giao', 'duoi danh', 'cau cuu', 'sua vang', 'villager', 'spear', 'hammer', 'crowd'])) {
    return { archetype: 'villagers_group', actionLabel: 'Dân làng ứng cứu', hasViolence: false };
  }
  // 10. Chase / Running Away
  if (hasAny(norm, ['bo chay', 'vung chay', 'chay tron', 'thao chay', 'truy duoi', 'boi chay', 'flee', 'escape', 'chase', 'running'])) {
    return { archetype: 'chase_escape', actionLabel: 'Truy đuổi / Chạy trốn', hasViolence: false };
  }
  // 11. Vehicle Driving / Braking on Road
  if (hasAny(norm, ['o to', 'xe hoi', 'xe tai', 'lai xe', 'phanh gap', 'chan giua duong', 'car', 'truck', 'driving', 'brake'])) {
    return { archetype: 'vehicle_drive', actionLabel: 'Di chuyển / Sự cố ô tô', hasViolence: false };
  }
  // 12. Violent Attack / Bite / Fight (ONLY when actually in sentence!)
  if (hasAny(norm, ['tan cong', 'lao ra', 'lao toi', 'can ', 'ha ham', 'nhuom do', 'giet', 'xong vao', 'danh nhau', 'attack', 'ambush', 'bite', 'strike'])) {
    const severe = hasAny(norm, ['tan cong', 'can ', 'nhuom do', 'giet', 'du doi', 'kinh hoang', 'attack', 'bite', 'blood', 'kill']);
    return { archetype: 'conflict_attack', actionLabel: 'Tấn công / Xung đột', hasViolence: severe };
  }
  // 13. Dialogue / Meeting / Asking
  if (hasAny(norm, ['hoi chuyen', 'noi chuyen', 'tranh cai', 'gap go', 'vui dua', 'choi cung', 'talk', 'ask', 'play', 'meet'])) {
    return { archetype: 'meeting_dialogue', actionLabel: 'Gặp gỡ / Tương tác', hasViolence: false };
  }
  // 14. Discovery / Hearing Strange Noise / Suspense
  if (hasAny(norm, ['nghe tieng', 'giat minh', 'nghi ngo', 'bat ngo', 'bong ', 'nhin quanh', 'phat hien', 'troi len', 'heard', 'suddenly', 'spotted'])) {
    return { archetype: 'discovery_suspense', actionLabel: 'Phát hiện / Nghi ngờ', hasViolence: false };
  }
  // 15. Water / Boat Activity
  if (bg === 'ocean_boat' || (bg === 'riverbank' && hasAny(norm, ['giat', 'thuyen', 'cau ca', 'wash', 'boat', 'fish']))) {
    return { archetype: 'water_boat', actionLabel: 'Sinh hoạt trên sông / biển', hasViolence: false };
  }
  // 16. Daily Routine / Walking
  if (hasAny(norm, ['song mot minh', 'lam viec', 'giat', 'dao dat', 'home', 'living', 'work'])) {
    return { archetype: 'working_daily', actionLabel: 'Đời thường / Bối cảnh mở đầu', hasViolence: false };
  }
  return { archetype: 'walking_journey', actionLabel: 'Di chuyển / Diễn biến', hasViolence: false };
}

function pickCameraForArchetype(
  archetype: BeatArchetype,
  prevCam: CameraShotPreset | null,
  idx: number
): { preset: CameraShotPreset; focusX: number; focusY: number; shake: number } {
  const map: Record<
    BeatArchetype,
    { preset: CameraShotPreset; focusX: number; focusY: number; shake: number }[]
  > = {
    walking_journey: [
      { preset: 'wide', focusX: 0.5, focusY: 0.62, shake: 0 },
      { preset: 'pan_left', focusX: 0.5, focusY: 0.64, shake: 0 },
      { preset: 'pan_right', focusX: 0.5, focusY: 0.64, shake: 0 },
    ],
    working_daily: [
      { preset: 'wide', focusX: 0.5, focusY: 0.6, shake: 0 },
      { preset: 'pull_out', focusX: 0.52, focusY: 0.6, shake: 0 },
    ],
    meeting_dialogue: [
      { preset: 'push_in', focusX: 0.5, focusY: 0.66, shake: 0 },
      { preset: 'wide', focusX: 0.5, focusY: 0.66, shake: 0 },
    ],
    discovery_suspense: [
      { preset: 'push_in', focusX: 0.55, focusY: 0.58, shake: 0 },
      { preset: 'dutch_tilt', focusX: 0.48, focusY: 0.58, shake: 0.08 },
      { preset: 'close_up', focusX: 0.55, focusY: 0.56, shake: 0 },
    ],
    intruder_hiding: [
      { preset: 'dutch_tilt', focusX: 0.42, focusY: 0.52, shake: 0.14 },
      { preset: 'push_in', focusX: 0.38, focusY: 0.5, shake: 0.12 },
    ],
    conflict_attack: [
      { preset: 'impact_shake', focusX: 0.52, focusY: 0.6, shake: 0.8 },
      { preset: 'close_up', focusX: 0.52, focusY: 0.6, shake: 0.55 },
      { preset: 'dutch_tilt', focusX: 0.5, focusY: 0.6, shake: 0.65 },
    ],
    villagers_group: [
      { preset: 'wide', focusX: 0.5, focusY: 0.65, shake: 0.25 },
      { preset: 'pull_out', focusX: 0.5, focusY: 0.65, shake: 0.2 },
    ],
    chase_escape: [
      { preset: 'pan_right', focusX: 0.54, focusY: 0.68, shake: 0.25 },
      { preset: 'pan_left', focusX: 0.46, focusY: 0.68, shake: 0.25 },
      { preset: 'dutch_tilt', focusX: 0.5, focusY: 0.68, shake: 0.28 },
    ],
    vehicle_drive: [
      { preset: 'pan_right', focusX: 0.52, focusY: 0.72, shake: 0.18 },
      { preset: 'push_in', focusX: 0.64, focusY: 0.72, shake: 0.2 },
    ],
    water_boat: [
      { preset: 'wide', focusX: 0.5, focusY: 0.58, shake: 0.05 },
      { preset: 'push_in', focusX: 0.54, focusY: 0.58, shake: 0.08 },
    ],
    fire_disaster: [
      { preset: 'push_in', focusX: 0.5, focusY: 0.64, shake: 0.3 },
      { preset: 'dutch_tilt', focusX: 0.5, focusY: 0.64, shake: 0.28 },
    ],
    rescue_heroic: [
      { preset: 'pull_out', focusX: 0.5, focusY: 0.58, shake: 0.12 },
      { preset: 'wide', focusX: 0.5, focusY: 0.58, shake: 0.1 },
    ],
    police_arrival: [
      { preset: 'pan_right', focusX: 0.5, focusY: 0.66, shake: 0.12 },
      { preset: 'push_in', focusX: 0.5, focusY: 0.66, shake: 0.1 },
      { preset: 'pull_out', focusX: 0.5, focusY: 0.64, shake: 0.1 },
    ],
    shootout_climax: [
      { preset: 'pull_out', focusX: 0.46, focusY: 0.62, shake: 0.45 },
      { preset: 'impact_shake', focusX: 0.48, focusY: 0.62, shake: 0.5 },
    ],
    funeral_memorial: [
      { preset: 'wide', focusX: 0.52, focusY: 0.58, shake: 0.18 },
      { preset: 'pull_out', focusX: 0.56, focusY: 0.6, shake: 0.18 },
    ],
    happy_reunion: [
      { preset: 'pull_out', focusX: 0.5, focusY: 0.66, shake: 0 },
      { preset: 'wide', focusX: 0.5, focusY: 0.66, shake: 0 },
    ],
    mystery_ending: [
      { preset: 'pull_out', focusX: 0.5, focusY: 0.62, shake: 0 },
      { preset: 'dutch_tilt', focusX: 0.5, focusY: 0.62, shake: 0 },
    ],
  };

  const list = map[archetype];
  const nonRepeat = list.find((c) => c.preset !== prevCam);
  return nonRepeat || list[idx % list.length];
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

function getActorPoses(type: ActorType): { walk: ActorPose; attack: ActorPose; fall: ActorPose } {
  if (type === 'elephant') {
    return { walk: 'elephant_walk', attack: 'elephant_rear', fall: 'elephant_fall' };
  }
  if (type === 'woman' || type === 'man' || type === 'child' || type === 'police' || type === 'thief') {
    return { walk: 'walk', attack: 'run', fall: 'fallen' };
  }
  return { walk: 'animal_walk', attack: 'animal_attack', fall: 'animal_fall' };
}

/**
 * PHASE 1: Reads the ENTIRE script first and produces a structured, human-reviewable ScriptPlan
 * strictly matching the user's story (ZERO hallucinated animals, ZERO forced gunfights).
 */
export async function analyzeFullScript(opts: StoryGeneratorOptions): Promise<ScriptPlan> {
  const rawText = opts.storyText.trim() || SAMPLE_STORIES[0].text;
  const fullNorm = stripAccents(rawText);
  const sentences = splitScriptIntoBeats(rawText);

  const country = detectCountryStrict(fullNorm);
  const cast = detectGlobalCast(fullNorm);
  const title = buildSmartTitle(rawText, fullNorm, opts.customTitle, cast);
  const endingTone = detectEndingTone(fullNorm);

  let currentBg: BackgroundPreset | null = null;
  let prevCam: CameraShotPreset | null = null;

  const beats: ScriptBeatPlan[] = sentences.map((sentence, idx) => {
    const norm = stripAccents(sentence);
    let bg = detectBackgroundForBeat(norm, currentBg, cast.antagonist);
    const weather = detectWeatherForBeat(norm);
    const { archetype, actionLabel, hasViolence } = classifyBeatStrictly(
      norm,
      idx,
      sentences.length,
      bg,
      cast.antagonist
    );

    // Keep physical plausibility: helicopters, outdoor police sweeps, cars, and outdoor shootouts never happen inside a tiny cabin!
    if (
      bg === 'indoor_house' &&
      (archetype === 'shootout_climax' ||
        archetype === 'vehicle_drive' ||
        archetype === 'chase_escape' ||
        hasAny(norm, ['truc thang', 'sang hom sau', 'ra con hem', 'ra ngoai', 'khap lang', 'khap khu rung', 'helicopter', 'outside']))
    ) {
      bg = hasAny(norm, ['hem', 'pho', 'city', 'alley'])
        ? 'city_alley'
        : hasAny(norm, ['lang', 'village'])
        ? 'village_square'
        : cast.antagonist === 'shark'
        ? 'ocean_boat'
        : 'jungle_village';
    }
    currentBg = bg;

    const cam = pickCameraForArchetype(archetype, prevCam, idx);
    prevCam = cam.preset;

    // Determine exact actors present in THIS sentence (strictly from cast & sentence!)
    const actorsInBeat: ActorType[] = [];
    const beatProtag: ActorType = hasAny(norm, ['cau be', 'em be', 'be ', 'child', 'boy'])
      ? 'child'
      : hasAny(norm, ['phu nu', 'co ', 'nguoi me', 'woman', 'girl'])
      ? 'woman'
      : hasAny(norm, ['tai xe', 'dan ong', 'anh ', 'man', 'driver'])
      ? 'man'
      : cast.protagonist;

    actorsInBeat.push(beatProtag);
    if (cast.companion && (hasAny(norm, ['cho', 'cun', 'no ', 'doan tu', 'cung ', 'dog', 'friend']) || archetype === 'happy_reunion' || archetype === 'meeting_dialogue')) {
      actorsInBeat.push(cast.companion);
    }
    if (
      cast.antagonist &&
      (archetype === 'conflict_attack' ||
        archetype === 'intruder_hiding' ||
        archetype === 'chase_escape' ||
        archetype === 'shootout_climax' ||
        archetype === 'discovery_suspense' ||
        archetype === 'funeral_memorial' ||
        archetype === 'mystery_ending' ||
        hasAny(norm, ['trom', 'ke la', 'ho', 'voi', 'gau', 'ca sau', 'ca map', 'soi', 'tran', 'no ', 'bat giu']))
    ) {
      actorsInBeat.push(cast.antagonist);
    }
    if (archetype === 'police_arrival' || hasAny(norm, ['canh sat', 'kiem lam', 'police', 'officer'])) {
      actorsInBeat.push('police');
    }
    if (hasAny(norm, ['truc thang', 'helicopter'])) actorsInBeat.push('helicopter');
    if (hasAny(norm, ['o to', 'xe hoi', 'xe ', 'car'])) actorsInBeat.push('car');
    if (archetype === 'fire_disaster' || hasAny(norm, ['dam chay', 'chay ', 'dot lua', 'dap lua', 'fire'])) {
      actorsInBeat.push('fire');
    }

    const uniqueActors = Array.from(new Set(actorsInBeat));
    const castLabels = uniqueActors.map((a) => ACTOR_VI_LABELS[a] || a);

    // Pacing tailored to sentence length and action
    const baseDur =
      archetype === 'funeral_memorial'
        ? 10.5
        : archetype === 'shootout_climax' || archetype === 'villagers_group'
        ? 8.0
        : archetype === 'conflict_attack'
        ? 7.0
        : Math.max(4.8, Math.min(7.5, 3.8 + sentence.split(/\s+/).length * 0.14));

    return {
      id: `beat-${idx + 1}`,
      index: idx + 1,
      text: sentence,
      actionLabel,
      archetype,
      background: bg,
      weather,
      cameraPreset: cam.preset,
      cameraFocusX: cam.focusX,
      cameraFocusY: cam.focusY,
      cameraShake: cam.shake,
      duration: Number(baseDur.toFixed(1)),
      actorsInBeat: uniqueActors,
      castLabels,
      hasViolence,
    };
  });

  const introDur = (opts.includeHook ? 2.8 : 0) + 2.2 + (country ? 2.3 : 0);
  const totalDuration = Number(
    (introDur + beats.reduce((s, b) => s + b.duration, 0)).toFixed(1)
  );

  const localPlan: ScriptPlan = {
    mode: 'local_full_script',
    title,
    heroSubject: cast.heroSubject,
    country,
    protagonist: cast.protagonist,
    companion: cast.companion,
    antagonist: cast.antagonist,
    castSummary: cast.castSummary,
    endingTone,
    beats,
    totalDuration,
    warnings: [],
  };

  // Optional Gemini AI Deep Full-Script Analyzer when API key is provided
  const apiKey = opts.geminiApiKey?.trim();
  if (!apiKey) return localPlan;

  try {
    const prompt = `You are a master 9:16 silhouette storyboard director. Read the ENTIRE script below carefully before planning scenes.
STRICT RULE: Follow the user's script 100% faithfully. NEVER invent animals, guns, or blood if not in the script! Only keep the visual style (2D vector backgrounds + black silhouettes).
Output a JSON ScriptPlan matching the exact TypeScript structure of the reference plan below.
Allowed background: "riverbank"|"cliff_graveyard"|"jungle_village"|"night_road"|"village_square"|"deep_forest"|"ocean_boat"|"mountain_bridge"|"city_alley"|"indoor_house".
Allowed cameraPreset: "wide"|"push_in"|"pull_out"|"pan_right"|"pan_left"|"close_up"|"dutch_tilt"|"impact_shake" (NEVER repeat consecutively!).
Allowed weather: "none"|"rain"|"storm"|"fog"|"fire_glow"|"blood_vignette".
Allowed archetype: "walking_journey"|"working_daily"|"meeting_dialogue"|"discovery_suspense"|"intruder_hiding"|"conflict_attack"|"villagers_group"|"chase_escape"|"vehicle_drive"|"water_boat"|"fire_disaster"|"rescue_heroic"|"police_arrival"|"shootout_climax"|"funeral_memorial"|"happy_reunion"|"mystery_ending".
Allowed actor types: "woman"|"man"|"child"|"police"|"thief"|"dog"|"elephant"|"tiger"|"bear"|"crocodile"|"snake"|"shark"|"wolf"|"car"|"helicopter"|"boat"|"fire".
Set country to null if no specific country is in the script.

FULL SCRIPT:
"""
${rawText}
"""

REFERENCE PLAN:
${JSON.stringify(localPlan)}`;

    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.25 },
        }),
      }
    );
    if (!resp.ok) throw new Error(`Gemini HTTP ${resp.status}`);
    const data = await resp.json();
    const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!txt) throw new Error('Empty AI plan');
    const parsed = JSON.parse(txt) as ScriptPlan;
    if (!Array.isArray(parsed.beats) || parsed.beats.length === 0) {
      throw new Error('Invalid AI beats');
    }
    parsed.mode = 'gemini_ai';
    parsed.warnings = [];
    parsed.totalDuration = Number(
      (
        (opts.includeHook ? 2.8 : 0) +
        2.2 +
        (parsed.country ? 2.3 : 0) +
        parsed.beats.reduce((s, b) => s + (b.duration || 5), 0)
      ).toFixed(1)
    );
    return parsed;
  } catch (err) {
    return {
      ...localPlan,
      warnings: [
        `Không gọi được Gemini API (${err instanceof Error ? err.message : 'lỗi'}), đã dùng bộ phân tích toàn kịch bản nội bộ.`,
      ],
    };
  }
}

/**
 * PHASE 2: Converts the reviewed/approved ScriptPlan into the final 9:16 Silhouette Documentary video ProjectData!
 */
export function buildProjectFromPlan(
  plan: ScriptPlan,
  opts: StoryGeneratorOptions
): ProjectData {
  const scenes: Scene[] = [];

  if (opts.includeHook) {
    scenes.push({
      id: 'plan-hook',
      name: '1. Hook Mở Đầu',
      kind: 'hook',
      duration: 2.8,
      hook: {
        mediaType: 'demo_clip',
        heroSubject: plan.heroSubject,
        zoomStart: 1.0,
        zoomEnd: 1.08,
        letterboxHeight: 0.44,
      },
    });
  }

  scenes.push({
    id: 'plan-title',
    name: `${scenes.length + 1}. Tiêu Đề & Loading`,
    kind: 'title',
    duration: 2.2,
    title: {
      title: plan.title,
      loadingText: 'Loading...',
      useDemoElephantPhoto: plan.heroSubject === 'elephant',
      heroSubject: plan.heroSubject,
      titleColor: '#ffffff',
      barColor: '#ffffff',
    },
  });

  // ONLY include Map scene if the script actually mentioned a country/location!
  if (plan.country) {
    scenes.push({
      id: 'plan-map',
      name: `${scenes.length + 1}. Bản Đồ — ${plan.country.name}`,
      kind: 'map',
      duration: 2.3,
      map: {
        countryName: plan.country.name,
        mapPreset: plan.country.preset,
        mapColor: '#1a66ff',
        pinX: plan.country.pinX,
        pinY: plan.country.pinY,
        pinColor: '#f44336',
      },
    });
  }

  for (const beat of plan.beats) {
    scenes.push(buildSceneForBeat(scenes.length + 1, beat, plan, opts));
  }

  return {
    id: `script-${Date.now()}`,
    title: plan.country ? `${plan.title} — ${plan.country.name}` : plan.title,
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
}

function buildSceneForBeat(
  sceneNumber: number,
  beat: ScriptBeatPlan,
  plan: ScriptPlan,
  opts: StoryGeneratorOptions
): Scene {
  const idp = `s${beat.index}`;
  const gy = getGroundY(beat.background);
  const dur = beat.duration;
  const norm = stripAccents(beat.text);
  const actors: StoryActor[] = [];

  const protag: ActorType =
    beat.actorsInBeat.find((a) => a === 'child' || a === 'woman' || a === 'man') || plan.protagonist;
  const comp: ActorType | null =
    beat.actorsInBeat.includes('dog')
      ? 'dog'
      : plan.companion && beat.actorsInBeat.includes(plan.companion)
      ? plan.companion
      : null;
  const antag: ActorType | null =
    beat.actorsInBeat.find(
      (a) =>
        a === 'thief' ||
        a === 'elephant' ||
        a === 'tiger' ||
        a === 'bear' ||
        a === 'crocodile' ||
        a === 'snake' ||
        a === 'shark' ||
        a === 'wolf'
    ) || null;

  const hasHeli = beat.actorsInBeat.includes('helicopter');
  const hasCar = beat.actorsInBeat.includes('car');
  const hasFire = beat.actorsInBeat.includes('fire') || beat.archetype === 'fire_disaster';
  const antagPoses = antag ? getActorPoses(antag) : null;
  const antagScale = antag === 'thief' ? 0.96 : antag === 'elephant' ? 1.05 : 1.08;

  if (beat.background === 'riverbank' || beat.background === 'ocean_boat') {
    actors.push({
      id: `${idp}-boat`,
      name: 'Wooden Boat',
      type: 'boat',
      pose: 'idle',
      startTime: 0,
      endTime: dur,
      startX: beat.background === 'ocean_boat' ? 0.56 : 0.54,
      startY: beat.background === 'ocean_boat' ? 0.61 : 0.46,
      endX: beat.background === 'ocean_boat' ? 0.52 : 0.54,
      endY: beat.background === 'ocean_boat' ? 0.62 : 0.46,
      startScale: 1.02,
      endScale: 1.02,
      startRotation: 0,
      endRotation: 0,
      flipX: false,
      easing: 'linear',
      opacity: 1,
      zIndex: 2,
    });
  }

  switch (beat.archetype) {
    case 'walking_journey':
    case 'working_daily':
    case 'water_boat': {
      actors.push({
        id: `${idp}-p`,
        name: ACTOR_VI_LABELS[protag] || 'Nhân vật chính',
        type: protag,
        pose:
          beat.archetype === 'working_daily'
            ? protag === 'woman' && beat.background === 'riverbank'
              ? 'kneel'
              : 'idle'
            : beat.background === 'ocean_boat'
            ? 'idle'
            : 'walk',
        carryBasket: protag === 'woman' && beat.background === 'riverbank',
        startTime: 0,
        endTime: dur,
        startX: beat.archetype === 'walking_journey' ? 0.85 : 0.54,
        startY: gy,
        endX: beat.archetype === 'walking_journey' ? 0.36 : 0.50,
        endY: gy,
        startScale: 0.9,
        endScale: 0.9,
        startRotation: 0,
        endRotation: 0,
        flipX: beat.archetype === 'walking_journey' && protag !== 'woman',
        easing: 'easeOut',
        opacity: 1,
        zIndex: 5,
      });
      if (comp) {
        actors.push({
          id: `${idp}-c`,
          name: ACTOR_VI_LABELS[comp] || 'Bạn đồng hành',
          type: comp,
          pose: comp === 'dog' ? 'animal_walk' : 'walk',
          startTime: 0.2,
          endTime: dur,
          startX: 0.32,
          startY: gy + 0.01,
          endX: 0.44,
          endY: gy + 0.01,
          startScale: 0.9,
          endScale: 0.9,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeInOut',
          opacity: 1,
          zIndex: 6,
        });
      }
      break;
    }

    case 'meeting_dialogue': {
      actors.push(
        {
          id: `${idp}-p1`,
          name: ACTOR_VI_LABELS[protag] || 'Nhân vật 1',
          type: protag,
          pose: 'idle',
          startTime: 0,
          endTime: dur,
          startX: 0.34,
          startY: gy,
          endX: 0.36,
          endY: gy,
          startScale: 0.92,
          endScale: 0.92,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 6,
        },
        {
          id: `${idp}-p2`,
          name: ACTOR_VI_LABELS[comp || antag || 'man'] || 'Nhân vật 2',
          type: comp || antag || 'man',
          pose: comp === 'dog' ? 'animal_walk' : 'idle',
          startTime: 0,
          endTime: dur,
          startX: 0.66,
          startY: gy,
          endX: 0.62,
          endY: gy,
          startScale: 0.92,
          endScale: 0.92,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 6,
        },
        {
          id: `${idp}-bub`,
          name: 'Hội thoại / Tương tác',
          type: comp === 'dog' ? 'heart_icon' : 'speech_bubble',
          pose: 'idle',
          startTime: 0.6,
          endTime: dur,
          startX: 0.50,
          startY: gy - 0.19,
          endX: 0.50,
          endY: gy - 0.21,
          startScale: 0.85,
          endScale: 0.9,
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

    case 'discovery_suspense': {
      actors.push(
        {
          id: `${idp}-p`,
          name: ACTOR_VI_LABELS[protag] || 'Nhân vật chính',
          type: protag,
          pose: 'idle',
          startTime: 0,
          endTime: dur,
          startX: 0.60,
          startY: gy,
          endX: 0.58,
          endY: gy,
          startScale: 0.9,
          endScale: 0.9,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 6,
        },
        {
          id: `${idp}-q`,
          name: 'Dấu chấm hỏi (?)',
          type: 'question_mark',
          pose: 'idle',
          startTime: 0.7,
          endTime: dur,
          startX: 0.60,
          startY: gy - 0.17,
          endX: 0.60,
          endY: gy - 0.17,
          startScale: 0.88,
          endScale: 0.88,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 12,
        }
      );
      if (antag && antagPoses) {
        actors.push({
          id: `${idp}-a`,
          name: ACTOR_VI_LABELS[antag] || 'Mối nguy',
          type: antag,
          pose: antagPoses.walk,
          startTime: 1.4,
          endTime: dur,
          startX: -0.18,
          startY: beat.background === 'indoor_house' ? 0.46 : gy + 0.01,
          endX: beat.background === 'indoor_house' ? 0.34 : 0.26,
          endY: beat.background === 'indoor_house' ? 0.46 : gy + 0.01,
          startScale: beat.background === 'indoor_house' ? 0.65 : antagScale,
          endScale: beat.background === 'indoor_house' ? 0.72 : antagScale,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: beat.background === 'indoor_house' ? 0.8 : 1,
          zIndex: beat.background === 'indoor_house' ? 4 : 7,
        });
      }
      break;
    }

    case 'intruder_hiding': {
      actors.push(
        {
          id: `${idp}-hide`,
          name: `${ACTOR_VI_LABELS[protag] || 'Nạn nhân'} trốn trong nhà`,
          type: protag,
          pose: 'mourn',
          startTime: 0,
          endTime: dur,
          startX: 0.65,
          startY: gy,
          endX: 0.67,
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
          id: `${idp}-shock`,
          name: 'Hoảng sợ',
          type: 'shock_lines',
          pose: 'idle',
          startTime: 0.9,
          endTime: dur,
          startX: 0.65,
          startY: gy - 0.18,
          endX: 0.65,
          endY: gy - 0.18,
          startScale: 0.85,
          endScale: 0.85,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 10,
        }
      );
      if (antag && antagPoses) {
        actors.push({
          id: `${idp}-out`,
          name: `${ACTOR_VI_LABELS[antag] || 'Kẻ lạ'} bên ngoài`,
          type: antag,
          pose: antag === 'thief' ? 'walk' : antagPoses.attack,
          startTime: 0.5,
          endTime: dur,
          startX: 0.18,
          startY: beat.background === 'indoor_house' ? 0.47 : gy,
          endX: 0.38,
          endY: beat.background === 'indoor_house' ? 0.47 : gy,
          startScale: beat.background === 'indoor_house' ? 0.68 : antagScale,
          endScale: beat.background === 'indoor_house' ? 0.78 : antagScale,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: beat.background === 'indoor_house' ? 0.85 : 1,
          zIndex: 4,
        });
      }
      break;
    }

    case 'fire_disaster': {
      actors.push(
        {
          id: `${idp}-fire1`,
          name: 'Đám cháy lớn',
          type: 'fire',
          pose: 'idle',
          startTime: 0,
          endTime: dur,
          startX: 0.46,
          startY: gy + 0.02,
          endX: 0.46,
          endY: gy + 0.02,
          startScale: 1.35,
          endScale: 1.75,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 8,
        },
        {
          id: `${idp}-fire2`,
          name: 'Ngọn lửa lan rộng',
          type: 'fire',
          pose: 'idle',
          startTime: 0.8,
          endTime: dur,
          startX: 0.68,
          startY: gy + 0.01,
          endX: 0.68,
          endY: gy + 0.01,
          startScale: 0.9,
          endScale: 1.35,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'easeOut',
          opacity: 0.95,
          zIndex: 7,
        },
        {
          id: `${idp}-victim`,
          name: `${ACTOR_VI_LABELS[protag] || 'Người mắc kẹt'}`,
          type: protag,
          pose: 'mourn',
          startTime: 0,
          endTime: dur,
          startX: 0.56,
          startY: gy,
          endX: 0.56,
          endY: gy,
          startScale: 0.9,
          endScale: 0.9,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 6,
        },
        {
          id: `${idp}-warn`,
          name: 'Báo động (!)',
          type: 'warning_mark',
          pose: 'idle',
          startTime: 0.3,
          endTime: dur,
          startX: 0.56,
          startY: gy - 0.18,
          endX: 0.56,
          endY: gy - 0.18,
          startScale: 0.85,
          endScale: 0.95,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 11,
        }
      );
      if (comp) {
        actors.push({
          id: `${idp}-dog`,
          name: `${ACTOR_VI_LABELS[comp]} gọi cứu`,
          type: comp,
          pose: comp === 'dog' ? 'animal_attack' : 'run',
          startTime: 0.5,
          endTime: dur,
          startX: 0.28,
          startY: gy + 0.02,
          endX: 0.14,
          endY: gy + 0.02,
          startScale: 0.95,
          endScale: 0.95,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 9,
        });
      }
      break;
    }

    case 'conflict_attack': {
      actors.push(
        {
          id: `${idp}-vfall`,
          name: 'Nạn nhân bị tấn công',
          type: protag,
          pose: 'fallen',
          startTime: 0.4,
          endTime: dur,
          startX: 0.58,
          startY: gy + 0.02,
          endX: 0.62,
          endY: gy + 0.03,
          startScale: 0.86,
          endScale: 0.86,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 5,
        },
        {
          id: `${idp}-warn`,
          name: 'Nguy hiểm (!)',
          type: 'warning_mark',
          pose: 'idle',
          startTime: 0.1,
          endTime: 2.2,
          startX: 0.62,
          startY: gy - 0.18,
          endX: 0.62,
          endY: gy - 0.18,
          startScale: 0.85,
          endScale: 0.85,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 12,
        }
      );
      if (antag && antagPoses) {
        actors.push(
          {
            id: `${idp}-atk`,
            name: `${ACTOR_VI_LABELS[antag]} tấn công`,
            type: antag,
            pose: antagPoses.attack,
            startTime: 0,
            endTime: dur,
            startX: 0.25,
            startY: gy + 0.01,
            endX: 0.42,
            endY: gy + 0.01,
            startScale: antagScale * 1.08,
            endScale: antagScale * 1.12,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'easeOut',
            opacity: 1,
            zIndex: 7,
          },
          {
            id: `${idp}-roar`,
            name: 'Sóng âm kịch tính',
            type: 'roar_waves',
            pose: 'idle',
            startTime: 0.2,
            endTime: 3.2,
            startX: 0.5,
            startY: gy - 0.1,
            endX: 0.54,
            endY: gy - 0.1,
            startScale: 0.9,
            endScale: 1.05,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'linear',
            opacity: 0.9,
            zIndex: 11,
          }
        );
      }
      // ONLY add blood & censor mosaic when the sentence ACTUALLY describes violent attack/injury!
      if (beat.hasViolence && opts.includeCensor) {
        actors.push(
          {
            id: `${idp}-blood`,
            name: 'Vũng máu',
            type: 'blood_pool',
            pose: 'idle',
            startTime: 1.0,
            endTime: dur,
            startX: 0.60,
            startY: gy + 0.04,
            endX: 0.60,
            endY: gy + 0.04,
            startScale: 0.65,
            endScale: 1.3,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'easeOut',
            opacity: 0.9,
            zIndex: 4,
          },
          {
            id: `${idp}-censor`,
            name: 'Censor Mosaic Box',
            type: 'censor_mosaic',
            pose: 'idle',
            startTime: 0.8,
            endTime: dur,
            startX: 0.60,
            startY: gy - 0.01,
            endX: 0.60,
            endY: gy - 0.01,
            startScale: 1.0,
            endScale: 1.0,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'linear',
            opacity: 1,
            zIndex: 9,
            mosaicWidth: 0.36,
            mosaicHeight: 0.15,
            mosaicBlockSize: 30,
          }
        );
      }
      break;
    }

    case 'villagers_group': {
      const isFleeing = hasAny(norm, ['bo chay', 'chay tron', 'thao chay', 'duoi', 'flee']);
      if (antag && antagPoses) {
        actors.push({
          id: `${idp}-ant`,
          name: ACTOR_VI_LABELS[antag] || 'Đối tượng',
          type: antag,
          pose: antagPoses.attack,
          startTime: 0,
          endTime: dur,
          startX: 0.46,
          startY: gy,
          endX: 0.50,
          endY: gy + 0.02,
          startScale: antagScale,
          endScale: antagScale,
          startRotation: 0,
          endRotation: 0,
          flipX: isFleeing,
          easing: 'easeInOut',
          opacity: 1,
          zIndex: 7,
        });
      }
      if (comp) {
        actors.push({
          id: `${idp}-comp`,
          name: `${ACTOR_VI_LABELS[comp]} gọi cứu`,
          type: comp,
          pose: comp === 'dog' ? 'animal_attack' : 'run',
          startTime: 0,
          endTime: dur,
          startX: 0.20,
          startY: gy + 0.02,
          endX: 0.52,
          endY: gy + 0.02,
          startScale: 0.95,
          endScale: 0.95,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 9,
        });
      }
      const useWeapons = hasAny(norm, ['bua', 'giao', 'duoi danh', 'spear', 'hammer']);
      actors.push(
        {
          id: `${idp}-v1`,
          name: 'Dân làng 1',
          type: 'man',
          pose: useWeapons ? 'hammer_attack' : 'run',
          startTime: 0.2,
          endTime: isFleeing ? dur * 0.55 : dur,
          startX: 0.04,
          startY: gy + 0.06,
          endX: 0.26,
          endY: gy + 0.06,
          startScale: 0.92,
          endScale: 0.92,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 8,
        },
        {
          id: `${idp}-v2`,
          name: 'Dân làng 2',
          type: 'man',
          pose: useWeapons ? 'spear_attack' : 'run',
          startTime: 0.5,
          endTime: isFleeing ? dur * 0.6 : dur,
          startX: 0.96,
          startY: gy + 0.06,
          endX: 0.72,
          endY: gy + 0.06,
          startScale: 0.92,
          endScale: 0.92,
          startRotation: 0,
          endRotation: 0,
          flipX: !useWeapons,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 8,
        }
      );
      if (isFleeing) {
        actors.push(
          {
            id: `${idp}-v1f`,
            name: 'Dân làng chạy trái',
            type: 'man',
            pose: 'run',
            startTime: dur * 0.55,
            endTime: dur,
            startX: 0.26,
            startY: gy + 0.06,
            endX: -0.18,
            endY: gy + 0.06,
            startScale: 0.92,
            endScale: 0.92,
            startRotation: 0,
            endRotation: 0,
            flipX: true,
            easing: 'easeIn',
            opacity: 1,
            zIndex: 9,
          },
          {
            id: `${idp}-v2f`,
            name: 'Dân làng chạy phải',
            type: 'man',
            pose: 'run',
            startTime: dur * 0.6,
            endTime: dur,
            startX: 0.72,
            startY: gy + 0.06,
            endX: 1.18,
            endY: gy + 0.06,
            startScale: 0.92,
            endScale: 0.92,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'easeIn',
            opacity: 1,
            zIndex: 9,
          }
        );
      }
      break;
    }

    case 'chase_escape': {
      actors.push(
        {
          id: `${idp}-run`,
          name: `${ACTOR_VI_LABELS[protag]} bỏ chạy`,
          type: protag,
          pose: 'run',
          startTime: 0,
          endTime: dur,
          startX: 0.30,
          startY: gy,
          endX: 0.98,
          endY: gy,
          startScale: 0.9,
          endScale: 0.9,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 7,
        },
        {
          id: `${idp}-shk`,
          name: 'Hoảng loạn',
          type: 'shock_lines',
          pose: 'idle',
          startTime: 0.2,
          endTime: dur * 0.85,
          startX: 0.32,
          startY: gy - 0.16,
          endX: 0.86,
          endY: gy - 0.16,
          startScale: 0.75,
          endScale: 0.75,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 11,
        }
      );
      if (antag && antagPoses) {
        actors.push({
          id: `${idp}-ch`,
          name: `${ACTOR_VI_LABELS[antag]} truy đuổi`,
          type: antag,
          pose: antag === 'thief' ? 'run' : antagPoses.walk,
          startTime: 0.2,
          endTime: dur,
          startX: -0.15,
          startY: gy + 0.01,
          endX: 0.66,
          endY: gy + 0.01,
          startScale: antagScale,
          endScale: antagScale,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeIn',
          opacity: 1,
          zIndex: 8,
        });
      }
      break;
    }

    case 'vehicle_drive': {
      const stops = hasAny(norm, ['phanh gap', 'dung lai', 'chan giua', 'brake', 'stop']) || antag !== null;
      actors.push({
        id: `${idp}-car`,
        name: 'Ô tô',
        type: 'car',
        pose: 'idle',
        startTime: 0,
        endTime: dur,
        startX: -0.22,
        startY: gy + 0.01,
        endX: stops ? 0.34 : 1.15,
        endY: gy + 0.01,
        startScale: 0.86,
        endScale: 0.86,
        startRotation: 0,
        endRotation: 0,
        flipX: false,
        easing: stops ? 'easeOut' : 'linear',
        opacity: 1,
        zIndex: 6,
      });
      if (antag && antagPoses && stops) {
        actors.push(
          {
            id: `${idp}-blk`,
            name: `${ACTOR_VI_LABELS[antag]} chặn đường`,
            type: antag,
            pose: antag === 'thief' ? 'idle' : antagPoses.attack,
            startTime: 1.0,
            endTime: dur,
            startX: 1.08,
            startY: gy,
            endX: 0.76,
            endY: gy,
            startScale: antagScale,
            endScale: antagScale,
            startRotation: 0,
            endRotation: 0,
            flipX: true,
            easing: 'easeOut',
            opacity: 1,
            zIndex: 7,
          },
          {
            id: `${idp}-w`,
            name: 'Cảnh báo (!)',
            type: 'warning_mark',
            pose: 'idle',
            startTime: 1.8,
            endTime: dur,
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
      }
      break;
    }

    case 'rescue_heroic': {
      if (hasHeli) {
        actors.push({
          id: `${idp}-heli`,
          name: 'Trực thăng cứu hộ',
          type: 'helicopter',
          pose: 'idle',
          startTime: 0,
          endTime: dur,
          startX: -0.1,
          startY: 0.24,
          endX: 0.56,
          endY: 0.22,
          startScale: 0.95,
          endScale: 1.0,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 10,
        });
      }
      if (hasFire) {
        actors.push({
          id: `${idp}-fire`,
          name: 'Đám cháy được dập tắt',
          type: 'fire',
          pose: 'idle',
          startTime: 0,
          endTime: dur * 0.7,
          startX: 0.72,
          startY: gy + 0.01,
          endX: 0.72,
          endY: gy + 0.01,
          startScale: 1.35,
          endScale: 0.3,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 0.9,
          zIndex: 4,
        });
      }
      actors.push(
        {
          id: `${idp}-res`,
          name: 'Đội cứu hộ',
          type: 'police',
          pose: 'walk',
          startTime: 0,
          endTime: dur,
          startX: 0.12,
          startY: gy + 0.02,
          endX: 0.42,
          endY: gy + 0.02,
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
          id: `${idp}-sav`,
          name: `${ACTOR_VI_LABELS[protag]} được cứu`,
          type: protag,
          pose: 'walk',
          startTime: 0.4,
          endTime: dur,
          startX: 0.62,
          startY: gy + 0.02,
          endX: 0.50,
          endY: gy + 0.02,
          startScale: 0.9,
          endScale: 0.9,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 7,
        }
      );
      if (comp) {
        actors.push({
          id: `${idp}-c`,
          name: ACTOR_VI_LABELS[comp] || 'Bạn đồng hành',
          type: comp,
          pose: comp === 'dog' ? 'animal_walk' : 'walk',
          startTime: 0.2,
          endTime: dur,
          startX: 0.25,
          startY: gy + 0.03,
          endX: 0.38,
          endY: gy + 0.03,
          startScale: 0.92,
          endScale: 0.92,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 8,
        });
      }
      break;
    }

    case 'police_arrival': {
      const isArrest = hasAny(norm, ['bat giu', 'bi bat', 'bao vay', 'arrest']);
      actors.push(
        {
          id: `${idp}-pol1`,
          name: 'Cảnh sát 1',
          type: 'police',
          pose: 'flashlight',
          startTime: 0,
          endTime: dur,
          startX: 0.06,
          startY: gy + 0.02,
          endX: 0.26,
          endY: gy + 0.02,
          startScale: 0.96,
          endScale: 0.96,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 8,
        },
        {
          id: `${idp}-pol2`,
          name: 'Cảnh sát 2',
          type: 'police',
          pose: isArrest ? 'walk' : 'flashlight',
          startTime: 0.3,
          endTime: dur,
          startX: 0.94,
          startY: gy + 0.02,
          endX: 0.74,
          endY: gy + 0.02,
          startScale: 0.96,
          endScale: 0.96,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 8,
        }
      );
      if (isArrest && antag) {
        actors.push({
          id: `${idp}-arr`,
          name: `${ACTOR_VI_LABELS[antag]} bị bắt`,
          type: antag,
          pose: 'kneel',
          startTime: 0.2,
          endTime: dur,
          startX: 0.50,
          startY: gy + 0.02,
          endX: 0.50,
          endY: gy + 0.02,
          startScale: 0.92,
          endScale: 0.92,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 7,
        });
      }
      if (hasAny(norm, ['binh an', 'tro ve', 'an toan', 'safe'])) {
        actors.push({
          id: `${idp}-heart`,
          name: 'Bình an',
          type: 'heart_icon',
          pose: 'idle',
          startTime: dur * 0.45,
          endTime: dur,
          startX: 0.5,
          startY: gy - 0.22,
          endX: 0.5,
          endY: gy - 0.24,
          startScale: 0.85,
          endScale: 0.95,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 12,
        });
      }
      break;
    }

    case 'shootout_climax': {
      const shooterType: ActorType = hasAny(norm, ['canh sat', 'kiem lam', 'police', 'officer']) ? 'police' : 'man';
      if (hasHeli) {
        actors.push({
          id: `${idp}-heli`,
          name: 'Trực thăng rọi đèn',
          type: 'helicopter',
          pose: 'idle',
          startTime: 0,
          endTime: dur,
          startX: 0.2,
          startY: 0.22,
          endX: 0.56,
          endY: 0.21,
          startScale: 0.88,
          endScale: 0.94,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeInOut',
          opacity: 1,
          zIndex: 10,
        });
      }
      if (antag && antagPoses) {
        actors.push(
          {
            id: `${idp}-as`,
            name: `${ACTOR_VI_LABELS[antag]} bị bao vây`,
            type: antag,
            pose: antagPoses.attack,
            startTime: 0,
            endTime: dur * 0.48,
            startX: 0.34,
            startY: gy,
            endX: 0.45,
            endY: gy,
            startScale: antagScale,
            endScale: antagScale,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'easeOut',
            opacity: 1,
            zIndex: 6,
          },
          {
            id: `${idp}-af`,
            name: `${ACTOR_VI_LABELS[antag]} bị hạ gục`,
            type: antag,
            pose: antagPoses.fall,
            startTime: dur * 0.48,
            endTime: dur,
            startX: 0.45,
            startY: gy + 0.03,
            endX: 0.45,
            endY: gy + 0.04,
            startScale: antagScale,
            endScale: antagScale,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'easeOut',
            opacity: 1,
            zIndex: 6,
          }
        );
      }
      actors.push(
        {
          id: `${idp}-blood`,
          name: 'Vũng máu',
          type: 'blood_pool',
          pose: 'idle',
          startTime: dur * 0.45,
          endTime: dur,
          startX: 0.45,
          startY: gy + 0.04,
          endX: 0.45,
          endY: gy + 0.04,
          startScale: 0.55,
          endScale: 1.45,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 0.9,
          zIndex: 4,
        },
        {
          id: `${idp}-h1`,
          name: 'Thợ săn / Cảnh sát trái',
          type: shooterType,
          pose: 'rifle_aim',
          startTime: 0.6,
          endTime: dur,
          startX: -0.05,
          startY: 0.78,
          endX: 0.13,
          endY: 0.78,
          startScale: 1.0,
          endScale: 1.0,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 9,
        },
        {
          id: `${idp}-h2`,
          name: 'Thợ săn / Cảnh sát phải',
          type: shooterType,
          pose: 'rifle_aim',
          startTime: 0.6,
          endTime: dur,
          startX: 1.05,
          startY: 0.78,
          endX: 0.78,
          endY: 0.78,
          startScale: 1.0,
          endScale: 1.0,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 9,
        },
        {
          id: `${idp}-f1`,
          name: 'Chớp nòng súng 1',
          type: 'muzzle_flash',
          pose: 'idle',
          startTime: 1.5,
          endTime: dur * 0.75,
          startX: 0.29,
          startY: 0.68,
          endX: 0.29,
          endY: 0.68,
          startScale: 0.92,
          endScale: 0.92,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 11,
        },
        {
          id: `${idp}-f2`,
          name: 'Chớp nòng súng 2',
          type: 'muzzle_flash',
          pose: 'idle',
          startTime: 1.7,
          endTime: dur * 0.78,
          startX: 0.60,
          startY: 0.68,
          endX: 0.60,
          endY: 0.68,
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
      break;
    }

    case 'funeral_memorial': {
      actors.push(
        {
          id: `${idp}-tomb`,
          name: 'Bia mộ',
          type: 'tombstone',
          pose: 'idle',
          startTime: 0,
          endTime: dur,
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
          id: `${idp}-cof`,
          name: 'Quan tài',
          type: 'coffin',
          pose: 'idle',
          startTime: 0,
          endTime: antag ? dur * 0.45 : dur,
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
          id: `${idp}-dig`,
          name: 'Người đào huyệt',
          type: 'man',
          pose: 'dig',
          startTime: 0,
          endTime: antag ? dur * 0.25 : dur,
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
          id: `${idp}-mrn`,
          name: 'Người thân thương tiếc',
          type: 'man',
          pose: 'mourn',
          startTime: 0,
          endTime: antag ? dur * 0.25 : dur,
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
        }
      );
      if (antag && antagPoses) {
        actors.push(
          {
            id: `${idp}-flee`,
            name: 'Mọi người bỏ chạy',
            type: 'man',
            pose: 'run',
            startTime: dur * 0.24,
            endTime: dur * 0.55,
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
            id: `${idp}-ret`,
            name: `${ACTOR_VI_LABELS[antag]} quay lại`,
            type: antag,
            pose: antagPoses.attack,
            startTime: dur * 0.1,
            endTime: dur * 0.78,
            startX: -0.18,
            startY: 0.585,
            endX: 0.52,
            endY: 0.585,
            startScale: antagScale,
            endScale: antagScale,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'easeOut',
            opacity: 1,
            zIndex: 7,
          },
          {
            id: `${idp}-cof2`,
            name: 'Quan tài vỡ',
            type: 'coffin',
            pose: 'coffin_broken',
            startTime: dur * 0.45,
            endTime: dur,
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
            id: `${idp}-crk`,
            name: 'Vết nứt vách đá',
            type: 'ground_crack',
            pose: 'idle',
            startTime: dur * 0.45,
            endTime: dur,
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
          }
        );
      }
      break;
    }

    case 'happy_reunion': {
      actors.push(
        {
          id: `${idp}-p`,
          name: ACTOR_VI_LABELS[protag] || 'Nhân vật chính',
          type: protag,
          pose: 'walk',
          startTime: 0,
          endTime: dur,
          startX: 0.25,
          startY: gy,
          endX: 0.43,
          endY: gy,
          startScale: 0.94,
          endScale: 0.94,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 7,
        },
        {
          id: `${idp}-other`,
          name: ACTOR_VI_LABELS[comp || 'woman'] || 'Người thân',
          type: comp || (protag === 'woman' ? 'man' : 'woman'),
          pose: comp === 'dog' ? 'animal_walk' : 'walk',
          startTime: 0,
          endTime: dur,
          startX: 0.78,
          startY: gy,
          endX: 0.58,
          endY: gy,
          startScale: 0.94,
          endScale: 0.94,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 7,
        },
        {
          id: `${idp}-heart`,
          name: 'Đoàn tụ hạnh phúc',
          type: 'heart_icon',
          pose: 'idle',
          startTime: 1.0,
          endTime: dur,
          startX: 0.50,
          startY: gy - 0.19,
          endX: 0.50,
          endY: gy - 0.23,
          startScale: 0.85,
          endScale: 1.1,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 12,
        }
      );
      break;
    }

    case 'mystery_ending': {
      const target = antag || protag;
      const tPoses = getActorPoses(target);
      actors.push(
        {
          id: `${idp}-van`,
          name: `${ACTOR_VI_LABELS[target]} biến mất`,
          type: target,
          pose: tPoses.walk,
          startTime: 0,
          endTime: dur,
          startX: 0.42,
          startY: gy,
          endX: 0.92,
          endY: gy - 0.04,
          startScale: 0.95,
          endScale: 0.55,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeInOut',
          opacity: 0.65,
          zIndex: 6,
        },
        {
          id: `${idp}-qm`,
          name: 'Bí ẩn (?)',
          type: 'question_mark',
          pose: 'idle',
          startTime: 1.2,
          endTime: dur,
          startX: 0.5,
          startY: 0.42,
          endX: 0.5,
          endY: 0.40,
          startScale: 1.05,
          endScale: 1.15,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 0.9,
          zIndex: 12,
        }
      );
      break;
    }
  }

  return {
    id: `gen-beat-${beat.index}`,
    name: `${sceneNumber}. ${beat.actionLabel} [${beat.cameraPreset.replace('_', ' ').toUpperCase()}]`,
    kind: 'story',
    duration: dur,
    story: {
      background: beat.background,
      subtitle: opts.includeSubtitles ? beat.text : undefined,
      cameraPreset: beat.cameraPreset,
      cameraFocusX: beat.cameraFocusX,
      cameraFocusY: beat.cameraFocusY,
      cameraShake: beat.cameraShake,
      weather: beat.weather,
      cameraZoomStart: 1.0,
      cameraZoomEnd: 1.04,
      actors,
    },
  };
}
