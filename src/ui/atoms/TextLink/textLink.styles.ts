import { cx } from '../../lib/cx';

export const TEXT_LINK_VARIANTS = ['primary', 'subtle'] as const;

export type TextLinkVariant = (typeof TEXT_LINK_VARIANTS)[number];

const variantClasses: Record<TextLinkVariant, string> = {
  primary: 'text-primary-fg font-medium hover:underline',
  subtle: 'text-fg font-semibold hover:text-primary-fg',
};

/**
 * A class helper rather than a component: the app renders router <Link>s, and wrapping them
 * would make the design system depend on react-router.
 */
export const textLinkClassName = (variant: TextLinkVariant = 'primary', className?: string): string =>
  cx(
    'inline-flex items-center gap-1 text-sm transition-colors rounded-control',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
    variantClasses[variant],
    className,
  );
