import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Text } from '../../atoms/Typography/Text';
import { textToneClasses } from '../../atoms/Typography/typography.styles';
import { statValueSizeClasses } from './stat.styles';
import type { StatCaptionTone, StatSize, StatValueTone } from './stat.styles';

export interface StatProps {
  label: string;
  value: ReactNode;
  valueTone?: StatValueTone;
  caption?: ReactNode;
  captionTone?: StatCaptionTone;
  size?: StatSize;
  className?: string;
}

export const Stat = ({
  label,
  value,
  valueTone = 'default',
  caption,
  captionTone = 'muted',
  size = 'md',
  className,
}: StatProps) => (
  <div className={className}>
    <Text size="xs" tone="muted" weight="semibold" className="uppercase tracking-wider">
      {label}
    </Text>
    <p className={cx('mt-2 font-mono font-bold', statValueSizeClasses[size], textToneClasses[valueTone])}>
      {value}
    </p>
    {caption && (
      <Text size="xs" tone={captionTone} className="mt-1">
        {caption}
      </Text>
    )}
  </div>
);
