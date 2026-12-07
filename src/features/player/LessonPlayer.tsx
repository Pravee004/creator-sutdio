import { SceneSpotlight } from '../../components/render/SceneSpotlight';
import { ObjectHighlight } from '../../components/render/ObjectHighlight';
import { DrawingSurface } from './DrawingSurface';
import { useTimelineAudioSync } from './useTimelineAudioSync';
import { sharedAudioEngine } from '../../adapters/audio/webAudioAdapter';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Bug, Pause, Play, RotateCcw } from 'lucide-react';
import type { Activity, ObjectId, ProjectDocument, SceneId, SceneObject, VariableId } from '../../domain/models';
import { LessonRuntimeController } from '../../engines/playback';
import { evaluateSceneBackdropPose } from '../../engines/actions';
import { compileScene } from '../../engines/timeline';
import { SceneObjectContent } from '../../components/render/SceneObjectContent';
import { MediaRepository } from '../../components/render/useMediaSource';
import {
  BackgroundBlurBackdrop,
  ObjectEffectFilterDefs,
  compute3dSvgMatrix,
  hasSvgFilterEffects,
  resolveEvaluatedEffects,
} from '../../components/render/EffectRenderer';
import { getEligibleStoryChoices } from '../../engines/interaction';
import { ArtworkSvgNodes } from '../../components/render/ArtworkRenderer';
import { VoiceAnswerInput } from './VoiceAnswerInput';
import './LessonPlayer.scss';

export interface LessonPlayerProps {
  project: ProjectDocument;
  mode: 'preview' | 'test' | 'player';
  startSceneId?: SceneId;
  onlyScene?: boolean;
  testActivityId?: Activity['id'];
  showDiagnosticsToggle?: boolean;
}

