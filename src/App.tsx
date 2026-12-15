import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CloudDownload,
  Code2,
  Download,
  Film,
  FilePlus,
  Flame,
  Image,
  MapPin,
  Pause,
  Play,
  Plus,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Trash2,
  Volume2,
  VolumeX,
  Wand2,
  X,
} from 'lucide-react';
import { InspectorPanel } from './components/InspectorPanel';
import { StoryGeneratorPanel } from './components/StoryGeneratorPanel';
import { TimelinePanel } from './components/TimelinePanel';
import { UpdateModal } from './components/UpdateModal';
import { LiveAudioPlayer } from './engine/audioEngine';
import { ExportProgress, exportProjectVideo } from './engine/exporter';
import {
  APP_VERSION,
  checkForUpdates,
  UpdateCheckResult,
} from './engine/updater';
import {
  findSceneAtTime,
  getActorTransformAt,
  getTotalDuration,
  MediaCache,
  renderFrame,
} from './engine/renderer';
import {
  analyzeFullScript,
  buildProjectFromPlan,
  ScriptPlan,
  StoryGeneratorOptions,
} from './engine/storyGenerator';
import {
  createAngryElephantPreset,
  createBlankStoryTemplate,
} from './presets/angryElephantPreset';
import { ActorPose, ActorType, ProjectData, Scene, SceneKind, StoryActor } from './types';

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  const tenths = Math.floor((sec % 1) * 10);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${tenths}`;
}

const ACTOR_PALETTE: {
  type: ActorType;
  label: string;
  defaultPose: ActorPose;
  emoji: string;
}[] = [
  { type: 'woman', label: 'Woman', defaultPose: 'walk', emoji: '🚶‍♀️' },
  { type: 'man', label: 'Man / Hunter', defaultPose: 'walk', emoji: '🚶' },
  { type: 'child', label: 'Child', defaultPose: 'walk', emoji: '🧒' },
  { type: 'police', label: 'Police / Ranger', defaultPose: 'flashlight', emoji: '👮' },
  { type: 'thief', label: 'Intruder / Thief', defaultPose: 'knife_threat', emoji: '🕵️' },
  { type: 'crowd', label: 'Crowd (3-4 People)', defaultPose: 'run', emoji: '👥' },
  { type: 'ghost_shadow', label: 'Ghost Shadow', defaultPose: 'idle', emoji: '👻' },
  { type: 'dog', label: 'Faithful Dog', defaultPose: 'animal_walk', emoji: '🐕' },
  { type: 'elephant', label: 'Elephant', defaultPose: 'elephant_walk', emoji: '🐘' },
  { type: 'tiger', label: 'Tiger', defaultPose: 'animal_walk', emoji: '🐯' },
  { type: 'bear', label: 'Bear', defaultPose: 'animal_walk', emoji: '🐻' },
  { type: 'crocodile', label: 'Crocodile', defaultPose: 'animal_walk', emoji: '🐊' },
  { type: 'snake', label: 'Giant Python', defaultPose: 'animal_walk', emoji: '🐍' },
  { type: 'shark', label: 'Shark', defaultPose: 'animal_walk', emoji: '🦈' },
  { type: 'wolf', label: 'Wolf', defaultPose: 'animal_walk', emoji: '🐺' },
  { type: 'car', label: 'Car / Vehicle', defaultPose: 'idle', emoji: '🚗' },
  { type: 'police_car', label: 'Police Car (Siren)', defaultPose: 'idle', emoji: '🚓' },
  { type: 'ambulance', label: 'Ambulance (Siren)', defaultPose: 'idle', emoji: '🚑' },
  { type: 'helicopter', label: 'Helicopter', defaultPose: 'idle', emoji: '🚁' },
  { type: 'fire', label: 'Fire / Flames', defaultPose: 'idle', emoji: '🔥' },
  { type: 'water_hose', label: 'Water Hose Jet', defaultPose: 'idle', emoji: '💦' },
  { type: 'door_break', label: 'Door Shatter', defaultPose: 'idle', emoji: '🚪' },
  { type: 'phone_call', label: 'Call 113 / 911', defaultPose: 'idle', emoji: '📞' },
  { type: 'explosion', label: 'Explosion Blast', defaultPose: 'idle', emoji: '💣' },
  { type: 'money_bag', label: 'Money Bag ($)', defaultPose: 'idle', emoji: '💰' },
  { type: 'text_callout', label: 'Text Callout', defaultPose: 'idle', emoji: '🗯️' },
  { type: 'censor_mosaic', label: 'Censor Mosaic', defaultPose: 'idle', emoji: '🟪' },
  { type: 'blood_pool', label: 'Blood Pool', defaultPose: 'idle', emoji: '🩸' },
  { type: 'question_mark', label: 'Question (?)', defaultPose: 'idle', emoji: '❓' },
  { type: 'warning_mark', label: 'Alert (!)', defaultPose: 'idle', emoji: '❗' },
  { type: 'speech_bubble', label: 'Dialogue (...)', defaultPose: 'idle', emoji: '💬' },
  { type: 'heart_icon', label: 'Reunion Heart', defaultPose: 'idle', emoji: '❤️' },
  { type: 'shock_lines', label: 'Panic Marks', defaultPose: 'idle', emoji: '⚡' },
  { type: 'roar_waves', label: 'Roar Waves', defaultPose: 'idle', emoji: '📢' },
  { type: 'ground_crack', label: 'Ground Crack', defaultPose: 'idle', emoji: '💥' },
  { type: 'muzzle_flash', label: 'Muzzle Flash', defaultPose: 'idle', emoji: '🔫' },
  { type: 'boat', label: 'Wooden Boat', defaultPose: 'idle', emoji: '🛶' },
  { type: 'coffin', label: 'Coffin', defaultPose: 'idle', emoji: '⚰️' },
  { type: 'tombstone', label: 'Tombstone', defaultPose: 'idle', emoji: '🪦' },
  { type: 'custom_sprite', label: 'Custom PNG', defaultPose: 'idle', emoji: '🖼️' },
];

export default function App() {
  const [project, setProject] = useState<ProjectData>(() => createAngryElephantPreset());
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedActorId, setSelectedActorId] = useState<string | null>(null);
  const [dragTarget, setDragTarget] = useState<'start' | 'end'>('start');
  const [leftTab, setLeftTab] = useState<'auto' | 'scenes'>('auto');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [scriptPlan, setScriptPlan] = useState<ScriptPlan | null>(null);

  // Modals
  const [jsonModalOpen, setJsonModalOpen] = useState(false);
  const [jsonDraft, setJsonDraft] = useState('');
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [exportState, setExportState] = useState<ExportProgress | null>(null);
  const [exportDownloadUrl, setExportDownloadUrl] = useState<{
    url: string;
    fileName: string;
  } | null>(null);
  const [updateModalOpen, setUpdateModalOpen] = useState(false);
  const [checkingUpdate, setCheckingUpdate] = useState(false);
  const [updateResult, setUpdateResult] = useState<UpdateCheckResult | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mediaCacheRef = useRef<MediaCache>({ images: new Map(), videos: new Map() });
  const audioPlayerRef = useRef<LiveAudioPlayer>(new LiveAudioPlayer());
  const draggingRef = useRef<{ kind: 'actor' | 'pin'; actorId?: string } | null>(null);

  const totalDuration = useMemo(() => getTotalDuration(project), [project]);
  const activeInfo = useMemo(
    () => findSceneAtTime(project, currentTime),
    [project, currentTime]
  );
  const activeScene = activeInfo?.scene ?? null;
  const activeSceneStart = activeInfo?.sceneStart ?? 0;
  const localTime = activeInfo?.localTime ?? 0;

  const selectedActor = useMemo(() => {
    if (!activeScene?.story || !selectedActorId) return null;
    return activeScene.story.actors.find((a) => a.id === selectedActorId) ?? null;
  }, [activeScene, selectedActorId]);

  // Auto-check GitHub for updates on startup
  const runUpdateCheck = useCallback(async () => {
    setCheckingUpdate(true);
    const res = await checkForUpdates();
    setUpdateResult(res);
    setCheckingUpdate(false);
  }, []);

  useEffect(() => {
    runUpdateCheck();
  }, [runUpdateCheck]);

  // Prepare audio buffer whenever audio config or duration changes
  useEffect(() => {
    let cancelled = false;
    audioPlayerRef.current.prepare(project.audio, totalDuration).then(() => {
      if (!cancelled && isPlaying) {
        audioPlayerRef.current.start(currentTime);
      }
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project.audio, totalDuration]);

  // Render canvas whenever state or time updates
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    // Sync any uploaded hook video element
    if (
      activeScene?.kind === 'hook' &&
      activeScene.hook?.mediaType === 'video' &&
      activeScene.hook.mediaUrl
    ) {
      const vid = mediaCacheRef.current.videos.get(activeScene.hook.mediaUrl);
      if (vid && vid.readyState >= 2) {
        const target = localTime % Math.max(0.5, vid.duration || 10);
        if (Math.abs(vid.currentTime - target) > 0.12) {
          vid.currentTime = target;
        }
      }
    }

    renderFrame(ctx, project, currentTime, mediaCacheRef.current, {
      selectedActorId,
      showGuides: !isPlaying,
    });
  }, [project, currentTime, selectedActorId, isPlaying, activeScene, localTime]);

  // Playback animation loop
  useEffect(() => {
    if (!isPlaying) {
      audioPlayerRef.current.stop();
      return;
    }

    audioPlayerRef.current.start(currentTime);
    let last = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.max(0, Math.min(0.1, (now - last) / 1000));
      last = now;
      setCurrentTime((prev) => {
        const next = prev + dt;
        if (next >= totalDuration) {
          audioPlayerRef.current.start(0);
          return 0;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      audioPlayerRef.current.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, totalDuration]);

  // Keyboard shortcuts (Space = Play/Pause)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleSeek = useCallback(
    (t: number) => {
      const clamped = Math.max(0, Math.min(totalDuration, t));
      setCurrentTime(clamped);
      if (isPlaying) {
        audioPlayerRef.current.start(clamped);
      }
    },
    [totalDuration, isPlaying]
  );

  const handleSelectScene = (sceneId: string) => {
    let cursor = 0;
    for (const s of project.scenes) {
      if (s.id === sceneId) {
        handleSeek(cursor + 0.05);
        setSelectedActorId(null);
        return;
      }
      cursor += s.duration;
    }
  };

  const handleUpdateScene = (sceneId: string, updater: (s: Scene) => Scene) => {
    setProject((prev) => ({
      ...prev,
      scenes: prev.scenes.map((s) => (s.id === sceneId ? updater(s) : s)),
    }));
  };

  const handleUpdateActor = (actorId: string, updater: (a: StoryActor) => StoryActor) => {
    if (!activeScene) return;
    handleUpdateScene(activeScene.id, (s) => {
      if (!s.story) return s;
      return {
        ...s,
        story: {
          ...s.story,
          actors: s.story.actors.map((a) => (a.id === actorId ? updater(a) : a)),
        },
      };
    });
  };

  const handleDeleteActor = (actorId: string) => {
    if (!activeScene) return;
    handleUpdateScene(activeScene.id, (s) => {
      if (!s.story) return s;
      return {
        ...s,
        story: {
          ...s.story,
          actors: s.story.actors.filter((a) => a.id !== actorId),
        },
      };
    });
    if (selectedActorId === actorId) setSelectedActorId(null);
  };

  const handleDuplicateActor = (actorId: string) => {
    if (!activeScene?.story) return;
    const orig = activeScene.story.actors.find((a) => a.id === actorId);
    if (!orig) return;
    const clone: StoryActor = {
      ...orig,
      id: `actor-${Date.now()}`,
      name: `${orig.name} Copy`,
      startX: Math.min(0.95, orig.startX + 0.06),
      endX: Math.min(0.95, orig.endX + 0.06),
    };
    handleUpdateScene(activeScene.id, (s) => ({
      ...s,
      story: { ...s.story!, actors: [...s.story!.actors, clone] },
    }));
    setSelectedActorId(clone.id);
  };

  const handleAddScene = (kind: SceneKind) => {
    const id = `scene-${Date.now()}`;
    const idx = project.scenes.length + 1;
    let newScene: Scene;
    if (kind === 'hook') {
      newScene = {
        id,
        name: `${idx}. Hook Clip`,
        kind: 'hook',
        duration: 3.5,
        hook: { mediaType: 'demo_clip', zoomStart: 1, zoomEnd: 1.08, letterboxHeight: 0.45 },
      };
    } else if (kind === 'title') {
      newScene = {
        id,
        name: `${idx}. Title Card`,
        kind: 'title',
        duration: 2.5,
        title: {
          title: 'NEW STORY',
          loadingText: 'Loading...',
          useDemoElephantPhoto: true,
          titleColor: '#ffffff',
          barColor: '#ffffff',
        },
      };
    } else if (kind === 'map') {
      newScene = {
        id,
        name: `${idx}. Map Pin`,
        kind: 'map',
        duration: 2.5,
        map: {
          countryName: 'VIETNAM',
          mapPreset: 'vietnam',
          mapColor: '#1a66ff',
          pinX: 0.52,
          pinY: 0.48,
          pinColor: '#f44336',
        },
      };
    } else {
      newScene = {
        id,
        name: `${idx}. Story Act`,
        kind: 'story',
        duration: 10,
        story: {
          background: 'riverbank',
          cameraZoomStart: 1,
          cameraZoomEnd: 1,
          actors: [],
        },
      };
    }
    const newStart = totalDuration;
    setProject((p) => ({ ...p, scenes: [...p.scenes, newScene] }));
    setTimeout(() => handleSeek(newStart + 0.05), 10);
  };

  const handleMoveScene = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= project.scenes.length) return;
    setProject((p) => {
      const arr = [...p.scenes];
      const [item] = arr.splice(idx, 1);
      arr.splice(nextIdx, 0, item);
      return { ...p, scenes: arr };
    });
  };

  const handleDeleteScene = (id: string) => {
    if (project.scenes.length <= 1) return;
    setProject((p) => ({ ...p, scenes: p.scenes.filter((s) => s.id !== id) }));
    setCurrentTime(0);
    setSelectedActorId(null);
  };

  const handleAddActor = (type: ActorType, label: string, defaultPose: ActorPose) => {
    if (!activeScene || activeScene.kind !== 'story' || !activeScene.story) return;
    const startT = Math.max(0, Math.min(activeScene.duration - 1, Number(localTime.toFixed(1))));
    const endT = Math.min(activeScene.duration, Number((startT + 5).toFixed(1)));
    const newActor: StoryActor = {
      id: `actor-${Date.now()}`,
      name: label,
      type,
      pose: defaultPose,
      startTime: startT,
      endTime: Math.max(startT + 0.5, endT),
      startX: 0.5,
      startY: type === 'censor_mosaic' ? 0.55 : 0.62,
      endX: 0.5,
      endY: type === 'censor_mosaic' ? 0.55 : 0.62,
      startScale: 1.0,
      endScale: 1.0,
      startRotation: 0,
      endRotation: 0,
      flipX: false,
      easing: 'easeOut',
      opacity: 1,
      zIndex: type === 'censor_mosaic' ? 9 : type === 'blood_pool' ? 4 : 7,
      mosaicWidth: type === 'censor_mosaic' ? 0.36 : undefined,
      mosaicHeight: type === 'censor_mosaic' ? 0.16 : undefined,
      mosaicBlockSize: type === 'censor_mosaic' ? 30 : undefined,
    };
    handleUpdateScene(activeScene.id, (s) => ({
      ...s,
      story: { ...s.story!, actors: [...s.story!.actors, newActor] },
    }));
    setSelectedActorId(newActor.id);
  };

  const handleUploadFile = (file: File, kind: 'image' | 'video' | 'audio'): string => {
    const url = URL.createObjectURL(file);
    if (kind === 'image') {
      const img = new window.Image();
      img.src = url;
      img.onload = () => setProject((p) => ({ ...p })); // trigger re-render
      mediaCacheRef.current.images.set(url, img);
    } else if (kind === 'video') {
      const vid = document.createElement('video');
      vid.src = url;
      vid.muted = true;
      vid.playsInline = true;
      vid.preload = 'auto';
      vid.onloadeddata = () => setProject((p) => ({ ...p }));
      mediaCacheRef.current.videos.set(url, vid);
    }
    return url;
  };

  // Direct Canvas Click & Drag for Actors and Map Pin!
  const getNormalizedCanvasPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      nx: Math.max(-0.2, Math.min(1.2, (e.clientX - rect.left) / rect.width)),
      ny: Math.max(0.05, Math.min(1.1, (e.clientY - rect.top) / rect.height)),
    };
  };

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!activeScene) return;
    const { nx, ny } = getNormalizedCanvasPos(e);

    if (activeScene.kind === 'map' && activeScene.map) {
      e.currentTarget.setPointerCapture(e.pointerId);
      draggingRef.current = { kind: 'pin' };
      handleUpdateScene(activeScene.id, (s) => ({
        ...s,
        map: { ...s.map!, pinX: nx, pinY: ny },
      }));
      return;
    }

    if (activeScene.kind === 'story' && activeScene.story) {
      // Hit-test visible actors from top zIndex down
      const visible = activeScene.story.actors
        .filter((a) => localTime >= a.startTime && localTime <= a.endTime)
        .sort((a, b) => b.zIndex - a.zIndex);

      let hit: StoryActor | null = null;
      for (const a of visible) {
        const tr = getActorTransformAt(a, localTime);
        const dx = Math.abs(nx - tr.x);
        const dy = a.type === 'censor_mosaic' ? Math.abs(ny - tr.y) : Math.abs(ny - (tr.y - 0.06));
        if (dx < 0.14 * tr.scale && dy < 0.12 * tr.scale) {
          hit = a;
          break;
        }
      }

      if (hit) {
        setSelectedActorId(hit.id);
        e.currentTarget.setPointerCapture(e.pointerId);
        draggingRef.current = { kind: 'actor', actorId: hit.id };
      } else {
        setSelectedActorId(null);
      }
    }
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const drag = draggingRef.current;
    if (!drag || !activeScene) return;
    const { nx, ny } = getNormalizedCanvasPos(e);

    if (drag.kind === 'pin' && activeScene.kind === 'map') {
      handleUpdateScene(activeScene.id, (s) => ({
        ...s,
        map: { ...s.map!, pinX: nx, pinY: ny },
      }));
    } else if (drag.kind === 'actor' && drag.actorId) {
      handleUpdateActor(drag.actorId, (a) => {
        const samePos = Math.abs(a.startX - a.endX) < 0.005 && Math.abs(a.startY - a.endY) < 0.005;
        if (samePos) {
          return { ...a, startX: nx, startY: ny, endX: nx, endY: ny };
        }
        return dragTarget === 'start'
          ? { ...a, startX: nx, startY: ny }
          : { ...a, endX: nx, endY: ny };
      });
    }
  };

  const handleCanvasPointerUp = () => {
    draggingRef.current = null;
  };

  // Export MP4 Video (accepts optional freshly generated project)
  const handleStartExport = async (overrideProject?: ProjectData) => {
    const targetProject = overrideProject ?? project;
    setIsPlaying(false);
    setExportDownloadUrl(null);
    setExportState({ phase: 'preparing', percent: 0, message: 'Starting export...' });

    try {
      const { blob, extension } = await exportProjectVideo(
        targetProject,
        mediaCacheRef.current,
        (prog) => setExportState(prog)
      );
      const url = URL.createObjectURL(blob);
      const safeName =
        targetProject.title.replace(/[^a-z0-9-_]+/gi, '_').toLowerCase() || 'story_video';
      const fileName = `${safeName}.${extension}`;
      setExportDownloadUrl({ url, fileName });

      // Trigger automatic download
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (err) {
      setExportState({
        phase: 'done',
        percent: 0,
        message: `Export error: ${err instanceof Error ? err.message : String(err)}`,
      });
    }
  };

  // Phase 1: Read & analyze the ENTIRE script before building any video
  const handleAnalyzeScript = async (opts: StoryGeneratorOptions) => {
    setIsAnalyzing(true);
    setIsPlaying(false);
    try {
      const plan = await analyzeFullScript(opts);
      setScriptPlan(plan);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Phase 2: Build the 9:16 video strictly from the reviewed ScriptPlan
  const handleBuildVideoFromPlan = async (
    plan: ScriptPlan,
    opts: StoryGeneratorOptions,
    autoExport = false
  ) => {
    setIsPlaying(false);
    const generated = buildProjectFromPlan(plan, opts);
    generated.width = project.width;
    generated.height = project.height;
    setProject(generated);
    setCurrentTime(0);
    setSelectedActorId(null);

    if (autoExport) {
      await handleStartExport(generated);
    } else {
      setTimeout(() => setIsPlaying(true), 120);
    }
  };

  const openJsonModal = () => {
    setJsonDraft(JSON.stringify(project, null, 2));
    setJsonError(null);
    setJsonModalOpen(true);
  };

  const applyJsonImport = () => {
    try {
      const parsed = JSON.parse(jsonDraft) as ProjectData;
      if (!parsed.scenes || !Array.isArray(parsed.scenes) || parsed.scenes.length === 0) {
        throw new Error('JSON must contain a non-empty "scenes" array.');
      }
      setProject(parsed);
      setCurrentTime(0);
      setSelectedActorId(null);
      setJsonModalOpen(false);
    } catch (err) {
      setJsonError(err instanceof Error ? err.message : 'Invalid JSON');
    }
  };

  return (
    <div className="app-shell">
      {/* TOP BAR */}
      <header className="topbar">
        <div className="brand">
          <div className="brand-badge">
            <Film size={16} />
          </div>
          <div>
            <input
              className="title-input"
              value={project.title}
              onChange={(e) => setProject((p) => ({ ...p, title: e.target.value }))}
            />
          </div>
        </div>

        <div className="topbar-actions">
          <button
            className="btn btn-primary"
            style={{ background: 'linear-gradient(135deg, #0ea5e9, #6366f1)' }}
            onClick={() => setLeftTab('auto')}
          >
            <Wand2 size={13} />
            Tạo từ Nội Dung
          </button>

          <button
            className="btn"
            title="Load Angry Elephant — Indonesia Demo (60s)"
            onClick={() => {
              setIsPlaying(false);
              setProject(createAngryElephantPreset());
              setCurrentTime(0);
              setSelectedActorId(null);
            }}
          >
            <Sparkles size={13} color="#fbbf24" />
            Angry Elephant Demo
          </button>

          <button
            className="btn"
            title="Start a new blank true-story project"
            onClick={() => {
              setIsPlaying(false);
              setProject(createBlankStoryTemplate());
              setCurrentTime(0);
              setSelectedActorId(null);
            }}
          >
            <FilePlus size={13} />
            New Story
          </button>

          <button className="btn" onClick={openJsonModal}>
            <Code2 size={13} />
            JSON Script
          </button>

          <select
            className="select"
            style={{ width: 118 }}
            value={`${project.width}x${project.height}`}
            onChange={(e) => {
              const [w, h] = e.target.value.split('x').map(Number);
              setProject((p) => ({ ...p, width: w, height: h }));
            }}
          >
            <option value="720x1280">720×1280 HD</option>
            <option value="1080x1920">1080×1920 FHD</option>
          </select>

          <button
            className="btn"
            title="Kiểm tra & tự động cập nhật từ GitHub"
            style={
              updateResult?.status === 'update_available'
                ? {
                    borderColor: '#22c55e',
                    background: 'rgba(34, 197, 94, 0.16)',
                    color: '#86efac',
                  }
                : undefined
            }
            onClick={() => {
              setUpdateModalOpen(true);
              if (!updateResult) runUpdateCheck();
            }}
          >
            <CloudDownload size={13} />
            {updateResult?.status === 'update_available'
              ? `Update v${updateResult.remote?.version}!`
              : `v${APP_VERSION}`}
          </button>

          <button className="btn btn-primary" onClick={() => handleStartExport()}>
            <Download size={14} />
            Export MP4
          </button>
        </div>
      </header>

      {/* MAIN WORKSPACE */}
      <div className="workspace">
        {/* LEFT PANEL: AUTO STORY GENERATOR & SCENES */}
        <aside className="panel panel-left">
          <div className="tabs">
            <button
              className={`tab ${leftTab === 'auto' ? 'active' : ''}`}
              onClick={() => setLeftTab('auto')}
            >
              <Wand2 size={12} style={{ verticalAlign: -2, marginRight: 5 }} />
              Tạo Tự Động
            </button>
            <button
              className={`tab ${leftTab === 'scenes' ? 'active' : ''}`}
              onClick={() => setLeftTab('scenes')}
            >
              <Film size={12} style={{ verticalAlign: -2, marginRight: 5 }} />
              Cảnh ({project.scenes.length})
            </button>
          </div>

          {leftTab === 'auto' ? (
            <StoryGeneratorPanel
              isAnalyzing={isAnalyzing}
              scriptPlan={scriptPlan}
              watermarkText={project.watermark.text}
              onAnalyzeScript={handleAnalyzeScript}
              onUpdatePlan={(updater) =>
                setScriptPlan((prev) => (prev ? updater(prev) : prev))
              }
              onBuildVideoFromPlan={handleBuildVideoFromPlan}
            />
          ) : (
            <div className="panel-body">
            {/* Add Scene Buttons */}
            <div className="palette-grid">
              <button className="palette-btn" onClick={() => handleAddScene('hook')}>
                <Film size={12} color="#fbbf24" /> + Hook Clip
              </button>
              <button className="palette-btn" onClick={() => handleAddScene('title')}>
                <Image size={12} color="#c084fc" /> + Title Card
              </button>
              <button className="palette-btn" onClick={() => handleAddScene('map')}>
                <MapPin size={12} color="#60a5fa" /> + Map Pin
              </button>
              <button className="palette-btn" onClick={() => handleAddScene('story')}>
                <Plus size={12} color="#4ade80" /> + Story Act
              </button>
            </div>

            {/* Scene List */}
            {project.scenes.map((scene, idx) => {
              const isAct = activeScene?.id === scene.id;
              return (
                <div
                  key={scene.id}
                  className={`scene-item ${isAct ? 'active' : ''}`}
                  onClick={() => handleSelectScene(scene.id)}
                >
                  <div className="scene-row">
                    <span style={{ fontWeight: 600, fontSize: 12 }}>{scene.name}</span>
                    <span className={`tag tag-${scene.kind}`}>{scene.kind}</span>
                  </div>
                  <div className="scene-row" style={{ color: '#94a3b8', fontSize: 11 }}>
                    <span>
                      {scene.duration.toFixed(1)}s
                      {scene.story ? ` • ${scene.story.actors.length} actors` : ''}
                    </span>
                    <div style={{ display: 'flex', gap: 3 }}>
                      <button
                        className="btn btn-icon"
                        style={{ width: 22, height: 22 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMoveScene(idx, -1);
                        }}
                      >
                        <ArrowUp size={11} />
                      </button>
                      <button
                        className="btn btn-icon"
                        style={{ width: 22, height: 22 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMoveScene(idx, 1);
                        }}
                      >
                        <ArrowDown size={11} />
                      </button>
                      <button
                        className="btn btn-icon btn-danger"
                        style={{ width: 22, height: 22 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteScene(scene.id);
                        }}
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Add Actors & VFX Palette (when on a Story Scene) */}
            {activeScene?.kind === 'story' && (
              <div className="section-card" style={{ marginTop: 6 }}>
                <div className="section-title">
                  <span>Add Actors & Viral VFX</span>
                  <Flame size={12} color="#f59e0b" />
                </div>
                <div className="palette-grid">
                  {ACTOR_PALETTE.map((item) => (
                    <button
                      key={item.type}
                      className="palette-btn"
                      onClick={() => handleAddActor(item.type, item.label, item.defaultPose)}
                    >
                      <span>{item.emoji}</span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          )}
        </aside>

        {/* CENTER: 9:16 LIVE CANVAS + TRANSPORT + TIMELINE */}
        <main className="center-column">
          <div className="stage-wrap">
            <div className="canvas-frame">
              <canvas
                ref={canvasRef}
                width={project.width}
                height={project.height}
                className="stage-canvas"
                onPointerDown={handleCanvasPointerDown}
                onPointerMove={handleCanvasPointerMove}
                onPointerUp={handleCanvasPointerUp}
              />
            </div>
            <div className="stage-hint">
              {activeScene?.kind === 'map'
                ? 'Click/Drag on map to place Red Pin'
                : activeScene?.kind === 'story'
                ? 'Click & drag any actor on canvas • Space = Play/Pause'
                : `Previewing ${activeScene?.name ?? ''} (${project.width}×${project.height} 9:16)`}
            </div>
          </div>

          {/* Transport Bar */}
          <div className="transport">
            <div className="transport-group">
              <button
                className="btn btn-primary"
                onClick={() => setIsPlaying((p) => !p)}
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                {isPlaying ? 'Pause' : 'Play'}
              </button>
              <button
                className="btn btn-icon"
                title="Restart from 00:00"
                onClick={() => handleSeek(0)}
              >
                <RotateCcw size={13} />
              </button>
              <span className="timecode">
                {formatTime(currentTime)} / {formatTime(totalDuration)}
              </span>
            </div>

            <div className="transport-group">
              <button
                className="btn btn-sm"
                onClick={() =>
                  setProject((p) => ({
                    ...p,
                    audio: { ...p.audio, enabled: !p.audio.enabled },
                  }))
                }
              >
                {project.audio.enabled && project.audio.mode !== 'mute' ? (
                  <>
                    <Volume2 size={13} color="#4ade80" /> Audio On
                  </>
                ) : (
                  <>
                    <VolumeX size={13} color="#f87171" /> Muted
                  </>
                )}
              </button>
              <span style={{ fontSize: 11, color: '#94a3b8' }}>
                {project.fps} FPS • 9:16 Vertical
              </span>
            </div>
          </div>

          {/* Timeline */}
          <TimelinePanel
            project={project}
            currentTime={currentTime}
            activeScene={activeScene}
            activeSceneStart={activeSceneStart}
            selectedActorId={selectedActorId}
            onSeek={handleSeek}
            onSelectScene={handleSelectScene}
            onSelectActor={(id) => setSelectedActorId(id)}
          />
        </main>

        {/* RIGHT PANEL: INSPECTOR */}
        <InspectorPanel
          project={project}
          activeScene={activeScene}
          selectedActor={selectedActor}
          dragTarget={dragTarget}
          onChangeDragTarget={setDragTarget}
          onUpdateScene={handleUpdateScene}
          onUpdateActor={handleUpdateActor}
          onDeleteActor={handleDeleteActor}
          onDuplicateActor={handleDuplicateActor}
          onUpdateProject={setProject}
          onUploadFile={handleUploadFile}
        />
      </div>

      {/* JSON STORYBOARD MODAL */}
      {jsonModalOpen && (
        <div className="modal-backdrop" onClick={() => setJsonModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span>JSON Storyboard Import / Export</span>
              <button className="btn btn-icon" onClick={() => setJsonModalOpen(false)}>
                <X size={14} />
              </button>
            </div>
            <div className="modal-body">
              <div style={{ fontSize: 12, color: '#94a3b8', lineHeight: 1.5 }}>
                Edit or paste a full JSON storyboard to instantly generate a brand-new 9:16
                silhouette documentary video, or save your current project JSON!
              </div>
              {jsonError && (
                <div
                  style={{
                    background: 'rgba(239,68,68,0.15)',
                    border: '1px solid #ef4444',
                    color: '#fca5a5',
                    padding: 8,
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                >
                  {jsonError}
                </div>
              )}
              <textarea
                className="textarea"
                rows={18}
                value={jsonDraft}
                onChange={(e) => setJsonDraft(e.target.value)}
              />
            </div>
            <div className="modal-footer">
              <button
                className="btn"
                onClick={() => {
                  navigator.clipboard?.writeText(jsonDraft);
                }}
              >
                Copy JSON
              </button>
              <button className="btn btn-primary" onClick={applyJsonImport}>
                Apply JSON to Studio
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EXPORT PROGRESS MODAL */}
      {exportState && (
        <div className="modal-backdrop">
          <div className="modal" style={{ maxWidth: 460 }}>
            <div className="modal-header">
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ShieldAlert size={16} color="#38bdf8" />
                Exporting 9:16 Video ({project.width}×{project.height})
              </span>
              {exportState.phase === 'done' && (
                <button className="btn btn-icon" onClick={() => setExportState(null)}>
                  <X size={14} />
                </button>
              )}
            </div>
            <div className="modal-body">
              <div style={{ fontSize: 13, fontWeight: 600 }}>{exportState.message}</div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${exportState.percent}%` }}
                />
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 11,
                  color: '#94a3b8',
                }}
              >
                <span>Phase: {exportState.phase.replace('_', ' ')}</span>
                <span>{exportState.percent}%</span>
              </div>
              {exportDownloadUrl && (
                <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                  <a
                    className="btn btn-primary"
                    href={exportDownloadUrl.url}
                    download={exportDownloadUrl.fileName}
                    style={{ textDecoration: 'none', flex: 1 }}
                  >
                    <Download size={14} />
                    Download {exportDownloadUrl.fileName}
                  </a>
                </div>
              )}
            </div>
            {exportState.phase === 'done' && (
              <div className="modal-footer">
                <button className="btn" onClick={() => setExportState(null)}>
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      {/* AUTO-UPDATE MODAL */}
      <UpdateModal
        isOpen={updateModalOpen}
        checking={checkingUpdate}
        result={updateResult}
        onCheckAgain={runUpdateCheck}
        onClose={() => setUpdateModalOpen(false)}
      />
    </div>
  );
}
