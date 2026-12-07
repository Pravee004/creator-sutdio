export type ButtonStyleId =
  | 'kids-rounded'
  | 'pill'
  | 'soft'
  | 'outline'
  | 'solid'
  | 'playful'
  | 'gradient'
  | 'minimal';

export interface ButtonConfig {
  label: string;
  styleId: ButtonStyleId;
  cornerRadius?: number;
  fill?: string;
  gradientTo?: string;
  stroke?: string;
  strokeWidth?: number;
  textColor?: string;
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: number;
  shadowEnabled?: boolean;
  paddingX?: number;
  paddingY?: number;
}

export interface ButtonStylePreset {
  id: ButtonStyleId;
  name: string;
  cornerRadius: number;
  fill: string;
  gradientTo?: string;
  stroke: string;
  strokeWidth: number;
  textColor: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  shadowEnabled: boolean;
  shadowColor: string;
  shadowOffsetY: number;
  shadowBlur: number;
  paddingX: number;
  paddingY: number;
}

export const BUTTON_STYLE_PRESETS: readonly ButtonStylePreset[] = [
  {
    id: 'kids-rounded',
    name: 'Kids Rounded',
    cornerRadius: 24,
    fill: '#6C5CE7',
    stroke: '#4B3CC4',
    strokeWidth: 3,
    textColor: '#FFFFFF',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 34,
    fontWeight: 700,
    shadowEnabled: true,
    shadowColor: 'rgba(45, 34, 130, 0.38)',
    shadowOffsetY: 6,
    shadowBlur: 0,
    paddingX: 28,
    paddingY: 16,
  },
  {
    id: 'pill',
    name: 'Pill',
    cornerRadius: 999,
    fill: '#0EA5E9',
    stroke: 'transparent',
    strokeWidth: 0,
    textColor: '#FFFFFF',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 32,
    fontWeight: 700,
    shadowEnabled: true,
    shadowColor: 'rgba(14, 165, 233, 0.35)',
    shadowOffsetY: 8,
    shadowBlur: 18,
    paddingX: 32,
    paddingY: 16,
  },
  {
    id: 'soft',
    name: 'Soft',
    cornerRadius: 18,
    fill: '#EDE9FE',
    stroke: '#DDD6FE',
    strokeWidth: 2,
    textColor: '#4C1D95',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 32,
    fontWeight: 600,
    shadowEnabled: false,
    shadowColor: 'rgba(0, 0, 0, 0.15)',
    shadowOffsetY: 4,
    shadowBlur: 10,
    paddingX: 24,
    paddingY: 14,
  },
  {
    id: 'outline',
    name: 'Outline',
    cornerRadius: 16,
    fill: 'rgba(255, 255, 255, 0.04)',
    stroke: '#A78BFA',
    strokeWidth: 3,
    textColor: '#F5F3FF',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 32,
    fontWeight: 600,
    shadowEnabled: false,
    shadowColor: 'rgba(0, 0, 0, 0.2)',
    shadowOffsetY: 4,
    shadowBlur: 12,
    paddingX: 24,
    paddingY: 14,
  },
  {
    id: 'solid',
    name: 'Solid',
    cornerRadius: 14,
    fill: '#10B981',
    stroke: 'transparent',
    strokeWidth: 0,
    textColor: '#FFFFFF',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 32,
    fontWeight: 700,
    shadowEnabled: true,
    shadowColor: 'rgba(16, 185, 129, 0.32)',
    shadowOffsetY: 6,
    shadowBlur: 14,
    paddingX: 24,
    paddingY: 14,
  },
  {
    id: 'playful',
    name: 'Playful',
    cornerRadius: 28,
    fill: '#F59E0B',
    stroke: '#B45309',
    strokeWidth: 4,
    textColor: '#1F2937',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 34,
    fontWeight: 800,
    shadowEnabled: true,
    shadowColor: 'rgba(180, 83, 9, 0.45)',
    shadowOffsetY: 7,
    shadowBlur: 0,
    paddingX: 28,
    paddingY: 16,
  },
  {
    id: 'gradient',
    name: 'Gradient',
    cornerRadius: 22,
    fill: '#EC4899',
    gradientTo: '#8B5CF6',
    stroke: 'rgba(255, 255, 255, 0.28)',
    strokeWidth: 2,
    textColor: '#FFFFFF',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 32,
    fontWeight: 700,
    shadowEnabled: true,
    shadowColor: 'rgba(139, 92, 246, 0.4)',
    shadowOffsetY: 8,
    shadowBlur: 18,
    paddingX: 28,
    paddingY: 16,
  },
  {
    id: 'minimal',
    name: 'Minimal',
    cornerRadius: 10,
    fill: '#27272A',
    stroke: '#3F3F46',
    strokeWidth: 1,
    textColor: '#FAFAFA',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 28,
    fontWeight: 500,
    shadowEnabled: false,
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOffsetY: 2,
    shadowBlur: 6,
    paddingX: 20,
    paddingY: 12,
  },
];

