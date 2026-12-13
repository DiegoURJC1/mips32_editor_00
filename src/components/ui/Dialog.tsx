import { useEffect, useId, useRef, type ReactNode } from 'react';
import { CloseIcon } from '@/components/icons/uiIcons';
import { useTranslation } from 'react-i18next';
import { IconButton } from './Button';
import './ui.css';

interface DialogProps {
	open: boolean;
	title: string;
	onClose: () => void;
	children: ReactNode;
	footer?: ReactNode;
	size?: 'sm' | 'md';
}

/** Modal dialog built on the native `<dialog>` element (focus trap and Escape for free). */
export function Dialog({ open, title, onClose, children, footer, size = 'md' }: DialogProps) {
	const { t } = useTranslation();
	const ref = useRef<HTMLDialogElement>(null);
	const titleId = useId();

	useEffect(() => {
		const dialog = ref.current;
		if (!dialog) return;
		if (open && !dialog.open) dialog.showModal?.();
		if (!open && dialog.open) dialog.close?.();
	}, [open]);

	return (
		<dialog
			ref={ref}
			className={`dialog dialog--${size}`}
			aria-labelledby={titleId}
			onClose={onClose}
			onCancel={(event) => {
				event.preventDefault();
				onClose();
			}}
			onClick={(event) => {
				// Clicking the backdrop (the dialog element itself) closes it.
				if (event.target === event.currentTarget) onClose();
			}}
		>
			{open && (
				<div className="dialog__panel">
					<header className="dialog__header">
						<h2 id={titleId} className="dialog__title">
							{title}
						</h2>
						<IconButton label={t('common.close')} onClick={onClose} size="sm">
							<CloseIcon aria-hidden="true" />
						</IconButton>
					</header>
					<div className="dialog__body">{children}</div>
					{footer && <footer className="dialog__footer">{footer}</footer>}
				</div>
			)}
		</dialog>
	);
}
