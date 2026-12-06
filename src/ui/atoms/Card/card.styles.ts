export const CARD_VARIANTS = ['surface', 'muted'] as const;
export const CARD_PADDINGS = ['none', 'sm', 'md', 'lg'] as const;

export type CardVariant = (typeof CARD_VARIANTS)[number];
export type CardPadding = (typeof CARD_PADDINGS)[number];

export const cardVariantClasses: Record<CardVariant, string> = {
  surface: 'bg-surface border border-border shadow-card',
  muted: 'bg-surface-muted',
};

export const cardPaddingClasses: Record<CardPadding, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
};
