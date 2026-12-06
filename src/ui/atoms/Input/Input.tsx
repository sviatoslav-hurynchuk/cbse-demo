import type { InputHTMLAttributes } from 'react';
import { fieldClassName } from '../../lib/field.styles';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export const Input = ({ invalid = false, className, ...rest }: InputProps) => (
  <input aria-invalid={invalid || undefined} className={fieldClassName(invalid, className)} {...rest} />
);
