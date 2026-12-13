import { PanelLeftIcon, PanelRightIcon } from '@/components/icons/uiIcons';
import './panel-tab.css';

interface PanelTabProps {
	/** Edge of the editor the panel slides in from. */
	side: 'start' | 'end';
	open: boolean;
	onToggle: () => void;
	/** Id of the panel it shows and hides. */
	controls: string;
	label: string;
}

/**
 * Button that shows and hides a side panel. While the panel is hidden it floats over the canvas like
 * the canvas controls; while the panel is shown it sticks out of the panel's edge like a bookmark.
 * It is placed by the editor (see panel-tab.css), so it moves along with the panel.
 */
export function PanelTab({ side, open, onToggle, controls, label }: PanelTabProps) {
	const Icon = side === 'start' ? PanelLeftIcon : PanelRightIcon;
	return (
		<button
			type="button"
			className={`panel-tab panel-tab--${side}${open ? ' panel-tab--open' : ''}`}
			aria-expanded={open}
			aria-controls={controls}
			aria-label={label}
			title={label}
			onClick={onToggle}
		>
			<Icon aria-hidden="true" />
		</button>
	);
}
