import type {
  BasicAnimationChannel,
  Easing,
  SceneObject,
  StyleAnimationSpec,
  StylePresetCategory,
  TextAnimateBy,
  TextOrder,
} from '../domain/models';

export type AnimationSpeed = 'fast' | 'medium' | 'slow';

export interface PresetDefinition {
  id: string;
  version: number;
  label: string;
  category: StylePresetCategory;
  speed?: AnimationSpeed;
  target: 'object' | 'text';
  channels: BasicAnimationChannel[];
  defaultDurationMs: number;
  defaultEasing: Easing;
  /** Controls relevant to this preset in the compound / text editor */
  controls: {
    distance?: boolean;
    amount?: boolean;
    repeatCount?: boolean;
    textControls?: boolean;
  };
  defaultDistance?: number;
  defaultAmount?: number;
  defaultRepeatCount?: number;
  defaultAnimateBy?: TextAnimateBy;
  defaultOrder?: TextOrder;
  defaultStagger?: number;
}

export const SPEED_DEFAULT_DURATION_MS: Record<AnimationSpeed, number> = {
  fast: 350,
  medium: 600,
  slow: 1000,
};

export const BASIC_PRESETS: PresetDefinition[] = [
  {
    id: 'basic.position',
    version: 1,
    label: 'Position',
    category: 'basic',
    target: 'object',
    channels: ['position'],
    defaultDurationMs: 500,
    defaultEasing: 'easeOut',
    controls: {},
  },
  {
    id: 'basic.scale',
    version: 1,
    label: 'Scale',
    category: 'basic',
    target: 'object',
    channels: ['scale'],
    defaultDurationMs: 500,
    defaultEasing: 'easeOut',
    controls: {},
  },
  {
    id: 'basic.rotation',
    version: 1,
    label: 'Rotation',
    category: 'basic',
    target: 'object',
    channels: ['rotation'],
    defaultDurationMs: 500,
    defaultEasing: 'easeOut',
    controls: {},
  },
  {
    id: 'basic.size',
    version: 1,
    label: 'Size',
    category: 'basic',
    target: 'object',
    channels: ['size'],
    defaultDurationMs: 500,
    defaultEasing: 'easeOut',
    controls: {},
  },
  {
    id: 'basic.opacity',
    version: 1,
    label: 'Opacity',
    category: 'basic',
    target: 'object',
    channels: ['opacity'],
    defaultDurationMs: 500,
    defaultEasing: 'easeOut',
    controls: {},
  },
];

function objPreset(
  category: 'enter' | 'cycle' | 'exit',
  slug: string,
  label: string,
  speed: AnimationSpeed,
  channels: BasicAnimationChannel[],
  controls: PresetDefinition['controls'] = {},
  defaults: Partial<PresetDefinition> = {}
): PresetDefinition {
  return {
    id: `object.${category}.${slug}`,
    version: 1,
    label,
    category,
    speed,
    target: 'object',
    channels,
    defaultDurationMs: SPEED_DEFAULT_DURATION_MS[speed],
    defaultEasing: category === 'cycle' ? 'linear' : 'easeOut',
    controls,
    defaultDistance: 200,
    defaultAmount: 1,
    defaultRepeatCount: category === 'cycle' ? 1 : undefined,
    ...defaults,
  };
}

export const ENTER_PRESETS: PresetDefinition[] = [
  objPreset('enter', 'burst', 'Burst', 'fast', ['scale', 'opacity'], { amount: true }),
  objPreset('enter', 'ignite', 'Ignite', 'fast', ['scale', 'rotation', 'opacity'], { amount: true }),
  objPreset('enter', 'sweep', 'Sweep', 'fast', ['position', 'opacity'], { distance: true }),
  objPreset('enter', 'slam', 'Slam', 'fast', ['position', 'scale'], { distance: true }),
  objPreset('enter', 'descend', 'Descend', 'medium', ['position', 'opacity'], { distance: true }),
  objPreset('enter', 'magnify', 'Magnify', 'medium', ['scale', 'opacity'], { amount: true }),
  objPreset('enter', 'glide', 'Glide', 'medium', ['position', 'opacity'], { distance: true }),
  objPreset('enter', 'drop', 'Drop', 'medium', ['position'], { distance: true }),
  objPreset('enter', 'reveal', 'Reveal', 'slow', ['opacity', 'scale'], { amount: true }),
  objPreset('enter', 'rise', 'Rise', 'slow', ['position', 'opacity'], { distance: true }),
  objPreset('enter', 'tip', 'Tip', 'slow', ['rotation', 'opacity'], { amount: true }),
  objPreset('enter', 'feather', 'Feather', 'slow', ['position', 'rotation', 'opacity'], { distance: true }),
];

