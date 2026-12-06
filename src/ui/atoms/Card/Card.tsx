import type { HTMLAttributes } from 'react';
import { cx } from '../../lib/cx';
import { cardPaddingClasses, cardVariantClasses } from './card.styles';
import type { CardPadding, CardVariant } from './card.styles';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: 'div' | 'section' | 'article';
  variant?: CardVariant;
  padding?: CardPadding;
}

export const Card = ({
  as: Tag = 'div',
  variant = 'surface',
  padding = 'md',
  className,
  ...rest
}: CardProps) => (
  <Tag
    className={cx(
      'rounded-card transition-colors',
      cardVariantClasses[variant],
      cardPaddingClasses[padding],
      className,
    )}
    {...rest}
  />
);
