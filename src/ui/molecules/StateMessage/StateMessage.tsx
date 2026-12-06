import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Spinner } from '../../atoms/Spinner/Spinner';
import { Text } from '../../atoms/Typography/Text';
import type { StateMessageVariant } from './stateMessage.styles';

export interface StateMessageProps {
  variant: StateMessageVariant;
  title?: string;
  description?: ReactNode;
  /** Slot instead of an `onRetry` callback: pages differ in which actions they offer. */
  action?: ReactNode;
  className?: string;
}

export const StateMessage = ({ variant, title, description, action, className }: StateMessageProps) => (
  <div
    role={variant === 'error' ? 'alert' : undefined}
    className={cx('flex flex-col items-center justify-center gap-3 py-12 px-4 text-center', className)}
  >
    {variant === 'loading' && <Spinner size="md" label={title} />}
    {variant === 'error' && (
      <span
        aria-hidden="true"
        className="size-12 rounded-full bg-danger-soft text-danger flex items-center justify-center text-xl font-bold"
      >
        !
      </span>
    )}

    {title && (
      <Text size="base" weight="semibold" tone={variant === 'error' ? 'danger' : 'default'}>
        {title}
      </Text>
    )}
    {description && (
      <Text size="sm" tone="muted" className="max-w-md">
        {description}
      </Text>
    )}
    {action && <div className="flex flex-wrap justify-center gap-3 pt-1">{action}</div>}
  </div>
);