export const LessonPlayer: React.FC<LessonPlayerProps> = ({
  project,
  mode,
  startSceneId,
  testActivityId,
  onlyScene,
  showDiagnosticsToggle = false,
}) => {
  const mediaRepo = useContext(MediaRepository);
  const controller = useMemo(
    () =>
      new LessonRuntimeController(project, {
        mode,
        startSceneId,
        testActivityId,
        onlyScene,
        onAudioAction: (action) => {
          if (action.category !== 'audio') return;
          if (action.spec.type === 'stopSound') {
            if (action.spec.channel) {
              sharedAudioEngine.stopChannel(action.spec.channel);
            } else {
              sharedAudioEngine.stopChannelsByPrefix('event-audio:');
            }
            return;
          }
          if (action.spec.type === 'playSound' || action.spec.type === 'playVoice') {
            const asset = project.assets[action.spec.assetId];
            if (!asset || asset.kind !== 'audio' || !mediaRepo) return;
            const channel = action.spec.channel || `event-audio:${asset.id}`;
            const vol = Math.max(0, Math.min(2, action.spec.gain ?? 1));
            const loop = Boolean(action.spec.loop);
            void (async () => {
              await sharedAudioEngine.unlock();
              const blob = await mediaRepo.get(asset.source.blobId);
              if (!blob) return;
              await sharedAudioEngine.playBlob(channel, asset.source.blobId, blob, {
                gainValue: vol,
                loop,
              });
            })();
          }
        },
      }),
    [project, mode, startSceneId, testActivityId, onlyScene, mediaRepo]
  );

  const [, setTick] = useState(0);
  const [showDebug, setShowDebug] = useState(false);
  const [matchSource, setMatchSource] = useState<ObjectId | null>(null);
  const [dragItem, setDragItem] = useState<ObjectId | null>(null);
  const [selectedColor, setSelectedColor] = useState('#EF4444');
  const [imeComposing, setImeComposing] = useState(false);

  const rafRef = useRef<number>(0);

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(100, now - last);
      last = now;
      controller.step(dt);
      setTick((t) => t + 1);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafRef.current);
      sharedAudioEngine.stopChannelsByPrefix('event-audio:');
    };
  }, [controller]);

  const session = controller.session;
  const scene = project.scenes[session.sceneId];
  const compiled = useMemo(() => compileScene(project, session.sceneId), [project, session.sceneId]);
  const evaluated = controller.evaluateVisuals();
  const canvasW = project.settings.canvas.width;
  const canvasH = project.settings.canvas.height;

  const activeActivityId = controller.activeInputActivityId;
  const activeActivity: Activity | undefined = activeActivityId
    ? project.activities[activeActivityId]
    : undefined;
  const activeRun = activeActivityId ? session.activities[activeActivityId] : undefined;

  const bgAsset = scene?.background.kind === 'asset' ? project.assets[scene.background.assetId] : undefined;
  const bgPoseId = scene ? evaluateSceneBackdropPose(project, scene.id, session.sceneTimeMs) : undefined;
  const bgPose = bgPoseId ? project.poses[bgPoseId] : undefined;
  const bgArtwork = bgPose?.artworkId
    ? project.artworks[bgPose.artworkId]
    : bgAsset?.kind === 'artwork'
      ? project.artworks[bgAsset.artworkId]
      : bgAsset?.kind === 'character'
        ? project.artworks[bgAsset.originalArtworkId]
        : undefined;

  const orderedObjects = (compiled?.visualItems ?? [])
    .map((item) => project.objects[item.objectId])
    .filter((o): o is SceneObject => Boolean(o));

  const renderObject = (obj: SceneObject) => {
    const ev = evaluated[obj.id];
    if (!ev || !ev.visible) return null;

    const piece = activeRun?.kind === 'puzzle' ? activeRun.placements.find(p => p.objectId === obj.id) : undefined;
    const placement = activeRun?.kind === 'dragDrop' ? activeRun.placements.find(p=>p.sourceId===obj.id) : undefined;
    const target = placement && evaluated[placement.targetId]?.transform;
    const t = piece ? {...ev.transform, position:piece.position, rotationDeg:piece.rotationDeg} :
      target ? {...ev.transform,position:{x:target.position.x+(target.size.width-ev.transform.size.width)/2,y:target.position.y+(target.size.height-ev.transform.size.height)/2}} : ev.transform;
    const region = activeActivity?.kind === 'coloring' && activeActivity.config.regions.find(r=>r.objectId===obj.id);
    const fill = region && activeRun?.kind === 'coloring' ? activeRun.regionColors[region.id] : undefined;
    const tap = () => {
      if (region && activeActivity) controller.submitActivityInput(activeActivity.id,{kind:'colorRegion',regionId:region.id,color:selectedColor});
      else controller.tapObject(obj.id);
    };
    const { x, y } = t.position;
    const { width, height } = t.size;
    const cx = x + width / 2;
    const cy = y + height / 2;
    const rot = t.rotationDeg + ev.offsetRotationDeg;
    const sx = (t.flipX ? -1 : 1) * (t.scale?.x ?? 1) * ev.squashX;
    const sy = (t.flipY ? -1 : 1) * (t.scale?.y ?? 1) * ev.squashY;
    const resolvedEffects = resolveEvaluatedEffects(obj, ev);
    const eff3d = resolvedEffects.find(
      (e): e is Extract<typeof e, { kind: 'transform3d' }> => e.kind === 'transform3d'
    );
    const matrix3d = compute3dSvgMatrix(eff3d, cx, cy);
    const filterId = `cs-player-eff-${obj.id}`;
    const useFilter = hasSvgFilterEffects(resolvedEffects);

    const transformAttr = `translate(${ev.offsetX} ${ev.offsetY}) rotate(${rot} ${cx} ${cy}) translate(${cx} ${cy}) scale(${sx} ${sy}) translate(${-cx} ${-cy})${matrix3d ? ` ${matrix3d}` : ''}`;


    return (
      <g
        key={obj.id}
        transform={transformAttr}
        opacity={ev.opacity}
        className="cs-player-obj"
        role="button" aria-label={obj.name} tabIndex={0}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(); } }}
        onPointerDown={e=>{
          if (!piece || piece.locked || !activeActivity) return;
          const svg=e.currentTarget.ownerSVGElement;
          const matrix=svg?.getScreenCTM();
          if (!matrix) return;
          const start=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
          const node=e.currentTarget;
          node.setPointerCapture(e.pointerId);
          const up=(event:PointerEvent)=>{
            const end=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());
            controller.submitActivityInput(activeActivity.id,{kind:'placePuzzlePiece',objectId:obj.id,position:{x:piece.position.x+end.x-start.x,y:piece.position.y+end.y-start.y},rotationDeg:piece.rotationDeg});
            node.removeEventListener('pointercancel',cancel);
          };
          const cancel=()=>node.removeEventListener('pointerup',up);
          node.addEventListener('pointerup',up,{once:true});
          node.addEventListener('pointercancel',cancel,{once:true});
        }}
        onClick={(e) => {
          e.stopPropagation();
          tap();
        }}
      >
        <ObjectEffectFilterDefs filterId={filterId} effects={resolvedEffects} />
        <BackgroundBlurBackdrop x={x} y={y} width={width} height={height} effects={resolvedEffects} />
        <g filter={useFilter ? `url(#${filterId})` : undefined}>
          {obj.kind === 'group' ? (
            <g transform={`translate(${x} ${y})`}>
              {obj.childIds.map((cid) => {
                const child = project.objects[cid];
                return child ? renderObject(child) : null;
              })}
            </g>
          ) : (
            <SceneObjectContent
              doc={project}
              obj={obj}
              ev={fill ? { ...ev, overrideColor: fill } : ev}
              transform={t}
              session={session}
            />
          )}
        </g>
        {ev.highlight && <ObjectHighlight effect={ev.highlight} transform={t}/>}
      </g>
    );
  };

  useTimelineAudioSync(
    project,
    scene?.id,
    session.sceneTimeMs,
    session.status === 'playing'
  );

  return (
    <div className="cs-player">
      {/* Transport Header */}
      <div className="cs-player__bar">
        <div className="cs-player__controls">
          <button
            type="button"
            className="cs-btn cs-btn--sm cs-btn--primary"
            onClick={() => {
              if (session.status === 'paused') {
                void sharedAudioEngine.unlock();
                controller.resume();
              } else {
                controller.pause();
              }
            }}
          >
            {session.status === 'paused' ? <Play size={14} /> : <Pause size={14} />}
            <span>{session.status === 'paused' ? 'Resume' : 'Pause'}</span>
          </button>
          <button type="button" className="cs-btn cs-btn--sm" onClick={() => controller.restart()}>
            <RotateCcw size={14} />
            <span>Restart</span>
          </button>
          <span className="cs-player__status">
            {scene?.name ?? 'Ended'} · {session.status}
          </span>
        </div>

        <div className="cs-player__controls">
          <span className="cs-player__time tabular-nums">
            Scene {(session.sceneTimeMs / 1000).toFixed(1)}s / {((compiled?.durationMs ?? 0) / 1000).toFixed(1)}s
          </span>
          {showDiagnosticsToggle && (
            <button
              type="button"
              className={`cs-btn cs-btn--sm ${showDebug ? 'cs-btn--primary' : ''}`}
              onClick={() => setShowDebug((v) => !v)}
            >
              <Bug size={14} />
              <span>Trace</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Stage */}
      <div className="cs-player__stage-wrap">
        <svg className="cs-player__svg" viewBox={`0 0 ${canvasW} ${canvasH}`}>
          {scene?.background.kind === 'solid' ? (
            <rect x={0} y={0} width={canvasW} height={canvasH} fill={scene.background.color} />
          ) : bgArtwork ? (
            <svg key={`${bgArtwork.id}:${bgArtwork.revision}`} x={0} y={0} width={canvasW} height={canvasH} viewBox={`0 0 ${bgArtwork.artboard.width} ${bgArtwork.artboard.height}`} preserveAspectRatio="xMidYMid slice">
              <ArtworkSvgNodes key={`${bgArtwork.id}:${bgArtwork.revision}`} artwork={bgArtwork} />
            </svg>
          ) : (
            <rect x={0} y={0} width={canvasW} height={canvasH} fill="#F8FAFC" />
          )}

          {orderedObjects.map((obj) => renderObject(obj))}
          <SceneSpotlight states={evaluated} width={canvasW} height={canvasH} included={orderedObjects.map(o=>o.id)}/>
          {activeActivity?.kind === 'drawingTracing' && activeRun?.kind === 'drawingTracing' && project.objects[activeActivity.config.regionObjectId] &&
            <DrawingSurface key={activeRun.attemptId} activity={activeActivity} run={activeRun} region={project.objects[activeActivity.config.regionObjectId]!}
              submit={stroke => controller.submitActivityInput(activeActivity.id,{kind:'addStroke',stroke})} />}
        </svg>

        {/* Interactive Overlay for Non-Canvas-Only Activity Controls */}
        {activeActivity && activeRun && activeRun.status !== 'completed' && (
          <div className="cs-player__activity-overlay">
            {activeActivity.feedbackBarrier === 'manualContinue' && activeRun.status === 'feedback' &&
              <button className="cs-btn cs-btn--primary" disabled={session.feedbackTimeMs < (controller.pendingBarrier?.requiredActionEndMs ?? 0)}
                onClick={() => controller.continueAfterFeedback()}>Continue</button>}
            {activeActivity.kind === 'multipleChoice' && activeRun.kind === 'multipleChoice' && <div className="cs-activity-hud">
              {activeRun.optionOrder.map(id=>{
                const opt=activeActivity.config.options.find(o=>o.id===id);
                return opt && <button key={id} className="cs-btn" aria-pressed={activeRun.selectedOptionIds.includes(id)}
                  onClick={()=>controller.submitActivityInput(activeActivity.id,{kind:'selectOption',optionId:id})}>{project.objects[opt.objectId]?.name}</button>;
              })}
            </div>}
            {activeRun.kind === 'counting' && <output className="cs-activity-hud">Count {activeRun.count}</output>}
            {activeActivity.kind === 'puzzle' && activeRun.kind === 'puzzle' && activeActivity.config.allowRotation &&
              <div className="cs-activity-hud">{activeRun.placements.map(p=><button className="cs-btn" disabled={p.locked} key={p.objectId}
                onClick={()=>controller.submitActivityInput(activeActivity.id,{...p,kind:'placePuzzlePiece',rotationDeg:(p.rotationDeg+15)%360})}>Rotate {project.objects[p.objectId]?.name}</button>)}</div>}
            {activeActivity.submission.mode === 'manual' && !['fillBlanks','voiceAnswer','arrangeOrder'].includes(activeActivity.kind) &&
              <button className="cs-btn cs-btn--primary" onClick={()=>controller.submitActivityInput(activeActivity.id,{kind:'submit'})}>Check answer</button>}
            {activeActivity.kind === 'fillBlanks' && activeRun.kind === 'fillBlanks' && (
              <div className="cs-activity-hud">
                {activeActivity.config.blanks.map((b) => (
                  <input
                    key={b.id}
                    type="text"
                    className="cs-activity-hud__input"
                    placeholder={b.placeholder || 'Type answer…'}
                    value={activeRun.responses[b.id] ?? ''}
                    onCompositionStart={() => setImeComposing(true)}
                    onCompositionEnd={(e) => {
                      setImeComposing(false);
                      controller.submitActivityInput(activeActivity.id, {
                        kind: 'setBlank',
                        blankId: b.id,
                        value: (e.target as HTMLInputElement).value,
                      });
                    }}
                    onChange={(e) =>
                      controller.submitActivityInput(activeActivity.id, {
                        kind: 'setBlank',
                        blankId: b.id,
                        value: e.target.value,
                      })
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !imeComposing) {
                        controller.submitActivityInput(activeActivity.id, { kind: 'submit' });
                      }
                    }}
                  />
                ))}
                <button
                  type="button"
                  className="cs-btn cs-btn--primary"
                  onClick={() => controller.submitActivityInput(activeActivity.id, { kind: 'submit' })}
                >
                  Check Answer
                </button>
              </div>
            )}

            {activeActivity.kind === 'arrangeOrder' && activeRun.kind === 'arrangeOrder' && (
              <div className="cs-activity-hud">
                {activeRun.currentOrder.map((oid, idx) => (
                  <button
                    key={oid}
                    type="button"
                    className="cs-btn"
                    onClick={() =>
                      controller.submitActivityInput(activeActivity.id, {
                        kind: 'reorderItem',
                        fromIndex: idx,
                        toIndex: (idx + 1) % activeRun.currentOrder.length,
                      })
                    }
                  >
                    {project.objects[oid]?.name ?? oid} ↻
                  </button>
                ))}
                <button
                  type="button"
                  className="cs-btn cs-btn--primary"
                  onClick={() => controller.submitActivityInput(activeActivity.id, { kind: 'submit' })}
                >
                  Submit Order
                </button>
              </div>
            )}

            {activeActivity.kind === 'dragDrop' && activeRun.kind === 'dragDrop' && (
              <div className="cs-activity-hud">
                {activeActivity.config.draggableIds.map((did) => (
                  <button
                    key={did}
                    type="button"
                    className={`cs-btn ${dragItem === did ? 'cs-btn--primary' : ''}`}
                    onClick={() => setDragItem(did)}
                  >
                    Pick: {project.objects[did]?.name ?? did}
                  </button>
                ))}
                {dragItem &&
                  activeActivity.config.targets.map((t) => (
                    <button
                      key={t.objectId}
                      type="button"
                      className="cs-btn"
                      onClick={() => {
                        controller.submitActivityInput(activeActivity.id, {
                          kind: 'placeDraggable',
                          draggableId: dragItem,
                          targetId: t.objectId,
                        });
                        setDragItem(null);
                      }}
                    >
                      Drop on {project.objects[t.objectId]?.name ?? t.objectId}
                    </button>
                  ))}
              </div>
            )}

            {activeActivity.kind === 'matchPairs' && activeRun.kind === 'matchPairs' && (
              <div className="cs-activity-hud">
                {activeActivity.config.sourceIds.map((sid) => (
                  <button
                    key={sid}
                    type="button"
                    className={`cs-btn ${matchSource === sid ? 'cs-btn--primary' : ''}`}
                    onClick={() => setMatchSource(sid)}
                  >
                    {project.objects[sid]?.name ?? sid}
                  </button>
                ))}
                {matchSource &&
                  activeActivity.config.targetIds.map((tid) => (
                    <button
                      key={tid}
                      type="button"
                      className="cs-btn"
                      onClick={() => {
                        controller.submitActivityInput(activeActivity.id, {
                          kind: 'connectPair',
                          sourceId: matchSource,
                          targetId: tid,
                        });
                        setMatchSource(null);
                      }}
                    >
                      → {project.objects[tid]?.name ?? tid}
                    </button>
                  ))}
              </div>
            )}

            {activeActivity.kind === 'coloring' && activeRun.kind === 'coloring' && (
              <div className="cs-activity-hud">
                {activeActivity.config.palette.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`cs-btn ${selectedColor === c ? 'cs-btn--primary' : ''}`}
                    onClick={() => setSelectedColor(c)}
                  >
                    {c}
                  </button>
                ))}
                {activeActivity.config.regions.map((reg) => (
                  <button
                    key={reg.id}
                    type="button"
                    className="cs-btn"
                    onClick={() =>
                      controller.submitActivityInput(activeActivity.id, {
                        kind: 'colorRegion',
                        regionId: reg.id,
                        color: selectedColor,
                      })
                    }
                  >
                    Fill {reg.id}
                  </button>
                ))}
              </div>
            )}

            {activeActivity.kind === 'voiceAnswer' && activeRun.kind === 'voiceAnswer' && (
              <VoiceAnswerInput key={activeRun.attemptId} activity={activeActivity} run={activeRun} paused={session.status === 'paused'}
                submit={input=>controller.submitActivityInput(activeActivity.id,input)} />
            )}

            {activeActivity.kind === 'interactiveStory' && (
              <div className="cs-activity-hud">
                {getEligibleStoryChoices(activeActivity, project, session, session.sceneId).map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    className="cs-btn cs-btn--primary"
                    onClick={() =>
                      controller.submitActivityInput(activeActivity.id, {
                        kind: 'chooseStory',
                        choiceId: ch.id,
                      })
                    }
                  >
                    {project.objects[ch.objectId]?.name ?? ch.id}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {session.status === 'ended' && (
          <div className="cs-player__ended">
            <h3>Lesson Complete</h3>
            <button type="button" className="cs-btn cs-btn--primary" onClick={() => controller.restart()}>
              <RotateCcw size={15} />
              <span>Play Again</span>
            </button>
          </div>
        )}
      </div>

      {/* Optional Creator Diagnostics Trace */}
      {showDebug && (
        <div className="cs-player__debug">
          <div className="cs-player__debug-cols">
            <div>
              <strong>Variables:</strong>{' '}
              {Object.entries(session.variables)
                .map(([k, v]) => `${project.variables[k as VariableId]?.name ?? k}=${String(v)}`)
                .join(', ') || 'none'}
            </div>
            <div>
              <strong>Events ({controller.debugTrace.length}):</strong>{' '}
              {controller.debugTrace
                .slice(-5)
                .map((e) => e.summary)
                .join(' → ')}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
