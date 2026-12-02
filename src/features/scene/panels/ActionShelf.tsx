import {
  Spline,
  Palette,
  Type,
  Image,
  PersonStanding,
  ArrowUpRight,
  RotateCw,
  Waves,
  Activity,
  Scaling,
  FlipHorizontal2,
  Undo2,
  Sun,
  Eye,
  EyeOff,
  Blend,
  MoveRight,
  Timer,
  ChevronRight,
} from 'lucide-react';
import type { Action, SceneObject } from '../../../domain/models';

export const actionPresets = {
  moveAlongPath: [Spline, 'Path'],
  move: [ArrowUpRight, 'Move'],
  rotate: [RotateCw, 'Rotate'],
  bounce: [Waves, 'Bounce'],
  shake: [Activity, 'Shake'],
  scale: [Scaling, 'Scale'],
  flip: [FlipHorizontal2, 'Flip'],
  returnToPosition: [Undo2, 'Return'],
  show: [Eye, 'Show'],
  hide: [EyeOff, 'Hide'],
  changeColor: [Palette, 'Color'],
  changeText: [Type, 'Text'],
  changePose: [PersonStanding, 'Pose'],
  changeImage: [Image, 'Image'],
  highlight: [Sun, 'Highlight'],
  changeOpacity: [Blend, 'Opacity'],
} as const;
const motion = [
  'move',
  'rotate',
  'bounce',
  'shake',
  'scale',
  'flip',
  'returnToPosition',
  'moveAlongPath',
] as const;
const appearance = ['show', 'hide', 'highlight', 'changeOpacity'] as const;
export function availablePresets(
  category: 'motion' | 'appearance',
  object: SceneObject,
) {
  const choices: (keyof typeof actionPresets)[] =
    category === 'motion' ? [...motion] : [...appearance];
  if (category === 'appearance') {
    if (object.kind === 'text' || object.kind === 'shape')
      choices.push('changeColor');
    if (object.kind === 'text') choices.push('changeText');
    if (object.kind === 'character') choices.push('changePose');
    if (object.kind === 'image') choices.push('changeImage');
  }
  return choices;
}
export function ActionShelf({
  category,
  object,
  actions,
  adding,
  onAdd,
  onSelect,
}: {
  object: SceneObject;
  category: 'motion' | 'appearance';
  actions: Action[];
  adding: boolean;
  onAdd: (type: string) => void;
  onSelect: (id: Action['id']) => void;
}) {
  const choices = availablePresets(category, object);
  return (
    <div className="cs-action-shelf">
      {adding && (
        <div
          className="cs-action-shelf__presets"
          aria-label={category + ' presets'}
        >
          {choices.map((type) => {
            const [Icon, label] = actionPresets[type];
            return (
              <button
                key={type}
                type="button"
                className="cs-action-shelf__preset"
                aria-label={'Add ' + label}
                onClick={() => onAdd(type)}
              >
                <Icon size={17} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      )}
      {actions.map((action) => {
        const [Icon] = actionPresets[
          ('type' in action.spec ? action.spec.type : '') as keyof typeof actionPresets
        ] ?? [MoveRight];
        const timing = action.schedule.timing;
        const duration =
          timing.kind === 'range'
            ? timing.range.endMs - timing.range.startMs
            : 0;
        return (
          <button
            key={action.id}
            type="button"
            className="cs-action-shelf__action"
            onClick={() => onSelect(action.id)}
          >
            <Icon size={15} />
            <span>{action.name}</span>
            <small>
              <Timer size={11} />
              {(duration / 1000).toFixed(2)}s
            </small>
            <ChevronRight size={12} />
          </button>
        );
      })}
    </div>
  );
}
