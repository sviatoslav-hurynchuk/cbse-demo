export const STATE_MESSAGE_VARIANTS = ['loading', 'empty', 'error'] as const;

export type StateMessageVariant = (typeof STATE_MESSAGE_VARIANTS)[number];
