import { cx } from '../../lib/cx';
import { spinnerSizeClasses } from './spinner.styles';
import type { SpinnerSize } from './spinner.styles';

export interface SpinnerProps {
  size?: SpinnerSize;
  /** Announced by screen readers only; the animated ring itself carries no meaning for them. */
  label?: string;
  className?: string;
}

export const Spinner = ({ size = 'md', label = 'Завантаження', className }: SpinnerProps) => (
  <span role="status" className={cx('inline-flex', className)}>
    <span
      aria-hidden="true"
      className={cx(
        'animate-spin rounded-full border-primary border-t-transparent',
        spinnerSizeClasses[size],
      )}
    />
    <span className="sr-only">{label}</span>
  </span>
);
