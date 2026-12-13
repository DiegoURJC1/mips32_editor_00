import type { ComponentProps, ReactNode } from 'react';
import './ui.css';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md';

interface ButtonProps extends ComponentProps<'button'> {
	variant?: ButtonVariant;
	size?: ButtonSize;
	icon?: ReactNode;
}

export function Button({
	variant = 'secondary',
	size = 'md',
	icon,
	className,
	children,
	type = 'button',
	...props
}: ButtonProps) {
	return (
		<button
			type={type}
			className={['button', `button--${variant}`, `button--${size}`, className].filter(Boolean).join(' ')}
			{...props}
		>
			{icon}
			{children}
		</button>
	);
}

interface IconButtonProps extends Omit<ComponentProps<'button'>, 'aria-label'> {
	/** Accessible name, also shown as a tooltip. */
	label: string;
	variant?: ButtonVariant;
	size?: ButtonSize;
	pressed?: boolean;
	children: ReactNode;
}

/** Button that only shows an icon; `label` names it for assistive technology. */
export function IconButton({
	label,
	variant = 'ghost',
	size = 'md',
	pressed,
	className,
	children,
	type = 'button',
	...props
}: IconButtonProps) {
	return (
		<button
			type={type}
			aria-label={label}
			title={label}
			aria-pressed={pressed}
			className={['icon-button', `button--${variant}`, `icon-button--${size}`, className]
				.filter(Boolean)
				.join(' ')}
			{...props}
		>
			{children}
		</button>
	);
}
