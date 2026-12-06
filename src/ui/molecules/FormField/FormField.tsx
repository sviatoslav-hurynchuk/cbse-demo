import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Text } from '../../atoms/Typography/Text';
import { getFieldMessageId } from './formField.utils';

export interface FormFieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}

export const FormField = ({ label, htmlFor, error, hint, children, className }: FormFieldProps) => {
  const messageId = getFieldMessageId(htmlFor);

  return (
    <div className={cx('flex flex-col gap-1', className)}>
      <label htmlFor={htmlFor} className="text-xs font-medium text-fg-muted">
        {label}
      </label>
      {children}
      {error ? (
        <Text id={messageId} size="xs" tone="danger" weight="medium">
          {error}
        </Text>
      ) : (
        hint && (
          <Text id={messageId} size="xs" tone="subtle">
            {hint}
          </Text>
        )
      )}
    </div>
  );
};
