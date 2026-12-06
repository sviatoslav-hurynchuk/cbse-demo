/**
 * The control lives in `children`, so FormField cannot attach `aria-describedby` to it without
 * cloneElement magic. Both sides derive the message id from `htmlFor` through this helper instead.
 */
export const getFieldMessageId = (htmlFor: string): string => `${htmlFor}-message`;
