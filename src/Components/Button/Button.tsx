import { ButtonHTMLAttributes } from 'react';
import './Button.css';

type ButtonVariant = 'primary' | 'secondary';
type ButtonState = 'default' | 'hover' | 'selected';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: ButtonVariant;
  state?: ButtonState;
}

export function Button({
  label,
  variant = 'primary',
  state = 'default',
  className,
  ...rest
}: ButtonProps) {
  const classes = [
    'ds-button',
    `ds-button--${variant}`,
    `ds-button--${state}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      className={classes}
      data-variant={variant}
      data-state={state}
      {...rest}
    >
      {label}
    </button>
  );
}

export default Button;
