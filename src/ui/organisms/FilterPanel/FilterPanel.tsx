import type { FormEvent, FormEventHandler, ReactNode } from 'react';
import { Button } from '../../atoms/Button/Button';
import { Panel } from '../Panel/Panel';

export interface FilterPanelProps {
  title: ReactNode;
  onReset: () => void;
  resetLabel?: string;
  onSubmit?: FormEventHandler<HTMLFormElement>;
  children: ReactNode;
  className?: string;
}

// Filters apply on every change, so pressing Enter in a field must not reload the page.
const preventSubmit = (event: FormEvent<HTMLFormElement>) => event.preventDefault();

export const FilterPanel = ({
  title,
  onReset,
  resetLabel = 'Скинути фільтри',
  onSubmit = preventSubmit,
  children,
  className,
}: FilterPanelProps) => (
  <Panel
    title={title}
    className={className}
    actions={
      <Button variant="outline" size="sm" onClick={onReset}>
        {resetLabel}
      </Button>
    }
  >
    <form onSubmit={onSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {children}
    </form>
  </Panel>
);
