import type { HTMLAttributes } from 'react';
import { cx } from '../../lib/cx';
import { defaultHeadingSize, headingSizeClasses } from './typography.styles';
import type { HeadingLevel, HeadingSize } from './typography.styles';

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  level: HeadingLevel;
  size?: HeadingSize;
}

export const Heading = ({ level, size, className, ...rest }: HeadingProps) => {
  const Tag = `h${level}` as const;

  return (
    <Tag
      className={cx('text-fg', headingSizeClasses[size ?? defaultHeadingSize[level]], className)}
      {...rest}
    />
  );
};
