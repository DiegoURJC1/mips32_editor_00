import { useState, type ReactNode } from 'react';
import { CloseIcon } from '@/components/icons/uiIcons';
import { useTranslation } from 'react-i18next';
import { PanelTab } from '@/components/panel-tab/PanelTab';
import { IconButton } from '@/components/ui/Button';
import { parseBitWidth } from '@/domain/bits';
import { useUiStore } from '@/store/uiStore';
import './inspector.css';

interface InspectorPanelProps {
	title: string;
	subtitle?: string;
	onClose: () => void;
	children?: ReactNode;
	footer?: ReactNode;
}

/** Id of the inspector, named by the button that shows and hides it. */
export const INSPECTOR_ID = 'inspector';

/**
 * Docked panel showing the properties of the current selection, with the tab that shows and hides it:
 * both exist only while something is selected.
 */
export function InspectorPanel({ title, subtitle, onClose, children, footer }: InspectorPanelProps) {
	const { t } = useTranslation();
	const open = useUiStore((state) => state.inspectorOpen);
	const toggle = useUiStore((state) => state.toggleInspector);
	return (
		<>
			<PanelTab
				side="end"
				open={open}
				onToggle={toggle}
				controls={INSPECTOR_ID}
				label={t(open ? 'canvas.hideInspector' : 'canvas.showInspector')}
			/>
			<aside
				id={INSPECTOR_ID}
				className={open ? 'inspector' : 'inspector inspector--closed'}
				aria-label={t('inspector.label')}
				inert={!open}
			>
				<header className="inspector__header">
					<div className="inspector__titles">
						<h2 className="inspector__title">{title}</h2>
						{subtitle && <p className="inspector__subtitle">{subtitle}</p>}
					</div>
					<IconButton label={t('inspector.close')} size="sm" onClick={onClose}>
						<CloseIcon aria-hidden="true" />
					</IconButton>
				</header>
				<div className="inspector__body">{children}</div>
				{footer && <footer className="inspector__footer">{footer}</footer>}
			</aside>
		</>
	);
}

export function InspectorSection({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
	return (
		<section className="inspector__section">
			<h3 className="inspector__heading">{title}</h3>
			{hint && <p className="inspector__hint">{hint}</p>}
			{children}
		</section>
	);
}

interface BitsInputProps {
	value: number | undefined;
	onCommit: (bits: number) => void;
	max?: number;
	label: string;
	id?: string;
}

/**
 * Numeric input for bus widths. Invalid intermediate text (e.g. an empty field) is kept
 * locally and only valid widths are committed.
 */
export function BitsInput({ value, onCommit, max = 32, label, id }: BitsInputProps) {
	const [draft, setDraft] = useState<string | null>(null);
	const shown = draft ?? (value === undefined ? '' : String(value));
	const invalid = draft !== null && parseBitWidth(draft, max) === null;
	return (
		<input
			id={id}
			className="text-input bits-input mono"
			inputMode="numeric"
			aria-label={label}
			aria-invalid={invalid}
			value={shown}
			onChange={(event) => {
				setDraft(event.target.value);
				const bits = parseBitWidth(event.target.value, max);
				if (bits !== null) onCommit(bits);
			}}
			onBlur={() => setDraft(null)}
		/>
	);
}
