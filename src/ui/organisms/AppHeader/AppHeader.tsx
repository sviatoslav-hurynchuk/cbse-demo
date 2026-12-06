import type { ReactNode } from 'react';
import { Heading } from '../../atoms/Typography/Heading';

export interface AppHeaderProps {
  title: string;
  badge?: ReactNode;
  actions?: ReactNode;
}

export const AppHeader = ({ title, badge, actions }: AppHeaderProps) => (
  <header className="sticky top-0 z-50 border-b border-border bg-surface/80 backdrop-blur-md transition-colors">
    <div className="max-w-7xl mx-auto h-16 px-6 md:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <Heading level={1} size="md">
          {title}
        </Heading>
        {badge}
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </div>
  </header>
);
