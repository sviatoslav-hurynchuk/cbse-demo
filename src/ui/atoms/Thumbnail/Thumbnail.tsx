import { cx } from '../../lib/cx';
import { thumbnailSizeClasses } from './thumbnail.styles';
import type { ThumbnailSize } from './thumbnail.styles';

export interface ThumbnailProps {
  src: string;
  /** Pass an empty string when the image only decorates text that already names it. */
  alt: string;
  size?: ThumbnailSize;
  className?: string;
}

export const Thumbnail = ({ src, alt, size = 'sm', className }: ThumbnailProps) => (
  <img
    src={src}
    alt={alt}
    loading="lazy"
    className={cx(
      'shrink-0 object-cover rounded-media border border-border',
      thumbnailSizeClasses[size],
      className,
    )}
  />
);
