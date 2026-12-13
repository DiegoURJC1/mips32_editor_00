import { create } from 'zustand';

export type View = 'datapath' | 'states' | 'table';

/** Views in the order of their tabs. */
export const VIEW_ORDER: readonly View[] = ['datapath', 'states', 'table'];
export type DialogId = 'about' | 'help' | 'resetProject';
export type ToastTone = 'info' | 'success' | 'error';

export interface Toast {
	id: number;
	message: string;
	tone: ToastTone;
}

interface UiState {
	view: View;
	dialog: DialogId | null;
	toasts: Toast[];
	/** Row of the truth table to bring into view when the table opens. */
	focusedRow: number | null;
	/** State whose control outputs are highlighted on the datapath, if any. */
	highlightedState: number | null;
	setView: (view: View) => void;
	setHighlightedState: (state: number | null) => void;
	/** Opens the datapath with the outputs of a state highlighted. */
	showStateInDatapath: (state: number) => void;
	openDialog: (dialog: DialogId) => void;
	closeDialog: () => void;
	notify: (message: string, tone?: ToastTone) => void;
	dismissToast: (id: number) => void;
	showTableRow: (row: number) => void;
	clearFocusedRow: () => void;
	/** Whether the side panel (left) and the inspector (right) are shown. */
	sidebarOpen: boolean;
	inspectorOpen: boolean;
	toggleSidebar: () => void;
	toggleInspector: () => void;
	/** Closes the side panel when it floats over the canvas, so that what it just did is visible. */
	closeFloatingSidebar: () => void;
}

/**
 * Below this width the side panels float over the canvas instead of sitting beside it, start
 * closed and close each other (see the media queries of app.css).
 */
export const NARROW_LAYOUT_QUERY = '(max-width: 820px)';

const isNarrowLayout = () => typeof window !== 'undefined' && window.matchMedia?.(NARROW_LAYOUT_QUERY).matches === true;

const TOAST_DURATION_MS = 4000;
let nextToastId = 1;

export const useUiStore = create<UiState>()((set, get) => ({
	view: 'datapath',
	dialog: null,
	toasts: [],
	focusedRow: null,
	highlightedState: null,
	setView: (view) => set({ view }),
	setHighlightedState: (highlightedState) => set({ highlightedState }),
	showStateInDatapath: (highlightedState) => set({ view: 'datapath', highlightedState }),
	openDialog: (dialog) => set({ dialog }),
	closeDialog: () => set({ dialog: null }),
	notify: (message, tone = 'info') => {
		const id = nextToastId++;
		set({ toasts: [...get().toasts, { id, message, tone }] });
		setTimeout(() => get().dismissToast(id), TOAST_DURATION_MS);
	},
	dismissToast: (id) => set({ toasts: get().toasts.filter((toast) => toast.id !== id) }),
	showTableRow: (row) => set({ view: 'table', focusedRow: row }),
	clearFocusedRow: () => set({ focusedRow: null }),
	sidebarOpen: !isNarrowLayout(),
	inspectorOpen: !isNarrowLayout(),
	// Floating panels would cover each other, so opening one closes the other.
	toggleSidebar: () => {
		const sidebarOpen = !get().sidebarOpen;
		set(sidebarOpen && isNarrowLayout() ? { sidebarOpen, inspectorOpen: false } : { sidebarOpen });
	},
	toggleInspector: () => {
		const inspectorOpen = !get().inspectorOpen;
		set(inspectorOpen && isNarrowLayout() ? { inspectorOpen, sidebarOpen: false } : { inspectorOpen });
	},
	closeFloatingSidebar: () => {
		if (isNarrowLayout()) set({ sidebarOpen: false });
	},
}));
