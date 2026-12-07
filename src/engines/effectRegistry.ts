import type {
  EffectRGBA,
  NewEffectKind,
  SceneObject,
  VisualEffect,
} from '../domain/models';

export interface EffectCatalogEntry {
  kind: NewEffectKind;
  label: string;
  description: string;
}

export const EFFECT_CATALOG: readonly EffectCatalogEntry[] = [
  { kind: 'innerShadow', label: 'Inner shadow', description: 'Shading inside the object silhouette' },
  { kind: 'dropShadow', label: 'Drop shadow', description: 'Shadow outside the object' },
  { kind: 'layerBlur', label: 'Layer blur', description: 'Blur the object content' },
  { kind: 'backgroundBlur', label: 'Background blur', description: 'Blur content behind the object' },
  { kind: 'noise', label: 'Noise', description: 'Deterministic procedural grain' },
  { kind: 'texture', label: 'Texture', description: 'Procedural surface displacement' },
  { kind: 'transform3d', label: '3D transform', description: 'Rotate or translate in 2.5D space' },
];

export const EFFECT_LABELS: Record<VisualEffect['kind'], string> = {
  innerShadow: 'Inner shadow',
  dropShadow: 'Drop shadow',
  layerBlur: 'Layer blur',
  backgroundBlur: 'Background blur',
  noise: 'Noise',
  texture: 'Texture',
  transform3d: '3D transform',
  shadow: 'Shadow',
  blur: 'Blur',
  glow: 'Glow',
  outline: 'Outline',
};

export function createDefaultEffect(kind: NewEffectKind, id: string, seed = 104729): VisualEffect {
  switch (kind) {
    case 'innerShadow':
      return {
        id,
        kind: 'innerShadow',
        enabled: true,
        params: {
          offset: { x: 0, y: 4 },
          blur: 4,
          spread: 0,
          color: { r: 0, g: 0, b: 0, a: 0.25 },
        },
      };
    case 'dropShadow':
      return {
        id,
        kind: 'dropShadow',
        enabled: true,
        params: {
          offset: { x: 0, y: 4 },
          blur: 4,
          spread: 0,
          color: { r: 0, g: 0, b: 0, a: 0.25 },
          showBehindTransparentAreas: false,
        },
      };
    case 'layerBlur':
      return {
        id,
        kind: 'layerBlur',
        enabled: true,
        params: {
          mode: 'uniform',
          radius: 4,
          start: 0,
          end: 4,
          from: { x: 0.5, y: 0 },
          to: { x: 0.5, y: 1 },
        },
      };
    case 'backgroundBlur':
      return {
        id,
        kind: 'backgroundBlur',
        enabled: true,
        params: {
          mode: 'uniform',
          radius: 4,
          start: 0,
          end: 4,
          from: { x: 0.5, y: 0 },
          to: { x: 0.5, y: 1 },
        },
      };
    case 'noise':
      return {
        id,
        kind: 'noise',
        enabled: true,
        params: {
          mode: 'mono',
          size: { x: 0.5, y: 0.5 },
          density: 1,
          monoColor: { r: 0, g: 0, b: 0, a: 0.25 },
          duoColors: [
            { r: 0, g: 0, b: 0, a: 0.25 },
            { r: 255, g: 255, b: 255, a: 0.25 },
          ],
          opacity: 0.25,
          seed,
        },
      };
    case 'texture':
      return {
        id,
        kind: 'texture',
        enabled: true,
        params: {
          size: { x: 0.5, y: 0.5 },
          radius: 4,
          clipToShape: false,
          seed,
        },
      };
    case 'transform3d':
      return {
        id,
        kind: 'transform3d',
        enabled: true,
        params: {
          rotationX: 0,
          rotationY: 0,
          rotationZ: 0,
          depth: 0,
          origin: { x: 0.5, y: 0.5 },
        },
      };
  }
}

export function getObjectEffects(obj: SceneObject): VisualEffect[] {
  if (obj.kind === 'shape' || obj.kind === 'text' || obj.kind === 'button' || obj.kind === 'dataDisplay') {
    return obj.appearance.effects;
  }
  return obj.appearanceOverride?.effects ?? [];
}

export function buildEffectsPatch(
  obj: SceneObject,
  effects: VisualEffect[]
): Partial<SceneObject> {
  if (obj.kind === 'shape' || obj.kind === 'text' || obj.kind === 'button' || obj.kind === 'dataDisplay') {
    return {
      appearance: {
        ...obj.appearance,
        effects,
      },
    } as Partial<SceneObject>;
  }
  return {
    appearanceOverride: {
      ...obj.appearanceOverride,
      effects,
    },
  };
}

export function rgbaToHex(c: EffectRGBA): string {
  const toHex = (n: number) =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, '0')
      .toUpperCase();
  return `#${toHex(c.r)}${toHex(c.g)}${toHex(c.b)}`;
}

export function hexToRgba(hex: string, a: number): EffectRGBA | null {
  const clean = hex.trim().replace(/^#?/, '');
  if (!/^[0-9A-Fa-f]{6}$/.test(clean)) return null;
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
    a: Math.max(0, Math.min(1, a)),
  };
}

export function clampBlurRadius(v: number): number {
  return Number.isFinite(v) ? Math.max(0, Math.min(256, v)) : 0;
}

export function clampNoiseSize(v: number): number {
  return Number.isFinite(v) ? Math.max(0.1, Math.min(64, v)) : 0.5;
}

export function clampUnit01(v: number): number {
  return Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0;
}
