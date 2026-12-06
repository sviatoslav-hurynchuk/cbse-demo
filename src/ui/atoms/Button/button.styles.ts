import { cx } from '../../lib/cx';

export const BUTTON_VARIANTS = ['primary', 'secondary', 'outline', 'ghost'] as const;
export const BUTTON_SIZES = ['sm', 'md'] as const;

export type ButtonVariant = (typeof BUTTON_VARIANTS)[number];
export type ButtonSize = (typeof BUTTON_SIZES)[number];

const base =
  'inline-flex items-center justify-center gap-1.5 font-medium rounded-control transition-colors cursor-pointer ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ' +
  'disabled:opacity-50 disabled:cursor-not-allowed';

// `enabled:hover:` keeps a disabled button from reacting to the pointer.
const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-on-primary enabled:hover:bg-primary-hover',
  secondary: 'bg-surface-muted text-fg enabled:hover:bg-border-strong',
  outline: 'border border-border-strong bg-surface text-fg enabled:hover:bg-surface-hover',
  ghost: 'text-fg-muted enabled:hover:bg-surface-muted enabled:hover:text-fg',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-2.5 py-1 text-xs',
  md: 'px-3 py-1.5 text-sm',
};

interface ButtonClassOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

/**
 * Exposed separately from <Button> so router links can look like buttons without nesting
 * <button> inside <a> (invalid HTML) and without the design system depending on react-router.
 */
export const buttonClassName = ({
  variant = 'primary',
  size = 'md',
  className,
}: ButtonClassOptions = {}): string => cx(base, variantClasses[variant], sizeClasses[size], className);
