import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import './ui.css';

interface FieldProps {
	label: string;
	hint?: string;
	error?: string | null;
	/** Renders the control; receives the ids that link it to its label and messages. */
	children: (ids: { id: string; describedBy?: string; invalid: boolean }) => ReactNode;
	inline?: boolean;
}

/** Label, control and optional hint or error message. */
export function Field({ label, hint, error, children, inline = false }: FieldProps) {
	const id = useId();
	const messageId = `${id}-message`;
	const message = error ?? hint;
	return (
		<div className={`field ${inline ? 'field--inline' : ''}`}>
			<label className="field__label" htmlFor={id}>
				{label}
			</label>
			{children({ id, describedBy: message ? messageId : undefined, invalid: !!error })}
			{message && (
				<p id={messageId} className={`field__message ${error ? 'field__message--error' : ''}`}>
					{message}
				</p>
			)}
		</div>
	);
}

export function TextInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
	return <input className={['text-input', className].filter(Boolean).join(' ')} {...props} />;
}

interface SwitchProps {
	label: string;
	checked: boolean;
	onChange: (checked: boolean) => void;
	hint?: string;
}

/** Checkbox styled as a switch. */
export function Switch({ label, checked, onChange, hint }: SwitchProps) {
	const id = useId();
	return (
		<div className="switch">
			<input
				id={id}
				type="checkbox"
				role="switch"
				className="switch__input"
				checked={checked}
				onChange={(event) => onChange(event.target.checked)}
				aria-describedby={hint ? `${id}-hint` : undefined}
			/>
			<label htmlFor={id} className="switch__label">
				{label}
			</label>
			{hint && (
				<p id={`${id}-hint`} className="field__message switch__hint">
					{hint}
				</p>
			)}
		</div>
	);
}
