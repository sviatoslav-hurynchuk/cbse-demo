export const STAT_VALUE_TONES = ['default', 'primary', 'success', 'danger', 'warning'] as const;
export const STAT_CAPTION_TONES = ['muted', 'success', 'danger', 'warning'] as const;
export const STAT_SIZES = ['sm', 'md'] as const;

export type StatValueTone = (typeof STAT_VALUE_TONES)[number];
export type StatCaptionTone = (typeof STAT_CAPTION_TONES)[number];
export type StatSize = (typeof STAT_SIZES)[number];

export const statValueSizeClasses: Record<StatSize, string> = {
  sm: 'text-lg',
  md: 'text-2xl',
};
