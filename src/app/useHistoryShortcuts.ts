import { useEffect } from 'react';
import { useProjectStore } from '@/store/project/projectStore';

/** Elements that opt in to the global shortcuts even though they take text (truth table cells). */
export const GLOBAL_HISTORY_ATTRIBUTE = 'data-global-history';

/** Text fields keep their own undo, except those marked with `GLOBAL_HISTORY_ATTRIBUTE`. */
function handlesOwnUndo(target: EventTarget | null): boolean {
	if (!(target instanceof HTMLElement) || target.hasAttribute(GLOBAL_HISTORY_ATTRIBUTE)) return false;
	return target.isContentEditable || target.matches('input, textarea, select');
}

/** Ctrl/Cmd+Z undoes; Ctrl/Cmd+Y and Ctrl/Cmd+Shift+Z redo. */
export function useHistoryShortcuts() {
	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if (!(event.ctrlKey || event.metaKey) || event.altKey || handlesOwnUndo(event.target)) return;
			const key = event.key.toLowerCase();
			const { undo, redo } = useProjectStore.getState();
			if (key === 'z' && !event.shiftKey) undo();
			else if (key === 'y' || (key === 'z' && event.shiftKey)) redo();
			else return;
			event.preventDefault();
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, []);
}
