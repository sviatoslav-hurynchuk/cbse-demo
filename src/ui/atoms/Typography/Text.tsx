import type { HTMLAttributes } from 'react';
import { cx } from '../../lib/cx';
import { textSizeClasses, textToneClasses, textWeightClasses } from './typography.styles';
import type { TextSize, TextTone, TextWeight } from './typography.styles';

export interface TextProps extends HTMLAttributes<HTMLElement> {
  as?: 'p' | 'span';
  size?: TextSize;
  tone?: TextTone;
  weight?: TextWeight;
  mono?: boolean;
}

export const Text = ({
  as: Tag = 'p',
  size = 'sm',
  tone = 'default',
  weight = 'normal',
  mono = false,
  className,
  ...rest
}: TextProps) => (
  <Tag
    className={cx(
      textSizeClasses[size],
      textToneClasses[tone],
      textWeightClasses[weight],
      mono && 'font-mono',
      className,
    )}
    {...rest}
  />
);
