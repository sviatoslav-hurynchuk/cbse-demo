export const SPINNER_SIZES = ['sm', 'md', 'lg'] as const;

export type SpinnerSize = (typeof SPINNER_SIZES)[number];

export const spinnerSizeClasses: Record<SpinnerSize, string> = {
  sm: 'size-4 border-2',
  md: 'size-8 border-3',
  lg: 'size-10 border-4',
};
