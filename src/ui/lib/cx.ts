/**
 * Joins class names and drops falsy entries.
 * No tailwind-merge on purpose: variants come from props and `className` is reserved for outer
 * layout (margins, width, grid placement), so a component never has conflicting classes to resolve.
 */
export const cx = (...classes: Array<string | false | null | undefined>): string =>
  classes.filter(Boolean).join(' ');
