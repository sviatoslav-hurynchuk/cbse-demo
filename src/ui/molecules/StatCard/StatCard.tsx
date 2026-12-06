import { Card } from '../../atoms/Card/Card';
import type { CardVariant } from '../../atoms/Card/card.styles';
import { Stat } from '../Stat/Stat';
import type { StatProps } from '../Stat/Stat';

export interface StatCardProps extends StatProps {
  variant?: CardVariant;
}

export const StatCard = ({ variant = 'surface', size = 'md', className, ...statProps }: StatCardProps) => (
  <Card variant={variant} padding={size === 'sm' ? 'sm' : 'md'} className={className}>
    <Stat size={size} {...statProps} />
  </Card>
);
