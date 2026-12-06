import type { ButtonHTMLAttributes } from 'react';
import { buttonClassName } from './button.styles';
import type { ButtonSize, ButtonVariant } from './button.styles';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button = ({
  variant = 'primary',
  size = 'md',
  // The HTML default is "submit": a button placed inside <form> would submit it by accident.
  type = 'button',
  className,
  ...rest
}: ButtonProps) => (
  <button type={type} className={buttonClassName({ variant, size, className })} {...rest} />
);
