export const HEADING_LEVELS = [1, 2, 3, 4] as const;
export const HEADING_SIZES = ['sm', 'md', 'lg', 'xl'] as const;
export const TEXT_SIZES = ['xs', 'sm', 'base'] as const;
export const TEXT_TONES = ['default', 'muted', 'subtle', 'primary', 'success', 'danger', 'warning'] as const;
export const TEXT_WEIGHTS = ['normal', 'medium', 'semibold', 'bold'] as const;

export type HeadingLevel = (typeof HEADING_LEVELS)[number];
export type HeadingSize = (typeof HEADING_SIZES)[number];
export type TextSize = (typeof TEXT_SIZES)[number];
export type TextTone = (typeof TEXT_TONES)[number];
export type TextWeight = (typeof TEXT_WEIGHTS)[number];

export const headingSizeClasses: Record<HeadingSize, string> = {
  sm: 'text-base font-semibold',
  md: 'text-lg font-semibold',
  lg: 'text-2xl font-bold',
  xl: 'text-3xl font-bold',
};

// Semantic level and visual size are separate: the document outline must stay correct for
// assistive tech even when a card title (<h3>) has to look smaller or larger.
export const defaultHeadingSize: Record<HeadingLevel, HeadingSize> = {
  1: 'lg',
  2: 'md',
  3: 'sm',
  4: 'sm',
};

export const textSizeClasses: Record<TextSize, string> = {
  xs: 'text-xs',
  sm: 'text-sm',
  base: 'text-base',
};

export const textToneClasses: Record<TextTone, string> = {
  default: 'text-fg',
  muted: 'text-fg-muted',
  subtle: 'text-fg-subtle',
  primary: 'text-primary-fg',
  success: 'text-success',
  danger: 'text-danger',
  warning: 'text-warning',
};

export const textWeightClasses: Record<TextWeight, string> = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
};
