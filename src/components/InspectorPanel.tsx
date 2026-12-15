import React, { useState } from 'react';
import { Copy, Music, Sliders, Trash2, Upload } from 'lucide-react';
import {
  ActorPose,
  BackgroundPreset,
  CameraShotPreset,
  EasingType,
  MapPreset,
  ProjectData,
  Scene,
  StoryActor,
  WeatherAtmosphere,
} from '../types';

interface Props {
  project: ProjectData;
  activeScene: Scene | null;
  selectedActor: StoryActor | null;
  dragTarget: 'start' | 'end';
  onChangeDragTarget: (t: 'start' | 'end') => void;
  onUpdateScene: (sceneId: string, updater: (s: Scene) => Scene) => void;
  onUpdateActor: (actorId: string, updater: (a: StoryActor) => StoryActor) => void;
  onDeleteActor: (actorId: string) => void;
  onDuplicateActor: (actorId: string) => void;
  onUpdateProject: (updater: (p: ProjectData) => ProjectData) => void;
  onUploadFile: (file: File, kind: 'image' | 'video' | 'audio') => string;
}

const POSES_BY_TYPE: Record<string, { value: ActorPose; label: string }[]> = {
  woman: [
    { value: 'walk', label: 'Walk' },
    { value: 'run', label: 'Run' },
    { value: 'kneel', label: 'Kneel / Wash' },
    { value: 'fallen', label: 'Fallen / Knocked Down' },
    { value: 'idle', label: 'Stand Idle' },
  ],
  man: [
    { value: 'walk', label: 'Walk' },
    { value: 'run', label: 'Run / Flee' },
    { value: 'hands_up', label: 'Hands Up / Surrender' },
    { value: 'knife_threat', label: 'Hold Knife / Threat' },
    { value: 'phone_hold', label: 'Call 113 / Phone' },
    { value: 'dig', label: 'Dig Grave (Shovel)' },
    { value: 'mourn', label: 'Mourn / Cry' },
    { value: 'hammer_attack', label: 'Swing Hammer' },
    { value: 'spear_attack', label: 'Thrust Spear' },
    { value: 'rifle_aim', label: 'Aim / Shoot Rifle' },
    { value: 'idle', label: 'Stand Idle' },
  ],
  child: [
    { value: 'walk', label: 'Walk' },
    { value: 'run', label: 'Run / Flee' },
    { value: 'fallen', label: 'Fallen' },
    { value: 'idle', label: 'Stand Idle' },
  ],
  police: [
    { value: 'flashlight', label: 'Search with Flashlight' },
    { value: 'rifle_aim', label: 'Aim Rifle' },
    { value: 'walk', label: 'Patrol Walk' },
    { value: 'run', label: 'Chase Run' },
  ],
  thief: [
    { value: 'walk', label: 'Sneak / Stalk' },
    { value: 'run', label: 'Run / Flee' },
    { value: 'knife_threat', label: 'Knife Threat' },
    { value: 'hands_up', label: 'Hands Up / Surrender' },
    { value: 'kneel', label: 'Arrested / Kneel' },
    { value: 'idle', label: 'Shadowy Stand' },
  ],
  crowd: [
    { value: 'walk', label: 'Crowd Walking' },
    { value: 'run', label: 'Crowd Running' },
    { value: 'hands_up', label: 'Crowd Cheering / Scared' },
  ],
  dog: [
    { value: 'animal_walk', label: 'Walk / Run' },
    { value: 'animal_attack', label: 'Bark / Alert' },
    { value: 'idle', label: 'Sit / Stand' },
  ],
  elephant: [
    { value: 'elephant_walk', label: 'Walk / Approach' },
    { value: 'elephant_rear', label: 'Rear Up / Attack' },
    { value: 'elephant_stomp', label: 'Stomp Down' },
    { value: 'elephant_fall', label: 'Collapsed / Fallen' },
  ],
  tiger: [
    { value: 'animal_walk', label: 'Stalk / Run' },
    { value: 'animal_attack', label: 'Pounce / Roar Attack' },
    { value: 'animal_fall', label: 'Defeated / Fallen' },
  ],
  bear: [
    { value: 'animal_walk', label: 'Walk (All Fours)' },
    { value: 'animal_attack', label: 'Stand Upright / Attack' },
    { value: 'animal_fall', label: 'Defeated / Fallen' },
  ],
  crocodile: [
    { value: 'animal_walk', label: 'Swim / Crawl' },
    { value: 'animal_attack', label: 'Snap Jaws Attack' },
    { value: 'animal_fall', label: 'Defeated / Flipped' },
  ],
  snake: [
    { value: 'animal_walk', label: 'Slither' },
    { value: 'animal_attack', label: 'Rise & Strike' },
    { value: 'animal_fall', label: 'Defeated / Still' },
  ],
  shark: [
    { value: 'animal_walk', label: 'Cruise / Fin' },
    { value: 'animal_attack', label: 'Breach & Bite' },
    { value: 'animal_fall', label: 'Defeated' },
  ],
  wolf: [
    { value: 'animal_walk', label: 'Prol / Run' },
    { value: 'animal_attack', label: 'Lunge / Bite' },
    { value: 'animal_fall', label: 'Defeated' },
  ],
  coffin: [
    { value: 'idle', label: 'Intact Coffin' },
    { value: 'coffin_broken', label: 'Shattered Planks' },
  ],
};