const PRESET_MAP = new Map<ButtonStyleId, ButtonStylePreset>(
  BUTTON_STYLE_PRESETS.map((p) => [p.id, p])
);

export function isButtonStyleId(value: string | undefined | null): value is ButtonStyleId {
  return Boolean(value && PRESET_MAP.has(value as ButtonStyleId));
}

export function getButtonStylePreset(styleId: ButtonStyleId): ButtonStylePreset {
  return PRESET_MAP.get(styleId) ?? BUTTON_STYLE_PRESETS[0]!;
}

export interface ResolvedButtonStyle {
  styleId: ButtonStyleId;
  cornerRadius: number;
  fill: string;
  gradientTo?: string;
  stroke: string;
  strokeWidth: number;
  textColor: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  shadowEnabled: boolean;
  shadowColor: string;
  shadowOffsetY: number;
  shadowBlur: number;
  paddingX: number;
  paddingY: number;
}

export function resolveButtonVisualStyle(
  config: ButtonConfig,
  overrideStyleId?: ButtonStyleId
): ResolvedButtonStyle {
  const effectiveStyleId = overrideStyleId ?? config.styleId;
  const preset = getButtonStylePreset(effectiveStyleId);
  const usingOverride = Boolean(overrideStyleId && overrideStyleId !== config.styleId);
  return {
    styleId: effectiveStyleId,
    cornerRadius: !usingOverride && config.cornerRadius !== undefined ? config.cornerRadius : preset.cornerRadius,
    fill: !usingOverride && config.fill !== undefined ? config.fill : preset.fill,
    gradientTo: !usingOverride && config.gradientTo !== undefined ? config.gradientTo : preset.gradientTo,
    stroke: !usingOverride && config.stroke !== undefined ? config.stroke : preset.stroke,
    strokeWidth: !usingOverride && config.strokeWidth !== undefined ? config.strokeWidth : preset.strokeWidth,
    textColor: !usingOverride && config.textColor !== undefined ? config.textColor : preset.textColor,
    fontFamily: config.fontFamily ?? preset.fontFamily,
    fontSize: config.fontSize ?? preset.fontSize,
    fontWeight: config.fontWeight ?? preset.fontWeight,
    shadowEnabled: !usingOverride && config.shadowEnabled !== undefined ? config.shadowEnabled : preset.shadowEnabled,
    shadowColor: preset.shadowColor,
    shadowOffsetY: preset.shadowOffsetY,
    shadowBlur: preset.shadowBlur,
    paddingX: config.paddingX ?? preset.paddingX,
    paddingY: config.paddingY ?? preset.paddingY,
  };
}

export function resetButtonStyleConfig(config: ButtonConfig, nextStyleId?: ButtonStyleId): ButtonConfig {
  const styleId = nextStyleId ?? config.styleId;
  const preset = getButtonStylePreset(styleId);
  return {
    label: config.label,
    styleId,
    cornerRadius: preset.cornerRadius,
    fill: preset.fill,
    ...(preset.gradientTo ? { gradientTo: preset.gradientTo } : {}),
    stroke: preset.stroke,
    strokeWidth: preset.strokeWidth,
    textColor: preset.textColor,
    fontFamily: preset.fontFamily,
    fontSize: preset.fontSize,
    fontWeight: preset.fontWeight,
    shadowEnabled: preset.shadowEnabled,
    paddingX: preset.paddingX,
    paddingY: preset.paddingY,
  };
}
