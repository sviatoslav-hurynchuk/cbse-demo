import { cx } from './cx';

const fieldBase =
  'w-full px-3 py-2 text-sm rounded-control border bg-surface-muted text-fg placeholder:text-fg-subtle ' +
  'transition-colors focus:outline-none focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed';

/** Shared by Input and Select so every form control looks and reacts identically. */
export const fieldClassName = (invalid: boolean, className?: string): string =>
  cx(
    fieldBase,
    invalid ? 'border-danger focus:ring-danger' : 'border-border focus:ring-ring',
    className,
  );