export const InspectorPanel: React.FC<Props> = ({
  project,
  activeScene,
  selectedActor,
  dragTarget,
  onChangeDragTarget,
  onUpdateScene,
  onUpdateActor,
  onDeleteActor,
  onDuplicateActor,
  onUpdateProject,
  onUploadFile,
}) => {
  const [tab, setTab] = useState<'scene' | 'global'>('scene');

  const handleFileInput = (
    e: React.ChangeEvent<HTMLInputElement>,
    kind: 'image' | 'video' | 'audio',
    cb: (url: string, fileName: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = onUploadFile(file, kind);
    cb(url, file.name);
    e.target.value = '';
  };

  return (
    <div className="panel panel-right">
      <div className="tabs">
        <button
          className={`tab ${tab === 'scene' ? 'active' : ''}`}
          onClick={() => setTab('scene')}
        >
          <Sliders size={13} style={{ verticalAlign: -2, marginRight: 5 }} />
          Scene & Actor
        </button>
        <button
          className={`tab ${tab === 'global' ? 'active' : ''}`}
          onClick={() => setTab('global')}
        >
          <Music size={13} style={{ verticalAlign: -2, marginRight: 5 }} />
          Audio & Brand
        </button>
      </div>

      <div className="panel-body">
        {tab === 'scene' && activeScene && (
          <>
            {/* Common Scene Meta */}
            <div className="section-card">
              <div className="section-title">
                <span>Scene Settings</span>
                <span className={`tag tag-${activeScene.kind}`}>{activeScene.kind}</span>
              </div>
              <div className="field-row">
                <div className="field">
                  <label>Scene Name</label>
                  <input
                    className="input"
                    value={activeScene.name}
                    onChange={(e) =>
                      onUpdateScene(activeScene.id, (s) => ({ ...s, name: e.target.value }))
                    }
                  />
                </div>
                <div className="field">
                  <label>Duration (sec)</label>
                  <input
                    className="input"
                    type="number"
                    min={0.5}
                    max={120}
                    step={0.5}
                    value={activeScene.duration}
                    onChange={(e) =>
                      onUpdateScene(activeScene.id, (s) => ({
                        ...s,
                        duration: Math.max(0.5, Number(e.target.value) || 1),
                      }))
                    }
                  />
                </div>
              </div>
            </div>

            {/* HOOK SCENE CONFIG */}
            {activeScene.kind === 'hook' && activeScene.hook && (
              <div className="section-card">
                <div className="section-title">Real Clip / Hook Frame</div>
                <div className="field">
                  <label>Media Source</label>
                  <select
                    className="select"
                    value={activeScene.hook.mediaType}
                    onChange={(e) =>
                      onUpdateScene(activeScene.id, (s) => ({
                        ...s,
                        hook: {
                          ...s.hook!,
                          mediaType: e.target.value as 'video' | 'image' | 'demo_clip',
                        },
                      }))
                    }
                  >
                    <option value="demo_clip">Built-in Wild Elephant Footage Demo</option>
                    <option value="video">Upload Real Video Clip (.mp4 / .webm)</option>
                    <option value="image">Upload Photo / Screenshot</option>
                  </select>
                </div>

                {activeScene.hook.mediaType !== 'demo_clip' && (
                  <label className="btn" style={{ justifyContent: 'center' }}>
                    <Upload size={13} />
                    Upload {activeScene.hook.mediaType === 'video' ? 'MP4 Clip' : 'Image'}
                    <input
                      type="file"
                      accept={activeScene.hook.mediaType === 'video' ? 'video/*' : 'image/*'}
                      style={{ display: 'none' }}
                      onChange={(e) =>
                        handleFileInput(
                          e,
                          activeScene.hook!.mediaType === 'video' ? 'video' : 'image',
                          (url) =>
                            onUpdateScene(activeScene.id, (s) => ({
                              ...s,
                              hook: { ...s.hook!, mediaUrl: url },
                            }))
                        )
                      }
                    />
                  </label>
                )}

                <div className="field">
                  <label>
                    <span>Letterbox Height</span>
                    <span>{Math.round(activeScene.hook.letterboxHeight * 100)}%</span>
                  </label>
                  <input
                    type="range"
                    min={0.3}
                    max={1}
                    step={0.02}
                    value={activeScene.hook.letterboxHeight}
                    onChange={(e) =>
                      onUpdateScene(activeScene.id, (s) => ({
                        ...s,
                        hook: { ...s.hook!, letterboxHeight: Number(e.target.value) },
                      }))
                    }
                  />
                </div>

                <div className="field-row">
                  <div className="field">
                    <label>Zoom Start</label>
                    <input
                      className="input"
                      type="number"
                      step={0.05}
                      min={0.8}
                      max={2}
                      value={activeScene.hook.zoomStart}
                      onChange={(e) =>
                        onUpdateScene(activeScene.id, (s) => ({
                          ...s,
                          hook: { ...s.hook!, zoomStart: Number(e.target.value) || 1 },
                        }))
                      }
                    />
                  </div>
                  <div className="field">
                    <label>Zoom End</label>
                    <input
                      className="input"
                      type="number"
                      step={0.05}
                      min={0.8}
                      max={2}
                      value={activeScene.hook.zoomEnd}
                      onChange={(e) =>
                        onUpdateScene(activeScene.id, (s) => ({
                          ...s,
                          hook: { ...s.hook!, zoomEnd: Number(e.target.value) || 1 },
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="field">
                  <label>Optional Top Caption</label>
                  <input
                    className="input"
                    placeholder="e.g. REAL FOOTAGE — 2024"
                    value={activeScene.hook.caption || ''}
                    onChange={(e) =>
                      onUpdateScene(activeScene.id, (s) => ({
                        ...s,
                        hook: { ...s.hook!, caption: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>
            )}

            {/* TITLE CARD CONFIG */}
            {activeScene.kind === 'title' && activeScene.title && (
              <div className="section-card">
                <div className="section-title">Title Card & Loading Bar</div>
                <div className="field">
                  <label>Headline (ALL CAPS)</label>
                  <input
                    className="input"
                    value={activeScene.title.title}
                    onChange={(e) =>
                      onUpdateScene(activeScene.id, (s) => ({
                        ...s,
                        title: { ...s.title!, title: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="field">
                  <label>Loading Bar Label</label>
                  <input
                    className="input"
                    value={activeScene.title.loadingText}
                    onChange={(e) =>
                      onUpdateScene(activeScene.id, (s) => ({
                        ...s,
                        title: { ...s.title!, loadingText: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="field-row">
                  <div className="field">
                    <label>Title Color</label>
                    <input
                      className="input"
                      type="color"
                      style={{ height: 32, padding: 2 }}
                      value={activeScene.title.titleColor}
                      onChange={(e) =>
                        onUpdateScene(activeScene.id, (s) => ({
                          ...s,
                          title: { ...s.title!, titleColor: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div className="field">
                    <label>Bar Color</label>
                    <input
                      className="input"
                      type="color"
                      style={{ height: 32, padding: 2 }}
                      value={activeScene.title.barColor}
                      onChange={(e) =>
                        onUpdateScene(activeScene.id, (s) => ({
                          ...s,
                          title: { ...s.title!, barColor: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
                <label className="btn" style={{ justifyContent: 'center' }}>
                  <Upload size={13} />
                  Upload Hero Photo (Replace Demo)
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(e) =>
                      handleFileInput(e, 'image', (url) =>
                        onUpdateScene(activeScene.id, (s) => ({
                          ...s,
                          title: { ...s.title!, imageUrl: url, useDemoElephantPhoto: false },
                        }))
                      )
                    }
                  />
                </label>
              </div>
            )}

            {/* MAP PIN CONFIG */}
            {activeScene.kind === 'map' && activeScene.map && (
              <div className="section-card">
                <div className="section-title">Map & Typewriter Pin</div>
                <div className="field">
                  <label>Country / Location Name</label>
                  <input
                    className="input"
                    value={activeScene.map.countryName}
                    onChange={(e) =>
                      onUpdateScene(activeScene.id, (s) => ({
                        ...s,
                        map: { ...s.map!, countryName: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="field">
                  <label>Map Silhouette</label>
                  <select
                    className="select"
                    value={activeScene.map.mapPreset}
                    onChange={(e) =>
                      onUpdateScene(activeScene.id, (s) => ({
                        ...s,
                        map: { ...s.map!, mapPreset: e.target.value as MapPreset },
                      }))
                    }
                  >
                    <option value="indonesia">Indonesia</option>
                    <option value="vietnam">Vietnam</option>
                    <option value="india">India</option>
                    <option value="thailand">Thailand</option>
                    <option value="usa">United States</option>
                    <option value="brazil">Brazil</option>
                    <option value="russia">Russia</option>
                    <option value="china">China</option>
                    <option value="africa">Africa</option>
                    <option value="custom">Custom Uploaded Map Image</option>
                  </select>
                </div>

                {activeScene.map.mapPreset === 'custom' && (
                  <label className="btn" style={{ justifyContent: 'center' }}>
                    <Upload size={13} />
                    Upload PNG/SVG Map
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={(e) =>
                        handleFileInput(e, 'image', (url) =>
                          onUpdateScene(activeScene.id, (s) => ({
                            ...s,
                            map: { ...s.map!, customMapUrl: url },
                          }))
                        )
                      }
                    />
                  </label>
                )}

                <div className="field-row">
                  <div className="field">
                    <label>Map Fill Color</label>
                    <input
                      className="input"
                      type="color"
                      style={{ height: 32, padding: 2 }}
                      value={activeScene.map.mapColor}
                      onChange={(e) =>
                        onUpdateScene(activeScene.id, (s) => ({
                          ...s,
                          map: { ...s.map!, mapColor: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div className="field">
                    <label>Pin Color</label>
                    <input
                      className="input"
                      type="color"
                      style={{ height: 32, padding: 2 }}
                      value={activeScene.map.pinColor}
                      onChange={(e) =>
                        onUpdateScene(activeScene.id, (s) => ({
                          ...s,
                          map: { ...s.map!, pinColor: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
                <div className="field-row">
                  <div className="field">
                    <label>Pin X ({activeScene.map.pinX.toFixed(2)})</label>
                    <input
                      type="range"
                      min={0.05}
                      max={0.95}
                      step={0.01}
                      value={activeScene.map.pinX}
                      onChange={(e) =>
                        onUpdateScene(activeScene.id, (s) => ({
                          ...s,
                          map: { ...s.map!, pinX: Number(e.target.value) },
                        }))
                      }
                    />
                  </div>
                  <div className="field">
                    <label>Pin Y ({activeScene.map.pinY.toFixed(2)})</label>
                    <input
                      type="range"
                      min={0.25}
                      max={0.75}
                      step={0.01}
                      value={activeScene.map.pinY}
                      onChange={(e) =>
                        onUpdateScene(activeScene.id, (s) => ({
                          ...s,
                          map: { ...s.map!, pinY: Number(e.target.value) },
                        }))
                      }
                    />
                  </div>
                </div>
                <div style={{ fontSize: 11, color: '#38bdf8' }}>
                  Tip: Click anywhere on the map preview to drop the red pin!
                </div>
              </div>
            )}

            {/* STORY SCENE BACKGROUND & CAMERA */}
            {activeScene.kind === 'story' && activeScene.story && (
              <>
                <div className="section-card">
                  <div className="section-title">Stage Background & Camera</div>
                  <div className="field">
                    <label>Illustrated Vector Background</label>
                    <select
                      className="select"
                      value={activeScene.story.background}
                      onChange={(e) =>
                        onUpdateScene(activeScene.id, (s) => ({
                          ...s,
                          story: {
                            ...s.story!,
                            background: e.target.value as BackgroundPreset,
                          },
                        }))
                      }
                    >
                      <option value="riverbank">Riverbank & Village House</option>
                      <option value="village_square">Rural Village Square</option>
                      <option value="deep_forest">Deep Dense Forest</option>
                      <option value="jungle_village">Tropical Jungle Path</option>
                      <option value="mountain_bridge">Mountain Suspension Bridge</option>
                      <option value="ocean_boat">Open Ocean / Sea</option>
                      <option value="night_road">Night Highway & Moon</option>
                      <option value="city_alley">City Night Alley</option>
                      <option value="office_bank">Bank / Office / Store</option>
                      <option value="hospital_room">Hospital Room (ECG Monitor)</option>
                      <option value="school_campus">School Campus</option>
                      <option value="snow_mountain">Snow Mountain</option>
                      <option value="indoor_house">Indoor Wooden Cabin</option>
                      <option value="cliff_graveyard">Sunset Cliff Graveyard</option>
                      <option value="custom">Custom Uploaded Background</option>
                    </select>
                  </div>

                  {/* Dynamic Camera Angle & Weather */}
                  <div className="field-row">
                    <div className="field">
                      <label>Camera Shot Angle</label>
                      <select
                        className="select"
                        value={activeScene.story.cameraPreset || 'wide'}
                        onChange={(e) =>
                          onUpdateScene(activeScene.id, (s) => ({
                            ...s,
                            story: {
                              ...s.story!,
                              cameraPreset: e.target.value as CameraShotPreset,
                            },
                          }))
                        }
                      >
                        <option value="wide">Wide Establishing</option>
                        <option value="push_in">Zoom Push-In</option>
                        <option value="pull_out">Zoom Pull-Out</option>
                        <option value="pan_right">Pan Tracking →</option>
                        <option value="pan_left">Pan Tracking ←</option>
                        <option value="close_up">Dramatic Close-Up</option>
                        <option value="dutch_tilt">Dutch Tilt Angle</option>
                        <option value="impact_shake">Impact Shake</option>
                      </select>
                    </div>
                    <div className="field">
                      <label>Atmosphere / Weather</label>
                      <select
                        className="select"
                        value={activeScene.story.weather || 'none'}
                        onChange={(e) =>
                          onUpdateScene(activeScene.id, (s) => ({
                            ...s,
                            story: {
                              ...s.story!,
                              weather: e.target.value as WeatherAtmosphere,
                            },
                          }))
                        }
                      >
                        <option value="none">Clear / None</option>
                        <option value="rain">Rain</option>
                        <option value="storm">Thunderstorm + Lightning</option>
                        <option value="snow">Falling Snow</option>
                        <option value="fog">Mysterious Fog</option>
                        <option value="fire_glow">Fire Glow + Embers</option>
                        <option value="blood_vignette">Red Danger Vignette</option>
                      </select>
                    </div>
                  </div>

                  <div className="field">
                    <label>
                      <span>Camera Shake Intensity</span>
                      <span>{Math.round((activeScene.story.cameraShake ?? 0) * 100)}%</span>
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={activeScene.story.cameraShake ?? 0}
                      onChange={(e) =>
                        onUpdateScene(activeScene.id, (s) => ({
                          ...s,
                          story: { ...s.story!, cameraShake: Number(e.target.value) },
                        }))
                      }
                    />
                  </div>

                  {activeScene.story.background === 'custom' && (
                    <label className="btn" style={{ justifyContent: 'center' }}>
                      <Upload size={13} />
                      Upload 9:16 Background Image
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={(e) =>
                          handleFileInput(e, 'image', (url) =>
                            onUpdateScene(activeScene.id, (s) => ({
                              ...s,
                              story: { ...s.story!, customBgUrl: url },
                            }))
                          )
                        }
                      />
                    </label>
                  )}

                  <div className="field">
                    <label>Optional Subtitle / Caption</label>
                    <input
                      className="input"
                      placeholder="Leave empty for silent MR.F style..."
                      value={activeScene.story.subtitle || ''}
                      onChange={(e) =>
                        onUpdateScene(activeScene.id, (s) => ({
                          ...s,
                          story: { ...s.story!, subtitle: e.target.value },
                        }))
                      }
                    />
                  </div>

                  <div className="field-row">
                    <div className="field">
                      <label>Camera Zoom Start</label>
                      <input
                        className="input"
                        type="number"
                        step={0.02}
                        min={0.9}
                        max={1.6}
                        value={activeScene.story.cameraZoomStart}
                        onChange={(e) =>
                          onUpdateScene(activeScene.id, (s) => ({
                            ...s,
                            story: {
                              ...s.story!,
                              cameraZoomStart: Number(e.target.value) || 1,
                            },
                          }))
                        }
                      />
                    </div>
                    <div className="field">
                      <label>Camera Zoom End</label>
                      <input
                        className="input"
                        type="number"
                        step={0.02}
                        min={0.9}
                        max={1.6}
                        value={activeScene.story.cameraZoomEnd}
                        onChange={(e) =>
                          onUpdateScene(activeScene.id, (s) => ({
                            ...s,
                            story: {
                              ...s.story!,
                              cameraZoomEnd: Number(e.target.value) || 1,
                            },
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>

                {/* SELECTED ACTOR INSPECTOR */}
                {selectedActor ? (
                  <div className="section-card" style={{ borderColor: '#0284c7' }}>
                    <div className="section-title">
                      <span style={{ color: '#38bdf8' }}>Actor: {selectedActor.name}</span>
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button
                          className="btn btn-icon"
                          title="Duplicate Actor"
                          onClick={() => onDuplicateActor(selectedActor.id)}
                        >
                          <Copy size={12} />
                        </button>
                        <button
                          className="btn btn-icon btn-danger"
                          title="Delete Actor"
                          onClick={() => onDeleteActor(selectedActor.id)}
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field">
                        <label>Layer Name</label>
                        <input
                          className="input"
                          value={selectedActor.name}
                          onChange={(e) =>
                            onUpdateActor(selectedActor.id, (a) => ({
                              ...a,
                              name: e.target.value,
                            }))
                          }
                        />
                      </div>
                      <div className="field">
                        <label>Z-Index (Layer)</label>
                        <input
                          className="input"
                          type="number"
                          value={selectedActor.zIndex}
                          onChange={(e) =>
                            onUpdateActor(selectedActor.id, (a) => ({
                              ...a,
                              zIndex: Number(e.target.value) || 1,
                            }))
                          }
                        />
                      </div>
                    </div>

                    {POSES_BY_TYPE[selectedActor.type] && (
                      <div className="field">
                        <label>Pose / Animation Action</label>
                        <select
                          className="select"
                          value={selectedActor.pose}
                          onChange={(e) =>
                            onUpdateActor(selectedActor.id, (a) => ({
                              ...a,
                              pose: e.target.value as ActorPose,
                            }))
                          }
                        >
                          {POSES_BY_TYPE[selectedActor.type].map((p) => (
                            <option key={p.value} value={p.value}>
                              {p.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    {/* Timing */}
                    <div className="field-row">
                      <div className="field">
                        <label>Start Time (s)</label>
                        <input
                          className="input"
                          type="number"
                          step={0.2}
                          min={0}
                          max={activeScene.duration}
                          value={selectedActor.startTime}
                          onChange={(e) =>
                            onUpdateActor(selectedActor.id, (a) => ({
                              ...a,
                              startTime: Math.max(0, Number(e.target.value) || 0),
                            }))
                          }
                        />
                      </div>
                      <div className="field">
                        <label>End Time (s)</label>
                        <input
                          className="input"
                          type="number"
                          step={0.2}
                          min={0.1}
                          max={activeScene.duration}
                          value={selectedActor.endTime}
                          onChange={(e) =>
                            onUpdateActor(selectedActor.id, (a) => ({
                              ...a,
                              endTime: Math.max(a.startTime + 0.1, Number(e.target.value) || 1),
                            }))
                          }
                        />
                      </div>
                    </div>

                    {/* Canvas Drag Mode Toggle */}
                    <div className="field">
                      <label>Canvas Drag Updates:</label>
                      <div className="field-row">
                        <button
                          className={`btn btn-sm ${dragTarget === 'start' ? 'btn-primary' : ''}`}
                          onClick={() => onChangeDragTarget('start')}
                        >
                          Start Pos
                        </button>
                        <button
                          className={`btn btn-sm ${dragTarget === 'end' ? 'btn-primary' : ''}`}
                          onClick={() => onChangeDragTarget('end')}
                        >
                          End Pos
                        </button>
                      </div>
                    </div>

                    {/* Keyframe Coordinates */}
                    <div className="field-row">
                      <div className="field">
                        <label>Start X ({selectedActor.startX.toFixed(2)})</label>
                        <input
                          type="range"
                          min={-0.3}
                          max={1.3}
                          step={0.01}
                          value={selectedActor.startX}
                          onChange={(e) =>
                            onUpdateActor(selectedActor.id, (a) => ({
                              ...a,
                              startX: Number(e.target.value),
                            }))
                          }
                        />
                      </div>
                      <div className="field">
                        <label>Start Y ({selectedActor.startY.toFixed(2)})</label>
                        <input
                          type="range"
                          min={0.05}
                          max={1.15}
                          step={0.01}
                          value={selectedActor.startY}
                          onChange={(e) =>
                            onUpdateActor(selectedActor.id, (a) => ({
                              ...a,
                              startY: Number(e.target.value),
                            }))
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field">
                        <label>End X ({selectedActor.endX.toFixed(2)})</label>
                        <input
                          type="range"
                          min={-0.3}
                          max={1.3}
                          step={0.01}
                          value={selectedActor.endX}
                          onChange={(e) =>
                            onUpdateActor(selectedActor.id, (a) => ({
                              ...a,
                              endX: Number(e.target.value),
                            }))
                          }
                        />
                      </div>
                      <div className="field">
                        <label>End Y ({selectedActor.endY.toFixed(2)})</label>
                        <input
                          type="range"
                          min={0.05}
                          max={1.15}
                          step={0.01}
                          value={selectedActor.endY}
                          onChange={(e) =>
                            onUpdateActor(selectedActor.id, (a) => ({
                              ...a,
                              endY: Number(e.target.value),
                            }))
                          }
                        />
                      </div>
                    </div>

                    <button
                      className="btn btn-sm"
                      onClick={() =>
                        onUpdateActor(selectedActor.id, (a) => ({
                          ...a,
                          endX: a.startX,
                          endY: a.startY,
                        }))
                      }
                    >
                      Hold Still (Set End = Start)
                    </button>

                    {/* Scale, Easing, Flip */}
                    <div className="field-row">
                      <div className="field">
                        <label>Scale Start</label>
                        <input
                          className="input"
                          type="number"
                          step={0.05}
                          min={0.2}
                          max={3}
                          value={selectedActor.startScale}
                          onChange={(e) =>
                            onUpdateActor(selectedActor.id, (a) => ({
                              ...a,
                              startScale: Number(e.target.value) || 1,
                            }))
                          }
                        />
                      </div>
                      <div className="field">
                        <label>Scale End</label>
                        <input
                          className="input"
                          type="number"
                          step={0.05}
                          min={0.2}
                          max={3}
                          value={selectedActor.endScale}
                          onChange={(e) =>
                            onUpdateActor(selectedActor.id, (a) => ({
                              ...a,
                              endScale: Number(e.target.value) || 1,
                            }))
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field">
                        <label>Motion Easing</label>
                        <select
                          className="select"
                          value={selectedActor.easing}
                          onChange={(e) =>
                            onUpdateActor(selectedActor.id, (a) => ({
                              ...a,
                              easing: e.target.value as EasingType,
                            }))
                          }
                        >
                          <option value="linear">Linear</option>
                          <option value="easeOut">Ease Out</option>
                          <option value="easeIn">Ease In</option>
                          <option value="easeInOut">Ease In-Out</option>
                        </select>
                      </div>
                      <div className="field" style={{ justifyContent: 'flex-end' }}>
                        <label className="checkbox-row" style={{ paddingBottom: 6 }}>
                          <input
                            type="checkbox"
                            checked={selectedActor.flipX}
                            onChange={(e) =>
                              onUpdateActor(selectedActor.id, (a) => ({
                                ...a,
                                flipX: e.target.checked,
                              }))
                            }
                          />
                          Flip Left/Right
                        </label>
                      </div>
                    </div>

                    {/* Actor-specific Extras */}
                    {(selectedActor.type === 'text_callout' || selectedActor.type === 'phone_call') && (
                      <div className="field">
                        <label>Callout Label Text</label>
                        <input
                          className="input"
                          placeholder="e.g. RẦM!! / 113! / CỨU VỚI!"
                          value={selectedActor.calloutText || ''}
                          onChange={(e) =>
                            onUpdateActor(selectedActor.id, (a) => ({
                              ...a,
                              calloutText: e.target.value,
                            }))
                          }
                        />
                      </div>
                    )}

                    {selectedActor.type === 'woman' && (
                      <label className="checkbox-row">
                        <input
                          type="checkbox"
                          checked={!!selectedActor.carryBasket}
                          onChange={(e) =>
                            onUpdateActor(selectedActor.id, (a) => ({
                              ...a,
                              carryBasket: e.target.checked,
                            }))
                          }
                        />
                        Carry Laundry Basket
                      </label>
                    )}

                    {selectedActor.type === 'elephant' && (
                      <div className="field">
                        <label>Collar Color (empty = none)</label>
                        <input
                          className="input"
                          placeholder="#ffee58"
                          value={selectedActor.collarColor || ''}
                          onChange={(e) =>
                            onUpdateActor(selectedActor.id, (a) => ({
                              ...a,
                              collarColor: e.target.value || undefined,
                            }))
                          }
                        />
                      </div>
                    )}

                    {selectedActor.type === 'censor_mosaic' && (
                      <>
                        <div className="field-row">
                          <div className="field">
                            <label>Box Width</label>
                            <input
                              type="range"
                              min={0.1}
                              max={0.85}
                              step={0.02}
                              value={selectedActor.mosaicWidth ?? 0.36}
                              onChange={(e) =>
                                onUpdateActor(selectedActor.id, (a) => ({
                                  ...a,
                                  mosaicWidth: Number(e.target.value),
                                }))
                              }
                            />
                          </div>
                          <div className="field">
                            <label>Box Height</label>
                            <input
                              type="range"
                              min={0.06}
                              max={0.5}
                              step={0.02}
                              value={selectedActor.mosaicHeight ?? 0.16}
                              onChange={(e) =>
                                onUpdateActor(selectedActor.id, (a) => ({
                                  ...a,
                                  mosaicHeight: Number(e.target.value),
                                }))
                              }
                            />
                          </div>
                        </div>
                        <div className="field">
                          <label>
                            <span>Pixel Block Size</span>
                            <span>{selectedActor.mosaicBlockSize ?? 28}px</span>
                          </label>
                          <input
                            type="range"
                            min={12}
                            max={64}
                            step={2}
                            value={selectedActor.mosaicBlockSize ?? 28}
                            onChange={(e) =>
                              onUpdateActor(selectedActor.id, (a) => ({
                                ...a,
                                mosaicBlockSize: Number(e.target.value),
                              }))
                            }
                          />
                        </div>
                      </>
                    )}

                    {selectedActor.type === 'custom_sprite' && (
                      <label className="btn" style={{ justifyContent: 'center' }}>
                        <Upload size={13} />
                        Upload Custom PNG/SVG Sprite
                        <input
                          type="file"
                          accept="image/*"
                          style={{ display: 'none' }}
                          onChange={(e) =>
                            handleFileInput(e, 'image', (url) =>
                              onUpdateActor(selectedActor.id, (a) => ({
                                ...a,
                                customImageUrl: url,
                              }))
                            )
                          }
                        />
                      </label>
                    )}
                  </div>
                ) : (
                  <div
                    className="section-card"
                    style={{ textAlign: 'center', color: '#94a3b8', padding: 16 }}
                  >
                    Click any actor on the 9:16 stage or timeline below to edit its motion,
                    pose, timing, or VFX properties.
                  </div>
                )}
              </>
            )}
          </>
        )}

        {/* GLOBAL AUDIO & WATERMARK TAB */}
        {tab === 'global' && (
          <>
            <div className="section-card">
              <div className="section-title">Background Music (BGM)</div>
              <div className="field">
                <label>Soundtrack Mode</label>
                <select
                  className="select"
                  value={project.audio.mode}
                  onChange={(e) =>
                    onUpdateProject((p) => ({
                      ...p,
                      audio: {
                        ...p.audio,
                        mode: e.target.value as ProjectData['audio']['mode'],
                      },
                    }))
                  }
                >
                  <option value="demo_retro">Built-in Vintage Retro Waltz (Royalty-Free)</option>
                  <option value="custom_file">Custom Uploaded Music (.mp3 / .wav)</option>
                  <option value="mute">Muted (Silent Video)</option>
                </select>
              </div>

              <label className="btn" style={{ justifyContent: 'center' }}>
                <Upload size={13} />
                Upload BGM Audio (.mp3 / .wav)
                <input
                  type="file"
                  accept="audio/*"
                  style={{ display: 'none' }}
                  onChange={(e) =>
                    handleFileInput(e, 'audio', (url, fileName) =>
                      onUpdateProject((p) => ({
                        ...p,
                        audio: {
                          ...p.audio,
                          enabled: true,
                          mode: 'custom_file',
                          fileUrl: url,
                          fileName,
                        },
                      }))
                    )
                  }
                />
              </label>

              {project.audio.fileName && project.audio.mode === 'custom_file' && (
                <div style={{ fontSize: 11, color: '#4ade80' }}>
                  Loaded: {project.audio.fileName}
                </div>
              )}

              <div className="field">
                <label>
                  <span>Music Volume</span>
                  <span>{Math.round(project.audio.volume * 100)}%</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={project.audio.volume}
                  onChange={(e) =>
                    onUpdateProject((p) => ({
                      ...p,
                      audio: { ...p.audio, volume: Number(e.target.value) },
                    }))
                  }
                />
              </div>
            </div>

            <div className="section-card">
              <div className="section-title">Channel Watermark (Anti-Reup)</div>
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={project.watermark.enabled}
                  onChange={(e) =>
                    onUpdateProject((p) => ({
                      ...p,
                      watermark: { ...p.watermark, enabled: e.target.checked },
                    }))
                  }
                />
                Show Watermark Overlay
              </label>
              <div className="field">
                <label>Channel Tag (e.g. MR.F)</label>
                <input
                  className="input"
                  value={project.watermark.text}
                  onChange={(e) =>
                    onUpdateProject((p) => ({
                      ...p,
                      watermark: { ...p.watermark, text: e.target.value },
                    }))
                  }
                />
              </div>
              <div className="field">
                <label>
                  <span>Opacity</span>
                  <span>{Math.round(project.watermark.opacity * 100)}%</span>
                </label>
                <input
                  type="range"
                  min={0.1}
                  max={1}
                  step={0.05}
                  value={project.watermark.opacity}
                  onChange={(e) =>
                    onUpdateProject((p) => ({
                      ...p,
                      watermark: { ...p.watermark, opacity: Number(e.target.value) },
                    }))
                  }
                />
              </div>
              <div className="field">
                <label>
                  <span>Font Size</span>
                  <span>{project.watermark.fontSize}px</span>
                </label>
                <input
                  type="range"
                  min={18}
                  max={64}
                  step={2}
                  value={project.watermark.fontSize}
                  onChange={(e) =>
                    onUpdateProject((p) => ({
                      ...p,
                      watermark: { ...p.watermark, fontSize: Number(e.target.value) },
                    }))
                  }
                />
              </div>
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={project.watermark.drift}
                  onChange={(e) =>
                    onUpdateProject((p) => ({
                      ...p,
                      watermark: { ...p.watermark, drift: e.target.checked },
                    }))
                  }
                />
                Slowly Drift & Reposition Around Screen
              </label>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
