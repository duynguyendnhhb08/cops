export type SceneKind = 'hook' | 'title' | 'map' | 'story';

export type BackgroundPreset =
  | 'riverbank'
  | 'cliff_graveyard'
  | 'jungle_village'
  | 'night_road'
  | 'village_square'
  | 'deep_forest'
  | 'ocean_boat'
  | 'mountain_bridge'
  | 'city_alley'
  | 'indoor_house'
  | 'hospital_room'
  | 'school_campus'
  | 'snow_mountain'
  | 'office_bank'
  | 'custom';

export type CameraShotPreset =
  | 'wide'
  | 'push_in'
  | 'pull_out'
  | 'pan_right'
  | 'pan_left'
  | 'close_up'
  | 'dutch_tilt'
  | 'impact_shake';

export type WeatherAtmosphere =
  | 'none'
  | 'rain'
  | 'storm'
  | 'snow'
  | 'fog'
  | 'fire_glow'
  | 'blood_vignette';

export type MapPreset =
  | 'indonesia'
  | 'vietnam'
  | 'india'
  | 'thailand'
  | 'usa'
  | 'brazil'
  | 'russia'
  | 'china'
  | 'africa'
  | 'custom';

export type ActorType =
  | 'woman'
  | 'man'
  | 'child'
  | 'police'
  | 'thief'
  | 'crowd'
  | 'ghost_shadow'
  | 'dog'
  | 'elephant'
  | 'tiger'
  | 'bear'
  | 'crocodile'
  | 'snake'
  | 'shark'
  | 'wolf'
  | 'car'
  | 'police_car'
  | 'ambulance'
  | 'helicopter'
  | 'boat'
  | 'coffin'
  | 'tombstone'
  | 'fire'
  | 'water_hose'
  | 'door_break'
  | 'phone_call'
  | 'explosion'
  | 'dust_cloud'
  | 'money_bag'
  | 'text_callout'
  | 'censor_mosaic'
  | 'blood_pool'
  | 'question_mark'
  | 'warning_mark'
  | 'speech_bubble'
  | 'heart_icon'
  | 'shock_lines'
  | 'roar_waves'
  | 'ground_crack'
  | 'muzzle_flash'
  | 'custom_sprite';

export type ActorPose =
  | 'idle'
  | 'walk'
  | 'run'
  | 'kneel'
  | 'fallen'
  | 'dig'
  | 'mourn'
  | 'hands_up'
  | 'knife_threat'
  | 'phone_hold'
  | 'hammer_attack'
  | 'spear_attack'
  | 'rifle_aim'
  | 'flashlight'
  | 'elephant_walk'
  | 'elephant_rear'
  | 'elephant_stomp'
  | 'elephant_fall'
  | 'animal_walk'
  | 'animal_attack'
  | 'animal_fall'
  | 'coffin_broken';

export type EasingType = 'linear' | 'easeIn' | 'easeOut' | 'easeInOut';

export interface StoryActor {
  id: string;
  name: string;
  type: ActorType;
  pose: ActorPose;
  startTime: number;
  endTime: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  startScale: number;
  endScale: number;
  startRotation: number;
  endRotation: number;
  flipX: boolean;
  easing: EasingType;
  opacity: number;
  zIndex: number;
  collarColor?: string;
  carryBasket?: boolean;
  calloutText?: string;
  mosaicWidth?: number;
  mosaicHeight?: number;
  mosaicBlockSize?: number;
  customImageUrl?: string;
}

export type HeroSubject =
  | 'elephant'
  | 'tiger'
  | 'bear'
  | 'crocodile'
  | 'snake'
  | 'shark'
  | 'wolf'
  | 'dog'
  | 'thief'
  | 'human'
  | 'mystery';

export interface HookSceneConfig {
  mediaType: 'video' | 'image' | 'demo_clip';
  mediaUrl?: string;
  caption?: string;
  heroSubject?: HeroSubject;
  zoomStart: number;
  zoomEnd: number;
  letterboxHeight: number;
}

export interface TitleSceneConfig {
  title: string;
  loadingText: string;
  imageUrl?: string;
  useDemoElephantPhoto: boolean;
  heroSubject?: HeroSubject;
  titleColor: string;
  barColor: string;
}

export interface MapSceneConfig {
  countryName: string;
  mapPreset: MapPreset;
  mapColor: string;
  pinX: number;
  pinY: number;
  pinColor: string;
  customMapUrl?: string;
}

export interface StorySceneConfig {
  background: BackgroundPreset;
  customBgUrl?: string;
  subtitle?: string;
  cameraPreset?: CameraShotPreset;
  cameraFocusX?: number; // 0..1 focal point for push_in / close_up / pull_out
  cameraFocusY?: number; // 0..1 focal point
  cameraShake?: number;  // 0..1 shake intensity
  weather?: WeatherAtmosphere;
  cameraZoomStart: number;
  cameraZoomEnd: number;
  actors: StoryActor[];
}

export interface Scene {
  id: string;
  name: string;
  kind: SceneKind;
  duration: number;
  hook?: HookSceneConfig;
  title?: TitleSceneConfig;
  map?: MapSceneConfig;
  story?: StorySceneConfig;
}

export interface WatermarkConfig {
  enabled: boolean;
  text: string;
  opacity: number;
  fontSize: number;
  drift: boolean;
}

export interface AudioConfig {
  enabled: boolean;
  mode: 'demo_retro' | 'custom_file' | 'mute';
  fileName?: string;
  fileUrl?: string;
  volume: number;
  sfxEnabled: boolean;
}

export interface ProjectData {
  id: string;
  title: string;
  fps: number;
  width: number;
  height: number;
  watermark: WatermarkConfig;
  audio: AudioConfig;
  scenes: Scene[];
}
