import type { ButtonHTMLAttributes } from 'react';
import { cx } from '../../lib/cx';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Required: an icon-only button has no text for screen readers to announce. */
  'aria-label': string;
  /** Turns the button into a toggle (aria-pressed) and highlights it with the accent colour. */
  pressed?: boolean;
}

export const IconButton = ({ pressed, type = 'button', className, ...rest }: IconButtonProps) => (
  <button
    type={type}
    aria-pressed={pressed}
    className={cx(
      'inline-flex size-8 items-center justify-center rounded-control text-base leading-none transition cursor-pointer',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
      'disabled:opacity-50 disabled:cursor-not-allowed enabled:hover:scale-110',
      pressed ? 'text-accent font-bold' : 'text-fg-subtle enabled:hover:text-accent',
      className,
    )}
    {...rest}
  />
);
