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
  fastPacing?: boolean;
  geminiApiKey?: string;
}

export type BeatArchetype =
  | 'walking_journey'
  | 'working_daily'
  | 'meeting_dialogue'
  | 'discovery_suspense'
  | 'intruder_hiding'
  | 'door_break_in'
  | 'robbery_threat'
  | 'call_for_help'
  | 'conflict_attack'
  | 'villagers_group'
  | 'chase_escape'
  | 'vehicle_drive'
  | 'explosion_crash'
  | 'water_boat'
  | 'fire_disaster'
  | 'fire_extinguish'
  | 'rescue_heroic'
  | 'hospital_recovery'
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
  calloutText?: string;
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
    id: 'bank-robbery-vn',
    label: 'Cướp ngân hàng & Cảnh sát vây bắt (VN)',
    emoji: '🏦',
    text: `Tại Việt Nam, buổi chiều yên tĩnh bên trong phòng giao dịch ngân hàng. Bất ngờ một tên cướp trùm đầu xông vào rút dao uy hiếp nhân viên giơ hai tay lên để lấy túi tiền. Một người dân nhanh trí nấp phía sau lén bấm điện thoại gọi cảnh sát 113 kêu cứu. Tên cướp ôm túi tiền chạy trốn ra con hẻm phố đêm đầy mưa. Ngay lập tức xe cảnh sát hú còi lao tới, cảnh sát rọi đèn pin bao vây bắt giữ tên cướp ngay tại chỗ.`,
  },
  {
    id: 'thief-rain-vn',
    label: 'Kẻ trộm phá cửa đêm bão (Việt Nam)',
    emoji: '🕵️',
    text: `Tại Việt Nam, một người phụ nữ sống một mình trong ngôi nhà gỗ yên tĩnh. Đêm hôm đó trời đổ mưa bão sấm sét dữ dội, cô bỗng nghe tiếng động lạ ngoài cửa sổ và giật mình nghi ngờ. Một kẻ trộm mặc áo trùm đầu đang rình rập tìm cách đột nhập bên ngoài trong khi cô hoảng sợ trốn trong nhà. Kẻ trộm đạp phá cửa xông vào khiến cô vội gọi 113 rồi vùng chạy ra con hẻm phố đêm kêu cứu. May mắn xe cảnh sát kịp thời lao tới bao vây bắt giữ tên trộm, người phụ nữ bình an trở về.`,
  },
  {
    id: 'dog-fire-rescue',
    label: 'Chú chó cứu em bé khỏi đám cháy',
    emoji: '🐕',
    text: `Ở một ngôi làng nhỏ yên bình, một cậu bé đang vui đùa cùng chú chó trung thành trước sân nhà. Chiều hôm đó bất ngờ một vụ nổ và đám cháy lớn bùng phát dữ dội bao trùm căn nhà gỗ. Cậu bé bị mắc kẹt hoảng loạn bên trong, còn chú chó chạy khắp làng sủa vang cầu cứu cả làng. Cả làng và đội cứu hộ mang vòi phun nước tới dập lửa giải cứu cậu bé rồi xe cứu thương đưa em vào bệnh viện cấp cứu. Cuối cùng cậu bé hồi phục và đoàn tụ hạnh phúc cùng chú chó giữa niềm vui của cả làng.`,
  },
  {
    id: 'snow-ghost-mountain',
    label: 'Bão tuyết & Bóng ma núi cao',
    emoji: '❄️',
    text: `Một người đàn ông đi bộ leo núi tuyết giữa cơn bão tuyết trắng xóa đầy sương mù. Bất ngờ anh nhìn thấy một bóng ma mờ ảo lơ lửng phía trước khiến anh hoảng sợ bỏ chạy qua cây cầu treo trên núi. Anh vội gọi điện cầu cứu đội cứu hộ giữa trời tuyết rơi dày đặc. Cuối cùng trực thăng cứu hộ bay tới rọi đèn tìm thấy và đưa anh trở về an toàn.`,
  },
  {
    id: 'tiger-storm-india',
    label: 'Hổ dữ đêm bão & Trực thăng (Ấn Độ)',
    emoji: '🐯',
    text: `Ở Ấn Độ, một người phụ nữ đi bộ qua khu làng yên bình vào buổi chiều. Khi cô bước vào rừng sâu đầy sương mù, cô bỗng nghe tiếng động lạ và dừng lại nhìn quanh. Bất ngờ một con hổ dữ lao ra tấn công dữ dội trong tiếng gầm kinh hoàng. Dân làng cầm búa và giáo chạy vào rừng giải cứu nhưng bị con hổ đuổi phải chạy qua cây cầu treo trên núi. Đêm đó trời đổ mưa bão sấm sét, người dân trốn trong nhà gỗ trong khi con hổ rình rập bên ngoài. Sáng hôm sau trực thăng cứu hộ và cảnh sát soi đèn tìm kiếm rồi đội thợ săn mang súng trường bắn hạ con hổ.`,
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
  hospital_room: 'Phòng bệnh viện (ECG)',
  school_campus: 'Trường học',
  snow_mountain: 'Núi tuyết',
  office_bank: 'Ngân hàng / Văn phòng',
  custom: 'Ảnh nền riêng',
};

