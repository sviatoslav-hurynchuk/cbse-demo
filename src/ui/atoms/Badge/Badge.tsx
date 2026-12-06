import type { HTMLAttributes } from 'react';
import { cx } from '../../lib/cx';
import { badgeToneClasses } from './badge.styles';
import type { BadgeTone } from './badge.styles';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  mono?: boolean;
}

export const Badge = ({ tone = 'neutral', mono = false, className, ...rest }: BadgeProps) => (
  <span
    className={cx(
      'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold',
      mono && 'font-mono',
      badgeToneClasses[tone],
      className,
    )}
    {...rest}
  />
);
