import type { SelectHTMLAttributes } from 'react';
import { fieldClassName } from '../../lib/field.styles';

export interface SelectOption {
  value: string | number;
  label: string;
}

// `children` is removed from the contract: options always come as data, so every Select renders them the same way.
export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  options: readonly SelectOption[];
  invalid?: boolean;
}

export const Select = ({ options, invalid = false, className, ...rest }: SelectProps) => (
  <select aria-invalid={invalid || undefined} className={fieldClassName(invalid, className)} {...rest}>
    {options.map((option) => (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    ))}
  </select>
);
