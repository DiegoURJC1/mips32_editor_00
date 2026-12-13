import { CloseIcon } from '@/components/icons/uiIcons';
import { useTranslation } from 'react-i18next';
import { useUiStore } from '@/store/uiStore';

/** Short-lived notifications, announced to screen readers. */
export function Toaster() {
	const { t } = useTranslation();
	const toasts = useUiStore((state) => state.toasts);
	const dismiss = useUiStore((state) => state.dismissToast);
	return (
		<div className="toaster" role="status" aria-live="polite">
			{toasts.map((toast) => (
				<div key={toast.id} className={`toast toast--${toast.tone}`}>
					<span>{toast.message}</span>
					<button
						type="button"
						className="toast__close"
						aria-label={t('common.close')}
						onClick={() => dismiss(toast.id)}
					>
						<CloseIcon aria-hidden="true" />
					</button>
				</div>
			))}
		</div>
	);
}