const ACTOR_VI_LABELS: Partial<Record<ActorType, string>> = {
  woman: 'Người phụ nữ',
  man: 'Người đàn ông',
  child: 'Cậu bé / Học sinh',
  police: 'Cảnh sát / Cứu hộ',
  thief: 'Kẻ trộm / Tên cướp',
  crowd: 'Đám đông / Cả làng',
  ghost_shadow: 'Bóng ma bí ẩn',
  dog: 'Chú chó',
  elephant: 'Con voi',
  tiger: 'Con hổ',
  bear: 'Con gấu',
  crocodile: 'Cá sấu',
  snake: 'Trăn / Rắn',
  shark: 'Cá mập',
  wolf: 'Con sói',
  car: 'Ô tô',
  police_car: 'Xe cảnh sát (còi)',
  ambulance: 'Xe cứu thương',
  helicopter: 'Trực thăng',
  boat: 'Thuyền gỗ',
  fire: 'Đám cháy',
  water_hose: 'Vòi phun dập lửa',
  door_break: 'Phá cửa gỗ',
  phone_call: 'Gọi 113 / Cầu cứu',
  explosion: 'Vụ nổ',
  money_bag: 'Túi tiền',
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
  const padded = ` ${normText.replace(/[^a-z0-9]+/g, ' ')} `;
  return keywords.some((rawKw) => {
    const kw = rawKw.trim();
    if (!kw) return false;
    return padded.includes(` ${kw} `);
  });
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
  let protagonist: ActorType = 'man';
  if (hasAny(norm, ['cau be', 'em be', 'be gai', 'be trai', 'dua tre', 'hoc sinh', 'child', 'kid', 'boy'])) {
    protagonist = 'child';
  } else if (hasAny(norm, ['phu nu', 'co gai', 'nguoi me', 'ba lao', 'chi ', 'woman', 'girl', 'lady', 'giat'])) {
    protagonist = 'woman';
  } else if (hasAny(norm, ['canh sat', 'tham tu', 'officer', 'police']) && !hasAny(norm, ['phu nu', 'dan ong', 'tai xe', 'cau be', 'nhan vien'])) {
    protagonist = 'police';
  }

  let companion: ActorType | null = null;
  if (hasAny(norm, ['chu cho', 'con cho', 'cho nha', 'cun ', 'cho trung thanh', 'dog', 'puppy'])) {
    companion = 'dog';
  } else if (hasAny(norm, ['hai nguoi ban', 'vo chong', 'hai me con', 'ban than', 'friends', 'couple'])) {
    companion = protagonist === 'woman' ? 'man' : 'woman';
  }

  let antagonist: ActorType | null = null;
  if (hasAny(norm, ['bong ma', 'con ma', 'ma am', 'linh hon', 'ghost', 'phantom', 'spirit'])) antagonist = 'ghost_shadow';
  else if (hasAny(norm, ['ca map', 'shark', 'jaws'])) antagonist = 'shark';
  else if (hasAny(norm, ['ca sau', 'crocodile', 'alligator'])) antagonist = 'crocodile';
  else if (hasAny(norm, ['con soi', 'dan soi', 'cho soi', 'bay soi', 'soi du', 'wolf', 'wolves'])) antagonist = 'wolf';
  else if (hasAny(norm, ['con ho', 'ho du', 'ho vang', 'con cop', 'su tu', 'con bao', 'tiger', 'lion', 'leopard'])) antagonist = 'tiger';
  else if (hasAny(norm, ['con gau', 'gau xam', 'gau den', 'gau du', 'bear', 'grizzly'])) antagonist = 'bear';
  else if (hasAny(norm, ['con tran', 'tran khong lo', 'con ran', 'ran doc', 'anaconda', 'python', 'snake', 'cobra'])) antagonist = 'snake';
  else if (hasAny(norm, ['con voi', 'voi du', 'voi noi gian', 'hai con voi', 'elephant'])) antagonist = 'elephant';
  else if (hasAny(norm, ['ke trom', 'ten trom', 'ke cuop', 'ten cuop', 'ke la', 'sat nhan', 'dot nhap', 'bong den', 'thief', 'intruder', 'robber', 'killer', 'stranger'])) {
    antagonist = 'thief';
  }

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
  } else if (antagonist === 'ghost_shadow') {
    heroSubject = 'mystery';
  } else if (companion === 'dog') {
    heroSubject = 'dog';
  }

  const castSummary: string[] = [];
  castSummary.push(ACTOR_VI_LABELS[protagonist] || protagonist);
  if (companion) castSummary.push(ACTOR_VI_LABELS[companion] || companion);
  if (antagonist) castSummary.push(ACTOR_VI_LABELS[antagonist] || antagonist);
  if (hasAny(norm, ['xe canh sat', 'canh sat', 'kiem lam', 'cuu ho', 'police', 'ranger', 'rescuer'])) {
    castSummary.push('Cảnh sát / Cứu hộ');
  }
  if (hasAny(norm, ['dan lang', 'ca lang', 'dam dong', 'moi nguoi', 'villager', 'crowd'])) {
    castSummary.push('Đám đông / Dân làng');
  }
  if (hasAny(norm, ['xe cuu thuong', 'benh vien', 'ambulance', 'hospital'])) {
    castSummary.push('Cấp cứu / Bệnh viện');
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

  const firstLine = rawText.split(/\r?\n/)[0]?.trim() || '';
  if (/^(tieu de|title)\s*:/i.test(stripAccents(firstLine))) {
    return firstLine.replace(/^[^:]+:/, '').trim().toUpperCase();
  }
  if (firstLine.length >= 4 && firstLine.length <= 36 && !/[.!?]/.test(firstLine)) {
    return firstLine.toUpperCase();
  }

  if (hasAny(norm, ['cuop ngan hang', 'ngan hang', 'bank robbery'])) return 'BANK ROBBERY';
  if (cast.antagonist === 'ghost_shadow') return 'MOUNTAIN GHOST';
  if (cast.antagonist === 'elephant') return 'ANGRY ELEPHANT';
  if (cast.antagonist === 'tiger') return 'ANGRY TIGER';
  if (cast.antagonist === 'bear') return 'ANGRY BEAR';
  if (cast.antagonist === 'crocodile') return 'GIANT CROCODILE';
  if (cast.antagonist === 'shark') return 'GIANT SHARK';
  if (cast.antagonist === 'snake') return 'GIANT PYTHON';
  if (cast.antagonist === 'wolf') return 'WILD WOLF';
  if (cast.antagonist === 'thief') {
    return hasAny(norm, ['pha cua', 'dot nhap', 'dem mua']) ? 'NIGHT BREAK-IN' : 'THE NIGHT INTRUDER';
  }
  if (cast.companion === 'dog' && hasAny(norm, ['cuu', 'dam chay', 'fire', 'save'])) {
    return 'HEROIC DOG RESCUE';
  }
  if (hasAny(norm, ['dam chay', 'chay nha', 'fire'])) return 'FIRE RESCUE';
  return 'TRUE STORY';
}