export const CYCLE_PRESETS: PresetDefinition[] = [
  objPreset('cycle', 'crank', 'Crank', 'fast', ['rotation'], { amount: true, repeatCount: true }),
  objPreset('cycle', 'press', 'Press', 'fast', ['scale'], { amount: true, repeatCount: true }),
  objPreset('cycle', 'pop', 'Pop', 'fast', ['scale'], { amount: true, repeatCount: true }),
  objPreset('cycle', 'scoot', 'Scoot', 'fast', ['position'], { distance: true, repeatCount: true }),
  objPreset('cycle', 'spin', 'Spin', 'medium', ['rotation'], { amount: true, repeatCount: true }),
  objPreset('cycle', 'flip', 'Flip', 'medium', ['scale'], { repeatCount: true }),
  objPreset('cycle', 'tick', 'Tick', 'medium', ['rotation'], { amount: true, repeatCount: true }),
  objPreset('cycle', 'creep', 'Creep', 'medium', ['position'], { distance: true, repeatCount: true }),
  objPreset('cycle', 'float', 'Float', 'slow', ['position'], { distance: true, repeatCount: true }),
  objPreset('cycle', 'orbit', 'Orbit', 'slow', ['position'], { distance: true, repeatCount: true }),
  objPreset('cycle', 'breathe', 'Breathe', 'slow', ['scale', 'opacity'], { amount: true, repeatCount: true }),
  objPreset('cycle', 'pulse', 'Pulse', 'slow', ['scale'], { amount: true, repeatCount: true }),
];

export const EXIT_PRESETS: PresetDefinition[] = [
  objPreset('exit', 'launch', 'Launch', 'fast', ['position', 'scale', 'opacity'], { distance: true }),
  objPreset('exit', 'vanish', 'Vanish', 'fast', ['opacity'], {}),
  objPreset('exit', 'flick', 'Flick', 'fast', ['position', 'rotation', 'opacity'], { distance: true }),
  objPreset('exit', 'swipe', 'Swipe', 'fast', ['position', 'opacity'], { distance: true }),
  objPreset('exit', 'poof', 'Poof', 'medium', ['scale', 'opacity'], { amount: true }),
  objPreset('exit', 'deflate', 'Deflate', 'medium', ['scale', 'opacity'], { amount: true }),
  objPreset('exit', 'fling', 'Fling', 'medium', ['position', 'rotation', 'opacity'], { distance: true }),
  objPreset('exit', 'splat', 'Splat', 'medium', ['scale', 'opacity'], { amount: true }),
  objPreset('exit', 'evaporate', 'Evaporate', 'slow', ['position', 'scale', 'opacity'], { distance: true }),
  objPreset('exit', 'recede', 'Recede', 'slow', ['scale', 'opacity'], { amount: true }),
  objPreset('exit', 'sink', 'Sink', 'slow', ['position', 'opacity'], { distance: true }),
  objPreset('exit', 'tumble', 'Tumble', 'slow', ['position', 'rotation', 'opacity'], { distance: true }),
];

const TEXT_UNIT_SPECS: Array<{
  slug: string;
  label: string;
  speed: AnimationSpeed;
  animateBy?: TextAnimateBy;
  order?: TextOrder;
  stagger?: number;
}> = [
  { slug: 'typewriter', label: 'Typewriter', speed: 'fast', animateBy: 'character', stagger: 0.7 },
  { slug: 'magnify', label: 'Magnify', speed: 'fast' },
  { slug: 'rise', label: 'Rise', speed: 'fast' },
  { slug: 'glitch-rise', label: 'Glitch Rise', speed: 'fast' },
  { slug: 'arc', label: 'Arc', speed: 'fast' },
  { slug: 'cartoon', label: 'Cartoon', speed: 'fast' },
  { slug: 'error', label: 'Error', speed: 'fast' },
  { slug: 'focus', label: 'Focus', speed: 'medium' },
  { slug: 'slide', label: 'Slide', speed: 'medium' },
  { slug: 'twist', label: 'Twist', speed: 'medium' },
  { slug: 'spring', label: 'Spring', speed: 'medium' },
  { slug: 'domino', label: 'Domino', speed: 'medium' },
  { slug: 'domino-glide', label: 'Domino Glide', speed: 'medium' },
  { slug: 'swoop', label: 'Swoop', speed: 'medium' },
  { slug: 'glitch', label: 'Glitch', speed: 'medium' },
  { slug: 'rain', label: 'Rain', speed: 'medium' },
  { slug: 'random-rain', label: 'Random Rain', speed: 'medium', order: 'random' },
  { slug: 'word-spin', label: 'Word Spin', speed: 'medium', animateBy: 'word' },
  { slug: 'pivot', label: 'Pivot', speed: 'medium' },
  { slug: 'popcorn', label: 'Popcorn', speed: 'medium' },
  { slug: 'vortex', label: 'Vortex', speed: 'medium' },
  { slug: 'soft-focus', label: 'Soft focus', speed: 'medium' },
  { slug: 'moonwalk', label: 'Moonwalk', speed: 'medium' },
  { slug: 'evaporate', label: 'Evaporate', speed: 'medium' },
  { slug: 'snap-zoom', label: 'Snap zoom', speed: 'medium' },
  { slug: 'typequake', label: 'Typequake', speed: 'medium' },
  { slug: 'grand-finale', label: 'Grand finale', speed: 'medium' },
  { slug: 'spotlight', label: 'Spotlight', speed: 'medium' },
  { slug: 'pulse-train', label: 'Pulse train', speed: 'medium' },
  { slug: 'aftershock', label: 'Aftershock', speed: 'medium' },
  { slug: 'scritto', label: 'Scritto', speed: 'slow', animateBy: 'character', stagger: 0.75 },
  { slug: 'scootch', label: 'Scootch', speed: 'slow' },
  { slug: 'fall', label: 'Fall', speed: 'slow' },
  { slug: 'spin', label: 'Spin', speed: 'slow' },
  { slug: 'random-focus', label: 'Random Focus', speed: 'slow', order: 'random' },
];

