import { useId } from 'react';
import type { ReactNode } from 'react';
import { Card } from '../../atoms/Card/Card';
import { Heading } from '../../atoms/Typography/Heading';
import { Text } from '../../atoms/Typography/Text';

export interface PanelProps {
  title: ReactNode;
  titleLevel?: 2 | 3;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}

export const Panel = ({ title, titleLevel = 3, description, actions, children, className }: PanelProps) => {
  // useId instead of a hard-coded id: several panels on one page must not collide.
  const titleId = useId();

  return (
    <Card as="section" aria-labelledby={titleId} className={className}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-border pb-3 mb-4">
        <div>
          <Heading level={titleLevel} size="sm" id={titleId}>
            {title}
          </Heading>
          {description && (
            <Text size="xs" tone="muted" className="mt-0.5">
              {description}
            </Text>
          )}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
      </div>
      {children}
    </Card>
  );
};