function detectEndingTone(norm: string): string {
  if (hasAny(norm, ['doan tu', 'hanh phuc', 'hoi phuc', 'binh an', 'song sot', 'an toan', 'duoc cuu', 'survived', 'reunited', 'safe'])) {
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
  if (hasAny(norm, ['benh vien', 'cap cuu', 'phong benh', 'bac si', 'hospital', 'clinic', 'doctor'])) {
    return 'hospital_room';
  }
  if (hasAny(norm, ['ngan hang', 'phong giao dich', 'van phong', 'cua hang', 'tiem vang', 'bank', 'office', 'store', 'shop'])) {
    return 'office_bank';
  }
  if (hasAny(norm, ['truong hoc', 'lop hoc', 'san truong', 'school', 'classroom', 'campus'])) {
    return 'school_campus';
  }
  if (hasAny(norm, ['nui tuyet', 'bao tuyet', 'tuyet roi', 'tuyet trang', 'snow', 'blizzard', 'glacier'])) {
    return 'snow_mountain';
  }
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
  if (hasAny(norm, ['tuyet roi', 'bao tuyet', 'tuyet trang', 'snow', 'blizzard'])) {
    return 'snow';
  }
  if (hasAny(norm, ['sam set', 'mua bao', 'giong bao', 'con bao', 'storm', 'lightning', 'thunder'])) {
    return 'storm';
  }
  if (hasAny(norm, ['troi mua', 'con mua', 'mua lon', 'dem mua', 'day mua', 'rain', 'drizzle'])) {
    return 'rain';
  }
  if (hasAny(norm, ['dam chay', 'chay lon', 'chay nha', 'chay rung', 'boc chay', 'dot lua', 'ngon lua', 'khoi lua', 'dap lua', 'vu no', 'fire', 'flame', 'burn'])) {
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

/**
 * Splits complex multi-action sentences into fast, punchy visual cuts (so every action gets its own shot!).
 */
function splitScriptIntoDynamicCuts(raw: string, fastPacing: boolean): string[] {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const contentLines =
    lines.length > 1 &&
    (/^(tieu de|title)\s*:/i.test(stripAccents(lines[0])) ||
      (lines[0].length <= 36 && !/[.!?]/.test(lines[0])))
      ? lines.slice(1)
      : lines;

  const baseSentences = contentLines
    .join('\n')
    .split(/(?:\r?\n)+|(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 4);

  if (!fastPacing) return baseSentences.slice(0, 12);

  // Decompose long sentences (> 18 words) on strong Vietnamese/English action boundaries
  const cuts: string[] = [];
  const splitRegex = /\s+(?=(?:khiến |rồi |sau đó |nhưng |còn |trong khi |ngay lập tức |may mắn |cuối cùng |then |suddenly |however ))/i;

  for (const s of baseSentences) {
    const words = s.split(/\s+/);
    if (words.length >= 19) {
      const parts = s.split(splitRegex).map((p) => p.trim()).filter((p) => p.length > 8);
      if (parts.length > 1) {
        // Ensure no tiny orphan fragment
        const merged: string[] = [];
        for (const p of parts) {
          if (merged.length > 0 && p.split(/\s+/).length < 6) {
            merged[merged.length - 1] += ' ' + p;
          } else {
            merged.push(p);
          }
        }
        cuts.push(...merged);
        continue;
      }
    }
    cuts.push(s);
  }

  return cuts.slice(0, 14);
}

function classifyBeatStrictly(
  norm: string,
  index: number,
  total: number,
  bg: BackgroundPreset,
  antagonist: ActorType | null
): { archetype: BeatArchetype; actionLabel: string; hasViolence: boolean; calloutText?: string } {
  // 1. Hospital / Ambulance Recovery
  if (hasAny(norm, ['benh vien', 'cap cuu', 'xe cuu thuong', 'hoi phuc', 'hospital', 'ambulance'])) {
    return {
      archetype: 'hospital_recovery',
      actionLabel: 'Cấp cứu / Bệnh viện',
      hasViolence: false,
      calloutText: hasAny(norm, ['xe cuu thuong', 'cap cuu']) ? 'CẤP CỨU!' : undefined,
    };
  }
  // 2. Funeral / Graveyard
  if (hasAny(norm, ['dam tang', 'nghia trang', 'quan tai', 'vach da', 'dao huyet', 'funeral', 'grave', 'coffin'])) {
    return { archetype: 'funeral_memorial', actionLabel: 'Đám tang / Vách đá', hasViolence: false };
  }
  // 3. Door Break-in / Smashing through door
  if (hasAny(norm, ['pha cua', 'dap cua', 'xo cua', 'break door', 'kicked the door'])) {
    return {
      archetype: 'door_break_in',
      actionLabel: 'Phá cửa xông vào!',
      hasViolence: false,
      calloutText: 'RẦM!!',
    };
  }
  // 4. Police Arrival / Siren / Arrest (check BEFORE robbery/chase so "cảnh sát bắt giữ tên cướp" ALWAYS renders police arrest!)
  if (
    hasAny(norm, ['xe canh sat', 'bat giu', 'bao vay', 'cong an bat', 'canh sat bat', 'hu coi', 'police car', 'arrest']) ||
    (hasAny(norm, ['canh sat', 'cong an', 'police', 'officer']) &&
      !hasAny(norm, ['goi canh sat', 'goi dien', 'goi 113', 'call police']))
  ) {
    const isArrest = hasAny(norm, ['bat giu', 'bao vay', 'bi bat', 'arrest']);
    return {
      archetype: 'police_arrival',
      actionLabel: isArrest ? 'Xe cảnh sát vây bắt' : 'Cảnh sát tìm kiếm',
      hasViolence: false,
      calloutText: isArrest ? 'BẮT GIỮ!' : undefined,
    };
  }
  // 5. Phone Call 113 / 911 / Calling for Help
  if (hasAny(norm, ['dien thoai', 'goi 113', '113', '911', 'goi canh sat', 'goi dien', 'call police', 'phone'])) {
    return {
      archetype: 'call_for_help',
      actionLabel: 'Gọi điện cầu cứu 113',
      hasViolence: false,
      calloutText: '113!',
    };
  }
  // 6. Chase / Running Away (check BEFORE robbery_threat so "tên cướp ôm túi tiền chạy trốn" renders a real chase!)
  if (hasAny(norm, ['bo chay', 'vung chay', 'chay tron', 'thao chay', 'truy duoi', 'boi chay', 'flee', 'escape', 'chase', 'running'])) {
    return {
      archetype: 'chase_escape',
      actionLabel: 'Truy đuổi / Chạy trốn',
      hasViolence: false,
      calloutText: hasAny(norm, ['keu cuu', 'hoang so']) ? 'CỨU VỚI!' : undefined,
    };
  }
  // 7. Robbery / Knife Threat (ONLY active threat verbs, never bare noun "tên cướp"!)
  if (hasAny(norm, ['rut dao', 'cam dao', 'uy hiep', 'gio hai tay', 'cuop tien', 'cuop ngan hang', 'lay tui tien', 'robbery', 'knife', 'holdup'])) {
    return {
      archetype: 'robbery_threat',
      actionLabel: 'Uy hiếp / Cướp tài sản',
      hasViolence: false,
      calloutText: 'ĐỨNG IM!',
    };
  }
  // 6. Shootout — ONLY when guns/hunters/shooting explicitly appear
  if (hasAny(norm, ['sung', 'no sung', 'ban ha', 'ban duoi', 'tho san', 'rifle', 'gun', 'shoot'])) {
    return {
      archetype: 'shootout_climax',
      actionLabel: 'Đấu súng / Bắn hạ',
      hasViolence: true,
      calloutText: 'BẮN!',
    };
  }
  // 7. Fire Extinguish / Firefighting
  if (hasAny(norm, ['dap lua', 'voi phun', 'cuu hoa', 'extinguish', 'firefighter'])) {
    return {
      archetype: 'fire_extinguish',
      actionLabel: 'Phun nước dập lửa & Giải cứu',
      hasViolence: false,
      calloutText: 'DẬP LỬA!',
    };
  }
  // 8. Explosion / Crash
  if (hasAny(norm, ['vu no', 'phat no', 'no lon', 'do sap', 'explosion', 'blast'])) {
    return {
      archetype: 'explosion_crash',
      actionLabel: 'Vụ nổ & Cháy lớn',
      hasViolence: false,
      calloutText: 'BÙM!!',
    };
  }
  // 9. Happy Reunion / Peace / Safe Return
  if (
    index >= total - 2 &&
    hasAny(norm, ['doan tu', 'hanh phuc', 'binh an', 'niem vui', 'tro ve', 'an toan', 'reunited', 'happy', 'safe']) &&
    !hasAny(norm, ['bat giu', 'canh sat', 'dap lua', 'truc thang'])
  ) {
    return {
      archetype: 'happy_reunion',
      actionLabel: 'Đoàn tụ / Bình an',
      hasViolence: false,
      calloutText: 'AN TOÀN!',
    };
  }
  // 10. Mystery Vanished Ending
  if (
    index === total - 1 &&
    hasAny(norm, ['bien mat', 'khong dau vet', 'khong de lai', 'bi an', 'vanished', 'disappeared'])
  ) {
    return { archetype: 'mystery_ending', actionLabel: 'Biến mất bí ẩn', hasViolence: false };
  }
  // 11. Heroic Rescue / Helicopter (Police arrival already checked higher above!)
  if (hasAny(norm, ['giai cuu', 'cuu ho', 'truc thang', 'cuu song', 'tim thay', 'rescue', 'saved', 'helicopter'])) {
    return {
      archetype: 'rescue_heroic',
      actionLabel: 'Trực thăng / Đội cứu hộ',
      hasViolence: false,
      calloutText: 'ĐÃ TÌM THẤY!',
    };
  }
  // 13. Fire Disaster
  if (hasAny(norm, ['dam chay', 'chay lon', 'chay nha', 'chay rung', 'boc chay', 'dot lua', 'khoi lua', 'mac ket', 'fire', 'burn'])) {
    return {
      archetype: 'fire_disaster',
      actionLabel: 'Hỏa hoạn / Mắc kẹt',
      hasViolence: false,
      calloutText: 'CHÁY RỒI!',
    };
  }
  // 14. Hiding / Intruder at Home
  if (
    hasAny(norm, ['tron trong nha', 'khoa cua', 'rinh rap', 'dot nhap', 'an nap', 'hiding', 'intruder']) ||
    (bg === 'indoor_house' && antagonist !== null && index > 0)
  ) {
    return { archetype: 'intruder_hiding', actionLabel: 'Rình rập / Trốn trong nhà', hasViolence: false };
  }
  // 15. Villagers / Crowd confronting or alerting (strict 'cam giao' so 'giao dịch' never false-matches!)
  if (hasAny(norm, ['dan lang', 'ca lang', 'cam bua', 'cam giao', 'cay giao', 'bua va giao', 'duoi danh', 'sua vang', 'cau cuu', 'villager', 'spear', 'hammer', 'crowd'])) {
    return {
      archetype: 'villagers_group',
      actionLabel: 'Cả làng / Đám đông ứng cứu',
      hasViolence: false,
      calloutText: hasAny(norm, ['cau cuu', 'sua vang']) ? 'CỨU VỚI!' : undefined,
    };
  }
  // 17. Vehicle Driving / Braking
  if (hasAny(norm, ['o to', 'xe hoi', 'xe tai', 'lai xe', 'phanh gap', 'chan giua duong', 'car', 'truck', 'driving', 'brake'])) {
    return {
      archetype: 'vehicle_drive',
      actionLabel: 'Ô tô di chuyển / Phanh gấp',
      hasViolence: false,
      calloutText: hasAny(norm, ['phanh gap', 'chan giua']) ? 'KÍT!!' : undefined,
    };
  }
  // 18. Violent Attack / Bite
  if (hasAny(norm, ['tan cong', 'lao ra', 'lao toi', 'can ', 'ha ham', 'nhuom do', 'giet', 'danh nhau', 'attack', 'ambush', 'bite'])) {
    const severe = hasAny(norm, ['tan cong', 'can ', 'nhuom do', 'giet', 'du doi', 'kinh hoang', 'attack', 'bite', 'blood', 'kill']);
    return {
      archetype: 'conflict_attack',
      actionLabel: 'Tấn công bất ngờ!',
      hasViolence: severe,
      calloutText: 'GRÀO!!',
    };
  }
  // 19. Dialogue / Playing / Meeting
  if (hasAny(norm, ['hoi chuyen', 'noi chuyen', 'tranh cai', 'gap go', 'vui dua', 'choi cung', 'talk', 'ask', 'play', 'meet'])) {
    return { archetype: 'meeting_dialogue', actionLabel: 'Tương tác / Vui đùa', hasViolence: false };
  }
  // 20. Discovery / Hearing Noise / Spotting Ghost/Beast
  if (hasAny(norm, ['nghe tieng', 'giat minh', 'nghi ngo', 'bat ngo', 'bong ', 'nhin thay', 'nhin quanh', 'phat hien', 'troi len', 'heard', 'suddenly', 'spotted'])) {
    return { archetype: 'discovery_suspense', actionLabel: 'Phát hiện bất thường', hasViolence: false };
  }
  // 21. Water / Boat
  if (bg === 'ocean_boat' || (bg === 'riverbank' && hasAny(norm, ['giat', 'thuyen', 'cau ca', 'wash', 'boat', 'fish']))) {
    return { archetype: 'water_boat', actionLabel: 'Bên sông / Trên biển', hasViolence: false };
  }
  // 22. Daily Routine
  if (hasAny(norm, ['song mot minh', 'yen tinh', 'lam viec', 'giat', 'home', 'living', 'work'])) {
    return { archetype: 'working_daily', actionLabel: 'Bối cảnh yên bình', hasViolence: false };
  }
  return { archetype: 'walking_journey', actionLabel: 'Di chuyển / Khởi đầu', hasViolence: false };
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
      { preset: 'push_in', focusX: 0.54, focusY: 0.58, shake: 0 },
      { preset: 'dutch_tilt', focusX: 0.48, focusY: 0.58, shake: 0.08 },
      { preset: 'close_up', focusX: 0.54, focusY: 0.56, shake: 0 },
    ],
    intruder_hiding: [
      { preset: 'dutch_tilt', focusX: 0.42, focusY: 0.52, shake: 0.14 },
      { preset: 'push_in', focusX: 0.38, focusY: 0.5, shake: 0.12 },
    ],
    door_break_in: [
      { preset: 'impact_shake', focusX: 0.58, focusY: 0.58, shake: 0.85 },
      { preset: 'close_up', focusX: 0.6, focusY: 0.58, shake: 0.65 },
    ],
    robbery_threat: [
      { preset: 'dutch_tilt', focusX: 0.5, focusY: 0.64, shake: 0.2 },
      { preset: 'close_up', focusX: 0.5, focusY: 0.64, shake: 0.15 },
    ],
    call_for_help: [
      { preset: 'close_up', focusX: 0.52, focusY: 0.64, shake: 0.1 },
      { preset: 'push_in', focusX: 0.52, focusY: 0.64, shake: 0.1 },
    ],
    conflict_attack: [
      { preset: 'impact_shake', focusX: 0.52, focusY: 0.6, shake: 0.85 },
      { preset: 'close_up', focusX: 0.52, focusY: 0.6, shake: 0.55 },
      { preset: 'dutch_tilt', focusX: 0.5, focusY: 0.6, shake: 0.65 },
    ],
    villagers_group: [
      { preset: 'wide', focusX: 0.5, focusY: 0.66, shake: 0.2 },
      { preset: 'pull_out', focusX: 0.5, focusY: 0.66, shake: 0.2 },
    ],
    chase_escape: [
      { preset: 'pan_right', focusX: 0.54, focusY: 0.68, shake: 0.28 },
      { preset: 'pan_left', focusX: 0.46, focusY: 0.68, shake: 0.28 },
      { preset: 'dutch_tilt', focusX: 0.5, focusY: 0.68, shake: 0.3 },
    ],
    vehicle_drive: [
      { preset: 'pan_right', focusX: 0.52, focusY: 0.72, shake: 0.18 },
      { preset: 'push_in', focusX: 0.64, focusY: 0.72, shake: 0.22 },
    ],
    explosion_crash: [
      { preset: 'impact_shake', focusX: 0.5, focusY: 0.6, shake: 0.95 },
      { preset: 'pull_out', focusX: 0.5, focusY: 0.6, shake: 0.7 },
    ],
    water_boat: [
      { preset: 'wide', focusX: 0.5, focusY: 0.58, shake: 0.05 },
      { preset: 'push_in', focusX: 0.54, focusY: 0.58, shake: 0.08 },
    ],
    fire_disaster: [
      { preset: 'push_in', focusX: 0.5, focusY: 0.64, shake: 0.3 },
      { preset: 'dutch_tilt', focusX: 0.5, focusY: 0.64, shake: 0.28 },
    ],
    fire_extinguish: [
      { preset: 'wide', focusX: 0.5, focusY: 0.66, shake: 0.2 },
      { preset: 'pan_right', focusX: 0.52, focusY: 0.66, shake: 0.2 },
    ],
    rescue_heroic: [
      { preset: 'pull_out', focusX: 0.5, focusY: 0.56, shake: 0.12 },
      { preset: 'wide', focusX: 0.5, focusY: 0.58, shake: 0.1 },
    ],
    hospital_recovery: [
      { preset: 'push_in', focusX: 0.5, focusY: 0.58, shake: 0 },
      { preset: 'wide', focusX: 0.5, focusY: 0.58, shake: 0 },
    ],
    police_arrival: [
      { preset: 'pan_right', focusX: 0.5, focusY: 0.68, shake: 0.16 },
      { preset: 'pull_out', focusX: 0.5, focusY: 0.66, shake: 0.12 },
      { preset: 'push_in', focusX: 0.5, focusY: 0.66, shake: 0.12 },
    ],
    shootout_climax: [
      { preset: 'pull_out', focusX: 0.46, focusY: 0.62, shake: 0.45 },
      { preset: 'impact_shake', focusX: 0.48, focusY: 0.62, shake: 0.55 },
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
    case 'hospital_room':
    case 'office_bank':
    case 'indoor_house':
    case 'night_road':
    case 'city_alley':
      return 0.76;
    case 'school_campus':
    case 'snow_mountain':
      return 0.74;
    case 'village_square':
      return 0.72;
    default:
      return 0.73;
  }
}

function getActorPoses(type: ActorType): { walk: ActorPose; attack: ActorPose; fall: ActorPose } {
  if (type === 'elephant') {
    return { walk: 'elephant_walk', attack: 'elephant_rear', fall: 'elephant_fall' };
  }
  if (
    type === 'woman' ||
    type === 'man' ||
    type === 'child' ||
    type === 'police' ||
    type === 'thief' ||
    type === 'crowd'
  ) {
    return { walk: 'walk', attack: 'run', fall: 'fallen' };
  }
  return { walk: 'animal_walk', attack: 'animal_attack', fall: 'animal_fall' };
}

/**
 * PHASE 1: Reads the ENTIRE script first, splits complex multi-action sentences into fast dynamic cuts,
 * and produces a detailed ScriptPlan matching EVERY prop, vehicle, crowd, and beat in the script!
 */
export async function analyzeFullScript(opts: StoryGeneratorOptions): Promise<ScriptPlan> {
  const rawText = opts.storyText.trim() || SAMPLE_STORIES[0].text;
  const fullNorm = stripAccents(rawText);
  const fastPacing = opts.fastPacing !== false;
  const cuts = splitScriptIntoDynamicCuts(rawText, fastPacing);

  const country = detectCountryStrict(fullNorm);
  const cast = detectGlobalCast(fullNorm);
  const title = buildSmartTitle(rawText, fullNorm, opts.customTitle, cast);
  const endingTone = detectEndingTone(fullNorm);

  let currentBg: BackgroundPreset | null = null;
  let prevCam: CameraShotPreset | null = null;

  const beats: ScriptBeatPlan[] = cuts.map((clause, idx) => {
    const norm = stripAccents(clause);
    let bg = detectBackgroundForBeat(norm, currentBg, cast.antagonist);
    const weather = detectWeatherForBeat(norm);
    const { archetype, actionLabel, hasViolence, calloutText } = classifyBeatStrictly(
      norm,
      idx,
      cuts.length,
      bg,
      cast.antagonist
    );

    // Outdoor realism guard
    if (
      (bg === 'indoor_house' || bg === 'office_bank' || bg === 'hospital_room') &&
      (archetype === 'shootout_climax' ||
        archetype === 'vehicle_drive' ||
        archetype === 'chase_escape' ||
        hasAny(norm, ['truc thang', 'ra con hem', 'ra ngoai', 'khap lang', 'ca lang', 'xe canh sat', 'helicopter', 'outside']))
    ) {
      bg = hasAny(norm, ['hem', 'pho', 'city', 'alley'])
        ? 'city_alley'
        : hasAny(norm, ['lang', 'village'])
        ? 'village_square'
        : hasAny(norm, ['tuyet', 'snow'])
        ? 'snow_mountain'
        : cast.antagonist === 'shark'
        ? 'ocean_boat'
        : 'jungle_village';
    }
    currentBg = bg;

    const cam = pickCameraForArchetype(archetype, prevCam, idx);
    prevCam = cam.preset;

    // Collect exact cast & script-driven props for THIS shot
    const actorsInBeat: ActorType[] = [];
    const beatProtag: ActorType = hasAny(norm, ['cau be', 'em be', 'be ', 'hoc sinh', 'child', 'boy'])
      ? 'child'
      : hasAny(norm, ['phu nu', 'co ', 'nguoi me', 'woman', 'girl'])
      ? 'woman'
      : hasAny(norm, ['tai xe', 'dan ong', 'anh ', 'nhan vien', 'man', 'driver'])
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
        archetype === 'door_break_in' ||
        archetype === 'robbery_threat' ||
        archetype === 'chase_escape' ||
        archetype === 'shootout_climax' ||
        archetype === 'discovery_suspense' ||
        archetype === 'funeral_memorial' ||
        archetype === 'mystery_ending' ||
        hasAny(norm, ['trom', 'cuop', 'ke la', 'bong ma', 'ho', 'voi', 'gau', 'ca sau', 'ca map', 'soi', 'tran', 'bat giu']))
    ) {
      actorsInBeat.push(cast.antagonist);
    }
    if (archetype === 'police_arrival' || hasAny(norm, ['canh sat', 'kiem lam', 'police', 'officer'])) {
      actorsInBeat.push('police');
    }
    if (hasAny(norm, ['xe canh sat', 'hu coi', 'police car'])) actorsInBeat.push('police_car');
    if (hasAny(norm, ['xe cuu thuong', 'ambulance'])) actorsInBeat.push('ambulance');
    if (hasAny(norm, ['truc thang', 'helicopter'])) actorsInBeat.push('helicopter');
    if (hasAny(norm, ['o to', 'xe hoi', 'car']) && !actorsInBeat.includes('police_car')) actorsInBeat.push('car');
    if (hasAny(norm, ['ca lang', 'dan lang', 'moi nguoi', 'dam dong', 'crowd', 'villager'])) actorsInBeat.push('crowd');
    if (archetype === 'fire_disaster' || archetype === 'fire_extinguish' || archetype === 'explosion_crash' || hasAny(norm, ['dam chay', 'chay lon', 'chay nha', 'chay rung', 'boc chay', 'dot lua', 'dap lua', 'ngon lua', 'fire'])) {
      actorsInBeat.push('fire');
    }
    if (archetype === 'fire_extinguish') actorsInBeat.push('water_hose');
    if (archetype === 'door_break_in') actorsInBeat.push('door_break');
    if (archetype === 'call_for_help') actorsInBeat.push('phone_call');
    if (archetype === 'explosion_crash') actorsInBeat.push('explosion');
    if (hasAny(norm, ['tui tien', 'tien ', 'money', 'loot'])) actorsInBeat.push('money_bag');

    const uniqueActors = Array.from(new Set(actorsInBeat));
    const castLabels = uniqueActors.map((a) => ACTOR_VI_LABELS[a] || a);

    // Punchy viral pacing: 3.4s - 5.8s per shot (longer only for funeral/shootout)
    const baseDur =
      archetype === 'funeral_memorial'
        ? 9.0
        : archetype === 'shootout_climax'
        ? 7.0
        : fastPacing
        ? Math.max(3.4, Math.min(5.4, 2.7 + clause.split(/\s+/).length * 0.13))
        : Math.max(4.8, Math.min(7.2, 3.6 + clause.split(/\s+/).length * 0.14));

    return {
      id: `beat-${idx + 1}`,
      index: idx + 1,
      text: clause,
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
      calloutText,
    };
  });

  const introDur = (opts.includeHook ? 2.6 : 0) + 2.0 + (country ? 2.2 : 0);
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

  // Optional Gemini AI Full-Script Director
  const apiKey = opts.geminiApiKey?.trim();
  if (!apiKey) return localPlan;

  try {
    const prompt = `You are a master 9:16 silhouette storyboard director. Read the ENTIRE script below carefully BEFORE planning shots.
Split compound sentences into fast, exciting 3.5-5.5s shots so the video is NEVER monotonous. Follow the script 100% faithfully — NEVER invent animals, guns, or blood if not in the script.
Return a valid JSON ScriptPlan matching the reference schema.
Allowed background: "riverbank"|"cliff_graveyard"|"jungle_village"|"night_road"|"village_square"|"deep_forest"|"ocean_boat"|"mountain_bridge"|"city_alley"|"indoor_house"|"hospital_room"|"school_campus"|"snow_mountain"|"office_bank".
Allowed cameraPreset: "wide"|"push_in"|"pull_out"|"pan_right"|"pan_left"|"close_up"|"dutch_tilt"|"impact_shake" (NEVER repeat consecutively).
Allowed weather: "none"|"rain"|"storm"|"snow"|"fog"|"fire_glow"|"blood_vignette".
Allowed archetype: "walking_journey"|"working_daily"|"meeting_dialogue"|"discovery_suspense"|"intruder_hiding"|"door_break_in"|"robbery_threat"|"call_for_help"|"conflict_attack"|"villagers_group"|"chase_escape"|"vehicle_drive"|"explosion_crash"|"water_boat"|"fire_disaster"|"fire_extinguish"|"rescue_heroic"|"hospital_recovery"|"police_arrival"|"shootout_climax"|"funeral_memorial"|"happy_reunion"|"mystery_ending".
Allowed actorsInBeat: "woman"|"man"|"child"|"police"|"thief"|"crowd"|"ghost_shadow"|"dog"|"elephant"|"tiger"|"bear"|"crocodile"|"snake"|"shark"|"wolf"|"car"|"police_car"|"ambulance"|"helicopter"|"boat"|"fire"|"water_hose"|"door_break"|"phone_call"|"explosion"|"money_bag".
Set country to null if no specific country is in the script. Include short punchy calloutText (e.g. "RẦM!!", "113!", "CỨU VỚI!") only on dramatic beats.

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
          generationConfig: { responseMimeType: 'application/json', temperature: 0.3 },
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
        (opts.includeHook ? 2.6 : 0) +
        2.0 +
        (parsed.country ? 2.2 : 0) +
        parsed.beats.reduce((s, b) => s + (b.duration || 4.5), 0)
      ).toFixed(1)
    );
    return parsed;
  } catch (err) {
    return {
      ...localPlan,
      warnings: [
        `Không gọi được Gemini API (${err instanceof Error ? err.message : 'lỗi'}), đã dùng bộ đạo diễn toàn kịch bản nội bộ.`,
      ],
    };
  }
}

/**
 * PHASE 2: Builds rich, 3-phase micro-choreographed 9:16 scenes strictly from the reviewed ScriptPlan!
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
      duration: 2.6,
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
    duration: 2.0,
    title: {
      title: plan.title,
      loadingText: 'Loading...',
      useDemoElephantPhoto: plan.heroSubject === 'elephant',
      heroSubject: plan.heroSubject,
      titleColor: '#ffffff',
      barColor: '#ffffff',
    },
  });

  if (plan.country) {
    scenes.push({
      id: 'plan-map',
      name: `${scenes.length + 1}. Bản Đồ — ${plan.country.name}`,
      kind: 'map',
      duration: 2.2,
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
        a === 'ghost_shadow' ||
        a === 'elephant' ||
        a === 'tiger' ||
        a === 'bear' ||
        a === 'crocodile' ||
        a === 'snake' ||
        a === 'shark' ||
        a === 'wolf'
    ) || null;

  const hasHeli = beat.actorsInBeat.includes('helicopter');
  const hasPoliceCar = beat.actorsInBeat.includes('police_car');
  const hasAmbulance = beat.actorsInBeat.includes('ambulance');
  const hasCrowd = beat.actorsInBeat.includes('crowd');
  const hasMoney = beat.actorsInBeat.includes('money_bag');
  const antagPoses = antag ? getActorPoses(antag) : null;
  const antagScale = antag === 'thief' || antag === 'ghost_shadow' ? 0.96 : antag === 'elephant' ? 1.05 : 1.08;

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

  // Optional dramatic text callout burst synced to action peak!
  const addCallout = (text: string | undefined, startFrac = 0.25, cx = 0.5, cy = 0.34) => {
    if (!text) return;
    actors.push({
      id: `${idp}-call`,
      name: `Callout: ${text}`,
      type: 'text_callout',
      pose: 'idle',
      calloutText: text,
      startTime: dur * startFrac,
      endTime: Math.min(dur, dur * startFrac + 2.4),
      startX: cx,
      startY: cy,
      endX: cx,
      endY: cy - 0.03,
      startScale: 0.9,
      endScale: 1.02,
      startRotation: -4,
      endRotation: 2,
      flipX: false,
      easing: 'easeOut',
      opacity: 1,
      zIndex: 15,
    });
  };

  switch (beat.archetype) {
    case 'door_break_in': {
      // 3-Phase Mini-Movie: 0-30% victim scared inside -> 30% door explodes + RẦM!! -> 35-100% intruder charges in!
      actors.push(
        {
          id: `${idp}-v1`,
          name: 'Nạn nhân giật mình',
          type: protag,
          pose: 'mourn',
          startTime: 0,
          endTime: dur * 0.35,
          startX: 0.42,
          startY: gy,
          endX: 0.40,
          endY: gy,
          startScale: 0.92,
          endScale: 0.92,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 6,
        },
        {
          id: `${idp}-v2`,
          name: 'Nạn nhân giơ tay lùi lại',
          type: protag,
          pose: 'hands_up',
          startTime: dur * 0.35,
          endTime: dur,
          startX: 0.40,
          startY: gy,
          endX: 0.16,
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
          id: `${idp}-door`,
          name: 'Cánh cửa bị đạp tung!',
          type: 'door_break',
          pose: 'idle',
          startTime: dur * 0.25,
          endTime: dur,
          startX: 0.78,
          startY: gy - 0.14,
          endX: 0.76,
          endY: gy - 0.14,
          startScale: 1.1,
          endScale: 1.2,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 8,
        },
        {
          id: `${idp}-dust`,
          name: 'Bụi vỡ cửa',
          type: 'dust_cloud',
          pose: 'idle',
          startTime: dur * 0.25,
          endTime: dur * 0.75,
          startX: 0.78,
          startY: gy,
          endX: 0.65,
          endY: gy,
          startScale: 1.1,
          endScale: 1.4,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 0.85,
          zIndex: 9,
        },
        {
          id: `${idp}-in`,
          name: `${ACTOR_VI_LABELS[antag || 'thief']} xông vào`,
          type: antag || 'thief',
          pose: 'knife_threat',
          startTime: dur * 0.3,
          endTime: dur,
          startX: 0.95,
          startY: gy,
          endX: 0.56,
          endY: gy,
          startScale: 0.98,
          endScale: 1.02,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 9,
        }
      );
      addCallout(beat.calloutText || 'RẦM!!', 0.25, 0.72, 0.36);
      break;
    }

    case 'robbery_threat': {
      // Thief bursts in with knife -> Victim raises hands -> Grabs money bag!
      actors.push(
        {
          id: `${idp}-th`,
          name: 'Tên cướp rút dao',
          type: antag || 'thief',
          pose: 'knife_threat',
          startTime: 0,
          endTime: dur,
          startX: 0.16,
          startY: gy,
          endX: 0.38,
          endY: gy,
          startScale: 0.98,
          endScale: 1.0,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 8,
        },
        {
          id: `${idp}-emp`,
          name: 'Nhân viên giơ tay đầu hàng',
          type: protag,
          pose: 'hands_up',
          startTime: 0,
          endTime: dur,
          startX: 0.70,
          startY: gy,
          endX: 0.76,
          endY: gy,
          startScale: 0.92,
          endScale: 0.92,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 7,
        },
        {
          id: `${idp}-shk`,
          name: 'Hoảng sợ',
          type: 'shock_lines',
          pose: 'idle',
          startTime: 0.4,
          endTime: dur,
          startX: 0.73,
          startY: gy - 0.18,
          endX: 0.76,
          endY: gy - 0.18,
          startScale: 0.85,
          endScale: 0.85,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 11,
        }
      );
      if (hasMoney || hasAny(norm, ['tien', 'ngan hang', 'cuop'])) {
        actors.push({
          id: `${idp}-bag`,
          name: 'Túi tiền',
          type: 'money_bag',
          pose: 'idle',
          startTime: dur * 0.3,
          endTime: dur,
          startX: 0.58,
          startY: gy - 0.08,
          endX: 0.44,
          endY: gy - 0.06,
          startScale: 0.85,
          endScale: 0.95,
          startRotation: 0,
          endRotation: -12,
          flipX: false,
          easing: 'easeInOut',
          opacity: 1,
          zIndex: 9,
        });
      }
      addCallout(beat.calloutText || 'ĐỨNG IM!', 0.2, 0.42, 0.42);
      break;
    }

    case 'call_for_help': {
      actors.push(
        {
          id: `${idp}-caller`,
          name: 'Người gọi điện 113',
          type: protag,
          pose: 'phone_hold',
          startTime: 0,
          endTime: dur,
          startX: 0.46,
          startY: gy,
          endX: 0.48,
          endY: gy,
          startScale: 0.96,
          endScale: 0.96,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 7,
        },
        {
          id: `${idp}-ring`,
          name: 'Tín hiệu gọi 113',
          type: 'phone_call',
          pose: 'idle',
          calloutText: hasAny(norm, ['911']) ? '911!' : '113!',
          startTime: 0.3,
          endTime: dur,
          startX: 0.58,
          startY: gy - 0.21,
          endX: 0.58,
          endY: gy - 0.23,
          startScale: 0.95,
          endScale: 1.05,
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

    case 'explosion_crash': {
      actors.push(
        {
          id: `${idp}-exp`,
          name: 'Vụ nổ chói lòa!',
          type: 'explosion',
          pose: 'idle',
          startTime: 0.2,
          endTime: dur * 0.72,
          startX: 0.52,
          startY: gy - 0.08,
          endX: 0.52,
          endY: gy - 0.1,
          startScale: 0.85,
          endScale: 1.55,
          startRotation: 0,
          endRotation: 12,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 10,
        },
        {
          id: `${idp}-fire`,
          name: 'Ngọn lửa bùng phát',
          type: 'fire',
          pose: 'idle',
          startTime: dur * 0.35,
          endTime: dur,
          startX: 0.52,
          startY: gy + 0.01,
          endX: 0.52,
          endY: gy + 0.01,
          startScale: 1.1,
          endScale: 1.7,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 8,
        },
        {
          id: `${idp}-crk`,
          name: 'Rạn nứt mặt đất',
          type: 'ground_crack',
          pose: 'idle',
          startTime: 0.35,
          endTime: dur,
          startX: 0.52,
          startY: gy + 0.02,
          endX: 0.52,
          endY: gy + 0.02,
          startScale: 1.0,
          endScale: 1.15,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 0.9,
          zIndex: 5,
        }
      );
      addCallout(beat.calloutText || 'BÙM!!', 0.15, 0.5, 0.34);
      break;
    }

    case 'fire_extinguish': {
      // Rescuers spray white pressurized water jet into shrinking flames + crowd watching + child rescued!
      actors.push(
        {
          id: `${idp}-fire`,
          name: 'Đám cháy đang được dập',
          type: 'fire',
          pose: 'idle',
          startTime: 0,
          endTime: dur,
          startX: 0.72,
          startY: gy + 0.01,
          endX: 0.72,
          endY: gy + 0.01,
          startScale: 1.6,
          endScale: 0.35,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 0.95,
          zIndex: 7,
        },
        {
          id: `${idp}-hose`,
          name: 'Vòi phun nước áp lực',
          type: 'water_hose',
          pose: 'idle',
          startTime: 0.2,
          endTime: dur,
          startX: 0.30,
          startY: gy - 0.11,
          endX: 0.32,
          endY: gy - 0.11,
          startScale: 1.05,
          endScale: 1.05,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 9,
        },
        {
          id: `${idp}-res`,
          name: 'Lính cứu hỏa / Cứu hộ',
          type: 'police',
          pose: 'rifle_aim',
          startTime: 0,
          endTime: dur,
          startX: 0.18,
          startY: gy + 0.01,
          endX: 0.24,
          endY: gy + 0.01,
          startScale: 0.96,
          endScale: 0.96,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 8,
        }
      );
      if (hasCrowd) {
        actors.push({
          id: `${idp}-cr`,
          name: 'Dân làng hỗ trợ',
          type: 'crowd',
          pose: 'walk',
          startTime: 0.3,
          endTime: dur,
          startX: 0.05,
          startY: gy + 0.06,
          endX: 0.26,
          endY: gy + 0.06,
          startScale: 0.78,
          endScale: 0.78,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 0.9,
          zIndex: 6,
        });
      }
      addCallout(beat.calloutText || 'DẬP LỬA!', 0.2, 0.5, 0.36);
      break;
    }

    case 'hospital_recovery': {
      if (hasAmbulance && beat.background !== 'hospital_room') {
        actors.push({
          id: `${idp}-amb`,
          name: 'Xe cứu thương hú còi',
          type: 'ambulance',
          pose: 'idle',
          startTime: 0,
          endTime: dur,
          startX: -0.22,
          startY: gy + 0.02,
          endX: 0.52,
          endY: gy + 0.02,
          startScale: 0.9,
          endScale: 0.9,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 8,
        });
      } else {
        // Inside hospital room with animated ECG monitor!
        actors.push(
          {
            id: `${idp}-pat`,
            name: 'Bệnh nhân hồi phục',
            type: protag,
            pose: 'idle',
            startTime: 0,
            endTime: dur,
            startX: 0.36,
            startY: gy,
            endX: 0.38,
            endY: gy,
            startScale: 0.92,
            endScale: 0.92,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'easeOut',
            opacity: 1,
            zIndex: 7,
          },
          {
            id: `${idp}-doc`,
            name: 'Bác sĩ / Người thân',
            type: 'woman',
            pose: 'walk',
            startTime: 0.2,
            endTime: dur,
            startX: 0.85,
            startY: gy,
            endX: 0.58,
            endY: gy,
            startScale: 0.92,
            endScale: 0.92,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'easeOut',
            opacity: 1,
            zIndex: 7,
          },
          {
            id: `${idp}-h`,
            name: 'Hồi phục an toàn',
            type: 'heart_icon',
            pose: 'idle',
            startTime: dur * 0.45,
            endTime: dur,
            startX: 0.48,
            startY: gy - 0.2,
            endX: 0.48,
            endY: gy - 0.24,
            startScale: 0.8,
            endScale: 1.0,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'easeOut',
            opacity: 1,
            zIndex: 11,
          }
        );
      }
      addCallout(beat.calloutText, 0.25, 0.5, 0.32);
      break;
    }

    case 'police_arrival': {
      const isArrest = hasAny(norm, ['bat giu', 'bi bat', 'bao vay', 'arrest']);
      // Phase A: Flashing Police Car speeds in with dust!
      if (hasPoliceCar || beat.background === 'city_alley' || beat.background === 'night_road') {
        actors.push(
          {
            id: `${idp}-pcar`,
            name: 'Xe cảnh sát hú còi',
            type: 'police_car',
            pose: 'idle',
            startTime: 0,
            endTime: dur,
            startX: -0.25,
            startY: gy + 0.03,
            endX: 0.22,
            endY: gy + 0.03,
            startScale: 0.82,
            endScale: 0.82,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'easeOut',
            opacity: 1,
            zIndex: 5,
          },
          {
            id: `${idp}-dust`,
            name: 'Bụi phanh gấp',
            type: 'dust_cloud',
            pose: 'idle',
            startTime: 0.2,
            endTime: dur * 0.55,
            startX: 0.14,
            startY: gy + 0.04,
            endX: 0.02,
            endY: gy + 0.04,
            startScale: 0.9,
            endScale: 1.2,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'easeOut',
            opacity: 0.8,
            zIndex: 6,
          }
        );
      }
      // Phase B: Officers step in with flashlight beams & surround suspect
      actors.push(
        {
          id: `${idp}-pol1`,
          name: 'Cảnh sát 1',
          type: 'police',
          pose: 'flashlight',
          startTime: 0.3,
          endTime: dur,
          startX: 0.12,
          startY: gy + 0.02,
          endX: 0.34,
          endY: gy + 0.02,
          startScale: 0.95,
          endScale: 0.95,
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
          pose: isArrest ? 'rifle_aim' : 'flashlight',
          startTime: 0.5,
          endTime: dur,
          startX: 0.96,
          startY: gy + 0.02,
          endX: 0.78,
          endY: gy + 0.02,
          startScale: 0.95,
          endScale: 0.95,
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
          name: `${ACTOR_VI_LABELS[antag]} đầu hàng bị bắt`,
          type: antag,
          pose: 'hands_up',
          startTime: 0.2,
          endTime: dur,
          startX: 0.56,
          startY: gy + 0.02,
          endX: 0.56,
          endY: gy + 0.02,
          startScale: 0.94,
          endScale: 0.94,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 7,
        });
      }
      addCallout(beat.calloutText, 0.35, 0.54, 0.38);
      break;
    }

    case 'chase_escape': {
      // Dynamic chase with dust puffs & optional loot bag!
      const runner: ActorType = hasAny(norm, ['ten cuop om tui tien chay', 'ke trom chay', 'thief flee'])
        ? antag || 'thief'
        : protag;
      const chaser: ActorType | null = runner === antag ? 'police' : antag;

      actors.push(
        {
          id: `${idp}-run`,
          name: `${ACTOR_VI_LABELS[runner]} chạy tốc độ`,
          type: runner,
          pose: 'run',
          startTime: 0,
          endTime: dur,
          startX: 0.28,
          startY: gy,
          endX: 0.98,
          endY: gy,
          startScale: 0.92,
          endScale: 0.92,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 8,
        },
        {
          id: `${idp}-dust`,
          name: 'Bụi chạy nhanh',
          type: 'dust_cloud',
          pose: 'idle',
          startTime: 0.1,
          endTime: dur,
          startX: 0.22,
          startY: gy + 0.01,
          endX: 0.90,
          endY: gy + 0.01,
          startScale: 0.85,
          endScale: 0.95,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'linear',
          opacity: 0.75,
          zIndex: 6,
        },
        {
          id: `${idp}-shk`,
          name: 'Hoảng loạn',
          type: 'shock_lines',
          pose: 'idle',
          startTime: 0.15,
          endTime: dur * 0.85,
          startX: 0.30,
          startY: gy - 0.17,
          endX: 0.86,
          endY: gy - 0.17,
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
      if (hasMoney) {
        actors.push({
          id: `${idp}-bag`,
          name: 'Túi tiền bị cướp',
          type: 'money_bag',
          pose: 'idle',
          startTime: 0,
          endTime: dur,
          startX: 0.34,
          startY: gy - 0.07,
          endX: 1.04,
          endY: gy - 0.07,
          startScale: 0.72,
          endScale: 0.72,
          startRotation: 12,
          endRotation: 18,
          flipX: false,
          easing: 'linear',
          opacity: 1,
          zIndex: 9,
        });
      }
      if (chaser) {
        const cPoses = getActorPoses(chaser);
        actors.push({
          id: `${idp}-ch`,
          name: `${ACTOR_VI_LABELS[chaser]} truy đuổi`,
          type: chaser,
          pose: chaser === 'police' || chaser === 'thief' ? 'run' : cPoses.walk,
          startTime: 0.2,
          endTime: dur,
          startX: -0.14,
          startY: gy + 0.01,
          endX: 0.68,
          endY: gy + 0.01,
          startScale: chaser === 'police' ? 0.94 : antagScale,
          endScale: chaser === 'police' ? 0.94 : antagScale,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeIn',
          opacity: 1,
          zIndex: 8,
        });
      }
      addCallout(beat.calloutText, 0.2, 0.55, 0.38);
      break;
    }

    case 'fire_disaster': {
      actors.push(
        {
          id: `${idp}-f1`,
          name: 'Đám cháy lớn',
          type: 'fire',
          pose: 'idle',
          startTime: 0,
          endTime: dur,
          startX: 0.44,
          startY: gy + 0.02,
          endX: 0.44,
          endY: gy + 0.02,
          startScale: 1.35,
          endScale: 1.8,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 8,
        },
        {
          id: `${idp}-f2`,
          name: 'Lửa lan rộng',
          type: 'fire',
          pose: 'idle',
          startTime: 0.5,
          endTime: dur,
          startX: 0.68,
          startY: gy + 0.01,
          endX: 0.68,
          endY: gy + 0.01,
          startScale: 0.9,
          endScale: 1.45,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'easeOut',
          opacity: 0.95,
          zIndex: 7,
        },
        {
          id: `${idp}-vic`,
          name: `${ACTOR_VI_LABELS[protag]} mắc kẹt`,
          type: protag,
          pose: 'hands_up',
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
          id: `${idp}-w`,
          name: 'Báo động (!)',
          type: 'warning_mark',
          pose: 'idle',
          startTime: 0.2,
          endTime: dur,
          startX: 0.56,
          startY: gy - 0.19,
          endX: 0.56,
          endY: gy - 0.19,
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
      addCallout(beat.calloutText || 'CHÁY RỒI!', 0.2, 0.5, 0.34);
      break;
    }

    case 'villagers_group': {
      const isFleeing = hasAny(norm, ['bo chay', 'chay tron', 'thao chay', 'duoi', 'flee']);
      const useWeapons = hasAny(norm, ['bua', 'giao', 'duoi danh', 'spear', 'hammer']);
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
          endX: 0.52,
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
        actors.push(
          {
            id: `${idp}-comp`,
            name: `${ACTOR_VI_LABELS[comp]} chạy gọi cứu`,
            type: comp,
            pose: comp === 'dog' ? 'animal_attack' : 'run',
            startTime: 0,
            endTime: dur,
            startX: 0.18,
            startY: gy + 0.02,
            endX: 0.54,
            endY: gy + 0.02,
            startScale: 0.96,
            endScale: 0.96,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'easeOut',
            opacity: 1,
            zIndex: 9,
          },
          {
            id: `${idp}-bark`,
            name: 'Tiếng sủa vang',
            type: 'roar_waves',
            pose: 'idle',
            startTime: 0.3,
            endTime: dur,
            startX: 0.46,
            startY: gy - 0.05,
            endX: 0.62,
            endY: gy - 0.05,
            startScale: 0.72,
            endScale: 0.85,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'easeOut',
            opacity: 0.9,
            zIndex: 11,
          }
        );
      }
      if (useWeapons) {
        actors.push(
          {
            id: `${idp}-v1`,
            name: 'Dân làng cầm búa',
            type: 'man',
            pose: 'hammer_attack',
            startTime: 0.15,
            endTime: isFleeing ? dur * 0.55 : dur,
            startX: 0.04,
            startY: gy + 0.06,
            endX: 0.24,
            endY: gy + 0.06,
            startScale: 0.94,
            endScale: 0.94,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'easeOut',
            opacity: 1,
            zIndex: 9,
          },
          {
            id: `${idp}-v2`,
            name: 'Dân làng cầm giáo',
            type: 'man',
            pose: 'spear_attack',
            startTime: 0.35,
            endTime: isFleeing ? dur * 0.6 : dur,
            startX: 0.96,
            startY: gy + 0.06,
            endX: 0.74,
            endY: gy + 0.06,
            startScale: 0.94,
            endScale: 0.94,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'easeOut',
            opacity: 1,
            zIndex: 9,
          }
        );
      } else {
        // Rich Crowd of 3-4 villagers running in!
        actors.push({
          id: `${idp}-cr`,
          name: 'Cả làng đổ ra ứng cứu',
          type: 'crowd',
          pose: 'run',
          startTime: 0.2,
          endTime: dur,
          startX: 0.92,
          startY: gy + 0.04,
          endX: 0.62,
          endY: gy + 0.04,
          startScale: 0.88,
          endScale: 0.92,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 8,
        });
      }
      addCallout(beat.calloutText, 0.25, 0.52, 0.36);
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
          startX: 0.62,
          startY: gy,
          endX: 0.58,
          endY: gy,
          startScale: 0.92,
          endScale: 0.92,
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
          startTime: 0.5,
          endTime: dur,
          startX: 0.60,
          startY: gy - 0.17,
          endX: 0.60,
          endY: gy - 0.17,
          startScale: 0.88,
          endScale: 0.92,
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
          startTime: 0.9,
          endTime: dur,
          startX: -0.15,
          startY: beat.background === 'indoor_house' ? 0.46 : gy + 0.01,
          endX: beat.background === 'indoor_house' ? 0.36 : 0.28,
          endY: beat.background === 'indoor_house' ? 0.46 : gy + 0.01,
          startScale: beat.background === 'indoor_house' ? 0.65 : antagScale,
          endScale: beat.background === 'indoor_house' ? 0.74 : antagScale,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: beat.background === 'indoor_house' ? 0.82 : 1,
          zIndex: beat.background === 'indoor_house' ? 4 : 7,
        });
      }
      break;
    }

    case 'intruder_hiding': {
      actors.push(
        {
          id: `${idp}-hide`,
          name: `${ACTOR_VI_LABELS[protag]} trốn trong nhà`,
          type: protag,
          pose: 'mourn',
          startTime: 0,
          endTime: dur,
          startX: 0.66,
          startY: gy,
          endX: 0.68,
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
          startTime: 0.6,
          endTime: dur,
          startX: 0.66,
          startY: gy - 0.18,
          endX: 0.66,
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
          name: `${ACTOR_VI_LABELS[antag]} rình ngoài cửa sổ`,
          type: antag,
          pose: antag === 'thief' ? 'walk' : antagPoses.attack,
          startTime: 0.4,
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
          opacity: beat.background === 'indoor_house' ? 0.86 : 1,
          zIndex: 4,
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
          startTime: 0.3,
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
          endTime: 2.0,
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
            startX: 0.24,
            startY: gy + 0.01,
            endX: 0.42,
            endY: gy + 0.01,
            startScale: antagScale * 1.1,
            endScale: antagScale * 1.15,
            startRotation: 0,
            endRotation: 0,
            flipX: false,
            easing: 'easeOut',
            opacity: 1,
            zIndex: 7,
          },
          {
            id: `${idp}-roar`,
            name: 'Tiếng gầm',
            type: 'roar_waves',
            pose: 'idle',
            startTime: 0.15,
            endTime: dur * 0.7,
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
      if (beat.hasViolence && opts.includeCensor) {
        actors.push(
          {
            id: `${idp}-blood`,
            name: 'Vũng máu',
            type: 'blood_pool',
            pose: 'idle',
            startTime: 0.8,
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
            startTime: 0.65,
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
      addCallout(beat.calloutText, 0.18, 0.45, 0.36);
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
          startScale: 0.96,
          endScale: 1.04,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 10,
        });
      }
      actors.push(
        {
          id: `${idp}-res`,
          name: 'Đội cứu hộ',
          type: 'police',
          pose: 'flashlight',
          startTime: 0,
          endTime: dur,
          startX: 0.14,
          startY: gy + 0.02,
          endX: 0.40,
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
          name: `${ACTOR_VI_LABELS[protag]} được tìm thấy`,
          type: protag,
          pose: 'hands_up',
          startTime: 0.2,
          endTime: dur,
          startX: 0.64,
          startY: gy + 0.02,
          endX: 0.54,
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
      addCallout(beat.calloutText, 0.35, 0.55, 0.38);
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
          startTime: 0.4,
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
          startTime: 0.4,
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
          startTime: 1.2,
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
          startTime: 1.4,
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

    case 'happy_reunion': {
      actors.push(
        {
          id: `${idp}-p`,
          name: ACTOR_VI_LABELS[protag] || 'Nhân vật chính',
          type: protag,
          pose: 'walk',
          startTime: 0,
          endTime: dur,
          startX: 0.26,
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
          startX: 0.76,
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
          startTime: 0.8,
          endTime: dur,
          startX: 0.50,
          startY: gy - 0.19,
          endX: 0.50,
          endY: gy - 0.23,
          startScale: 0.85,
          endScale: 1.12,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 1,
          zIndex: 12,
        }
      );
      if (hasCrowd) {
        actors.push({
          id: `${idp}-cr`,
          name: 'Cả làng chúc mừng',
          type: 'crowd',
          pose: 'hands_up',
          startTime: 0.4,
          endTime: dur,
          startX: 0.16,
          startY: gy + 0.06,
          endX: 0.18,
          endY: gy + 0.06,
          startScale: 0.74,
          endScale: 0.74,
          startRotation: 0,
          endRotation: 0,
          flipX: false,
          easing: 'easeOut',
          opacity: 0.88,
          zIndex: 5,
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
        actors.push({
          id: `${idp}-blk`,
          name: `${ACTOR_VI_LABELS[antag]} chặn đường`,
          type: antag,
          pose: antag === 'thief' ? 'idle' : antagPoses.attack,
          startTime: 0.8,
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
        });
      }
      addCallout(beat.calloutText, 0.35, 0.44, 0.44);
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
          name: 'Người thân',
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
          startTime: 0.9,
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
          endX: 0.38,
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
          endX: 0.60,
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
          name: 'Tương tác',
          type: comp === 'dog' ? 'heart_icon' : 'speech_bubble',
          pose: 'idle',
          startTime: 0.5,
          endTime: dur,
          startX: 0.50,
          startY: gy - 0.19,
          endX: 0.50,
          endY: gy - 0.21,
          startScale: 0.85,
          endScale: 0.92,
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

    default: {
      // walking_journey, working_daily, water_boat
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
        startX: beat.archetype === 'walking_journey' ? 0.84 : 0.54,
        startY: gy,
        endX: beat.archetype === 'walking_journey' ? 0.34 : 0.50,
        endY: gy,
        startScale: 0.92,
        endScale: 0.92,
        startRotation: 0,
        endRotation: 0,
        flipX: beat.archetype === 'walking_journey' && protag !== 'woman',
        easing: 'easeOut',
        opacity: 1,
        zIndex: 6,
      });
      if (comp) {
        actors.push({
          id: `${idp}-c`,
          name: ACTOR_VI_LABELS[comp] || 'Bạn đồng hành',
          type: comp,
          pose: comp === 'dog' ? 'animal_walk' : 'walk',
          startTime: 0.15,
          endTime: dur,
          startX: 0.30,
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
      if (beat.background === 'office_bank') {
        actors.push({
          id: `${idp}-staff`,
          name: 'Nhân viên giao dịch',
          type: 'woman',
          pose: 'idle',
          startTime: 0,
          endTime: dur,
          startX: 0.72,
          startY: gy,
          endX: 0.72,
          endY: gy,
          startScale: 0.9,
          endScale: 0.9,
          startRotation: 0,
          endRotation: 0,
          flipX: true,
          easing: 'linear',
          opacity: 1,
          zIndex: 5,
        });
      }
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