function buildTextPresets(category: 'text-enter' | 'text-exit'): PresetDefinition[] {
  const prefix = category === 'text-enter' ? 'text.enter' : 'text.exit';
  return TEXT_UNIT_SPECS.map((spec) => ({
    id: `${prefix}.${spec.slug}`,
    version: 1,
    label: spec.label,
    category,
    speed: spec.speed,
    target: 'text',
    channels: ['position', 'scale', 'rotation', 'opacity'],
    defaultDurationMs: SPEED_DEFAULT_DURATION_MS[spec.speed],
    defaultEasing: 'easeOut',
    controls: { amount: true, textControls: true },
    defaultAmount: 1,
    defaultAnimateBy: spec.animateBy ?? 'character',
    defaultOrder: spec.order ?? (category === 'text-exit' ? 'reverse' : 'forward'),
    defaultStagger: spec.stagger ?? 0.55,
  }));
}

export const TEXT_ENTER_PRESETS: PresetDefinition[] = buildTextPresets('text-enter');
export const TEXT_EXIT_PRESETS: PresetDefinition[] = buildTextPresets('text-exit');

export const ALL_ANIMATION_PRESETS: PresetDefinition[] = [
  ...BASIC_PRESETS,
  ...ENTER_PRESETS,
  ...CYCLE_PRESETS,
  ...EXIT_PRESETS,
  ...TEXT_ENTER_PRESETS,
  ...TEXT_EXIT_PRESETS,
];

export const PRESET_BY_ID: Record<string, PresetDefinition> = Object.fromEntries(
  ALL_ANIMATION_PRESETS.map((p) => [p.id, p])
);

export function createDefaultStyleSpec(
  preset: PresetDefinition,
  obj: SceneObject,
  seed = 1337
): StyleAnimationSpec {
  if (preset.category === 'basic') {
    switch (preset.id) {
      case 'basic.position':
        return {
          kind: 'basic',
          channel: 'position',
          mode: 'in',
          direction: 'left',
          distance: 200,
          axis: 'both',
          startX: Math.round(obj.transform.position.x),
          startY: Math.round(obj.transform.position.y),
          endX: Math.round(obj.transform.position.x),
          endY: Math.round(obj.transform.position.y),
        };
      case 'basic.scale':
        return {
          kind: 'basic',
          channel: 'scale',
          mode: 'in',
          amountPct: 120,
          axis: 'both',
          linked: true,
          startX: 120,
          startY: 120,
          endX: 100,
          endY: 100,
        };
      case 'basic.rotation':
        return {
          kind: 'basic',
          channel: 'rotation',
          mode: 'in',
          direction: 'cw',
          amountDeg: 180,
          startDeg: Math.round(obj.transform.rotationDeg - 180),
          endDeg: Math.round(obj.transform.rotationDeg),
        };
      case 'basic.size':
        return {
          kind: 'basic',
          channel: 'size',
          mode: 'in',
          amountPx: 50,
          axis: 'both',
          linked: true,
          startW: Math.max(16, Math.round(obj.transform.size.width - 50)),
          startH: Math.max(16, Math.round(obj.transform.size.height - 50)),
          endW: Math.round(obj.transform.size.width),
          endH: Math.round(obj.transform.size.height),
        };
      case 'basic.opacity':
      default:
        return {
          kind: 'basic',
          channel: 'opacity',
          mode: 'in',
          amountPct: 0,
          startPct: 0,
          endPct: Math.round(obj.opacity * 100),
        };
    }
  }

  return {
    kind: 'preset',
    presetId: preset.id,
    presetVersion: preset.version,
    category: preset.category,
    distance: preset.defaultDistance,
    amount: preset.defaultAmount,
    repeatCount: preset.defaultRepeatCount,
    animateBy: preset.defaultAnimateBy,
    order: preset.defaultOrder,
    stagger: preset.defaultStagger,
    seed,
  };
}
