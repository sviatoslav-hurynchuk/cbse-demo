import { cx } from '../../lib/cx';

export interface SegmentedControlOption<T extends string> {
  value: T;
  label: string;
}

export interface SegmentedControlProps<T extends string> {
  options: readonly SegmentedControlOption<T>[];
  value: T;
  onChange: (value: T) => void;
  'aria-label': string;
  className?: string;
}

/**
 * Generic over the value union, so `onChange` hands back the exact literal type
 * (e.g. 'grouped' | 'stacked') instead of an arbitrary string. Fully controlled: the parent owns state.
 */
export const SegmentedControl = <T extends string>({
  options,
  value,
  onChange,
  'aria-label': ariaLabel,
  className,
}: SegmentedControlProps<T>) => (
  <div
    role="group"
    aria-label={ariaLabel}
    className={cx('inline-flex items-center gap-1 p-1 rounded-control bg-surface-muted', className)}
  >
    {options.map((option) => {
      const isActive = option.value === value;

      return (
        <button
          key={option.value}
          type="button"
          aria-pressed={isActive}
          onClick={() => onChange(option.value)}
          className={cx(
            'px-3 py-1.5 text-xs rounded-control transition-colors cursor-pointer',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            isActive
              ? 'bg-surface text-primary-fg font-semibold shadow-card'
              : 'font-medium text-fg-muted hover:text-fg',
          )}
        >
          {option.label}
        </button>
      );
    })}
  </div>
);
