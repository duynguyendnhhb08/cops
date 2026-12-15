import React, { useRef } from 'react';
import { ProjectData, Scene } from '../types';
import { getTotalDuration } from '../engine/renderer';

interface Props {
  project: ProjectData;
  currentTime: number;
  activeScene: Scene | null;
  activeSceneStart: number;
  selectedActorId: string | null;
  onSeek: (t: number) => void;
  onSelectScene: (sceneId: string) => void;
  onSelectActor: (actorId: string) => void;
}

const SCENE_COLORS: Record<Scene['kind'], string> = {
  hook: '#92400e',
  title: '#581c87',
  map: '#1e3a8a',
  story: '#14532d',
};

export const TimelinePanel: React.FC<Props> = ({
  project,
  currentTime,
  activeScene,
  activeSceneStart,
  selectedActorId,
  onSeek,
  onSelectScene,
  onSelectActor,
}) => {
  const rulerRef = useRef<HTMLDivElement>(null);
  const totalDuration = Math.max(1, getTotalDuration(project));

  const scrubAtClientX = (clientX: number, el: HTMLElement | null) => {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    onSeek(ratio * totalDuration);
  };

  const handleRulerPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = rulerRef.current;
    if (!el) return;
    el.setPointerCapture(e.pointerId);
    scrubAtClientX(e.clientX, el);
  };

  const handleRulerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1) return;
    scrubAtClientX(e.clientX, rulerRef.current);
  };

  const playheadPct = Math.max(0, Math.min(100, (currentTime / totalDuration) * 100));

  // Generate tick marks every 5s
  const ticks: number[] = [];
  const step = totalDuration > 45 ? 5 : 2;
  for (let s = 0; s <= totalDuration; s += step) {
    ticks.push(s);
  }

  return (
    <div className="timeline">
      {/* Global Scrubber Ruler */}
      <div
        ref={rulerRef}
        className="timeline-ruler"
        onPointerDown={handleRulerPointerDown}
        onPointerMove={handleRulerPointerMove}
      >
        {ticks.map((sec) => (
          <div
            key={sec}
            style={{
              position: 'absolute',
              left: `${(sec / totalDuration) * 100}%`,
              top: 4,
              fontSize: 10,
              color: '#64748b',
              transform: 'translateX(3px)',
              borderLeft: '1px solid #334155',
              paddingLeft: 3,
              height: 16,
              pointerEvents: 'none',
            }}
          >
            {sec}s
          </div>
        ))}
        <div className="playhead-line" style={{ left: `${playheadPct}%` }} />
      </div>

      {/* Tracks Area */}
      <div className="timeline-tracks">
        {/* Global Scene Strip */}
        <div
          className="scene-strip"
          onClick={(e) => scrubAtClientX(e.clientX, e.currentTarget)}
        >
          {project.scenes.map((scene) => {
            const widthPct = (scene.duration / totalDuration) * 100;
            const isActive = activeScene?.id === scene.id;
            return (
              <div
                key={scene.id}
                className={`scene-seg ${isActive ? 'active' : ''}`}
                style={{
                  width: `${widthPct}%`,
                  background: SCENE_COLORS[scene.kind],
                }}
                title={`${scene.name} (${scene.duration.toFixed(1)}s)`}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectScene(scene.id);
                }}
              >
                {scene.name}
              </div>
            );
          })}
          <div className="playhead-line" style={{ left: `${playheadPct}%` }} />
        </div>

        {/* Active Story Scene Actor Tracks */}
        {activeScene?.kind === 'story' && activeScene.story ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, position: 'relative' }}>
            <div style={{ fontSize: 10, color: '#94a3b8', display: 'flex', justifyContent: 'space-between' }}>
              <span>
                ACTORS IN "{activeScene.name}" ({activeScene.story.actors.length} layers)
              </span>
              <span>Local Scene Duration: {activeScene.duration.toFixed(1)}s</span>
            </div>
            {activeScene.story.actors.map((actor) => {
              const leftPct = (actor.startTime / Math.max(0.1, activeScene.duration)) * 100;
              const widthPct =
                ((actor.endTime - actor.startTime) / Math.max(0.1, activeScene.duration)) * 100;
              const localPlayheadPct =
                ((currentTime - activeSceneStart) / Math.max(0.1, activeScene.duration)) * 100;
              return (
                <div
                  key={actor.id}
                  className="actor-track-row"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const r = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                    onSeek(activeSceneStart + r * activeScene.duration);
                    onSelectActor(actor.id);
                  }}
                >
                  <div
                    className={`actor-bar ${selectedActorId === actor.id ? 'selected' : ''}`}
                    style={{
                      left: `${Math.max(0, leftPct)}%`,
                      width: `${Math.max(4, Math.min(100 - leftPct, widthPct))}%`,
                    }}
                    title={`${actor.name} (${actor.startTime.toFixed(1)}s - ${actor.endTime.toFixed(1)}s)`}
                  >
                    {actor.name}
                  </div>
                  {localPlayheadPct >= 0 && localPlayheadPct <= 100 && (
                    <div
                      className="playhead-line"
                      style={{ left: `${localPlayheadPct}%` }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div
            style={{
              fontSize: 11,
              color: '#64748b',
              padding: '12px 4px',
              textAlign: 'center',
            }}
          >
            Click any <b>Story</b> scene above to view and edit its actor animation layers.
          </div>
        )}
      </div>
    </div>
  );
};
