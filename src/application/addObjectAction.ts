import type { Action, SceneObject, ProjectDocument } from '../domain/models';
import { createId } from '../domain/ids';
import { getObjectClip } from '../engines/timeline';
import { useEditorStore } from './editorStore';
import { useProjectStore } from './projectStore';

export function addObjectAction(
  doc: ProjectDocument,
  primary: SceneObject,
  category: 'motion' | 'appearance',
  specType: string,
) {
  const clip = getObjectClip(doc, primary.id);
  const charAsset =
    primary.kind === 'character' ? doc.assets[primary.assetId] : undefined;
  const actionId = createId<'action'>('actn');
  const range = {
    startMs: 0,
    endMs: Math.min(2000, clip ? clip.range.endMs - clip.range.startMs : 2000),
  };
  let action: Action;

  if (category === 'motion') {
    const spec =
      specType === 'rotate'
        ? {
            type: 'rotate' as const,
            mode: 'by' as const,
            angleDeg: 90,
            direction: 'cw' as const,
          }
        : specType === 'bounce'
          ? {
              type: 'bounce' as const,
              direction: 'up' as const,
              distance: 32,
              speed: 'normal' as const,
              squashStretch: true,
            }
          : specType === 'shake'
            ? {
                type: 'shake' as const,
                axis: 'horizontal' as const,
                distance: 16,
                speed: 'fast' as const,
              }
            : specType === 'moveAlongPath'
              ? {
                  type: 'moveAlongPath' as const,
                  orientToPath: false,
                  segments: [
                    {
                      id: createId('point'),
                      command: {
                        kind: 'M' as const,
                        to: { ...primary.transform.position },
                      },
                    },
                    {
                      id: createId('point'),
                      command: {
                        kind: 'Q' as const,
                        control: {
                          x: primary.transform.position.x + 160,
                          y: primary.transform.position.y - 160,
                        },
                        to: {
                          x: primary.transform.position.x + 320,
                          y: primary.transform.position.y,
                        },
                      },
                    },
                  ],
                }
              : specType === 'flip'
                ? { type: 'flip' as const, axis: 'horizontal' as const }
                : specType === 'returnToPosition'
                  ? {
                      type: 'returnToPosition' as const,
                      targetKind: 'original' as const,
                    }
                  : specType === 'scale'
                    ? {
                        type: 'scale' as const,
                        mode: 'to' as const,
                        scaleX: 1.25,
                        scaleY: 1.25,
                      }
                    : {
                        type: 'move' as const,
                        destination: {
                          kind: 'point' as const,
                          position: {
                            x: primary.transform.position.x + 180,
                            y: primary.transform.position.y,
                          },
                        },
                      };
    action = {
      id: actionId,
      sceneId: primary.sceneId,
      name:
        specType === 'returnToPosition'
          ? 'Return to origin'
          : (specType.charAt(0).toUpperCase() + specType.slice(1))
              .replace(/^Change([A-Z])/, 'Change $1')
              .replace(/([a-z])([A-Z])/g, '$1 $2'),
      enabled: true,
      target: { kind: 'object', objectId: primary.id },
      schedule: {
        kind: 'objectTime',
        ownerObjectId: primary.id,
        timing: { kind: 'range', range, easing: 'easeOut' },
      },
      channelTracks: [],
      endBehavior:
        specType === 'bounce' || specType === 'shake' ? 'restore' : 'hold',
      category: 'motion',
      spec,
    };
  } else {
    const spec =
      specType === 'highlight'
        ? {
            type: 'highlight' as const,
            style: 'glow' as const,
            color: '#FFD166',
            intensity: 0.75,
            width: 6,
          }
        : specType === 'changeColor'
          ? {
              type: 'changeColor' as const,
              color: '#8B7CF6',
              transition: { kind: 'instant' as const },
            }
          : specType === 'changeText' && primary.kind === 'text'
            ? {
                type: 'changeText' as const,
                text: primary.text,
                transition: { kind: 'reveal' as const },
              }
            : specType === 'changeImage' && primary.kind === 'image'
              ? {
                  type: 'changeImage' as const,
                  assetId: primary.assetId,
                  transition: { kind: 'instant' as const },
                }
              : specType === 'changePose' && charAsset?.kind === 'character'
                ? {
                    type: 'changePose' as const,
                    poseId:
                      (primary.kind === 'character' &&
                        primary.poseOverrideId) ||
                      charAsset.defaultPoseId,
                    transition: { kind: 'instant' as const },
                  }
                : specType === 'changeOpacity'
                  ? {
                      type: 'changeOpacity' as const,
                      opacity: 0.5,
                      transition: { kind: 'fade' as const },
                    }
                  : specType === 'hide'
                    ? {
                        type: 'hide' as const,
                        transition: { kind: 'fade' as const },
                      }
                    : {
                        type: 'show' as const,
                        transition: { kind: 'fade' as const },
                      };
    action = {
      id: actionId,
      sceneId: primary.sceneId,
      name:
        specType === 'returnToPosition'
          ? 'Return to origin'
          : (specType.charAt(0).toUpperCase() + specType.slice(1))
              .replace(/^Change([A-Z])/, 'Change $1')
              .replace(/([a-z])([A-Z])/g, '$1 $2'),
      enabled: true,
      target: { kind: 'object', objectId: primary.id },
      schedule: {
        kind: 'objectTime',
        ownerObjectId: primary.id,
        timing: { kind: 'range', range, easing: 'easeInOut' },
      },
      channelTracks: [],
      endBehavior: specType === 'highlight' ? 'restore' : 'hold',
      category: 'appearance',
      spec,
    };
  }
  const result = useProjectStore
    .getState()
    .dispatch({ type: 'addAction', action });
  if (result.ok) {
    const editor = useEditorStore.getState();
    editor.selectAction(action.id);
    editor.openObjectTimeline(primary.id);
  }
  return result;
}
