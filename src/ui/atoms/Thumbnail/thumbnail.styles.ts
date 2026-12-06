export const THUMBNAIL_SIZES = ['sm', 'lg'] as const;

export type ThumbnailSize = (typeof THUMBNAIL_SIZES)[number];

export const thumbnailSizeClasses: Record<ThumbnailSize, string> = {
  sm: 'w-5 h-3.5',
  lg: 'w-16 h-11 shadow-card',
};
