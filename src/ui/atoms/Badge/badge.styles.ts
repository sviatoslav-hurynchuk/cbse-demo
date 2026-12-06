export const BADGE_TONES = ['neutral', 'primary', 'success', 'danger', 'warning'] as const;

export type BadgeTone = (typeof BADGE_TONES)[number];

export const badgeToneClasses: Record<BadgeTone, string> = {
  neutral: 'bg-surface-muted text-fg-muted',
  primary: 'bg-primary-soft text-on-primary-soft',
  success: 'bg-success-soft text-success',
  danger: 'bg-danger-soft text-danger',
  warning: 'bg-warning-soft text-on-warning-soft',
};
