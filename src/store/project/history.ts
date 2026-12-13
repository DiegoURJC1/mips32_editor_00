import type { ProjectData } from './types';

/** Kind of change an undo step reverts; it names the step in the interface. */
export type HistoryAction =
	'add' | 'delete' | 'move' | 'connect' | 'bend' | 'edit' | 'table' | 'signals' | 'load' | 'reset';

export interface HistoryEntry {
	project: ProjectData;
	action: HistoryAction;
}

export interface HistoryStacks {
	/** Snapshots before each change, oldest first. */
	past: HistoryEntry[];
	/** Snapshots undone, most recently undone last. */
	future: HistoryEntry[];
}

export interface RecordOptions {
	action: HistoryAction;
	/**
	 * Consecutive changes with the same key, each within `window` ms of the previous one, form a
	 * single step (typing in a field, nudging a component with the arrow keys).
	 */
	key?: string;
	window?: number;
}

export const HISTORY_LIMIT = 100;
const DEFAULT_WINDOW = 1000;

export const EMPTY_HISTORY: HistoryStacks = { past: [], future: [] };

/**
 * Undo history of a project. A change records the project as it was before; a gesture (dragging
 * a component or a wire bend) records only its first change, so it is undone in one step.
 */
export function createHistory(now: () => number = Date.now) {
	let lastKey: string | null = null;
	let lastTime = 0;
	let gesture: { recorded: boolean } | null = null;

	/** The next change starts a new step even if it has the same key. */
	const breakMerge = () => {
		lastKey = null;
	};

	return {
		/** Stacks after a change made to `before`. */
		record(stacks: HistoryStacks, before: ProjectData, { action, key, window = DEFAULT_WINDOW }: RecordOptions) {
			const time = now();
			const merge = gesture
				? gesture.recorded
				: key !== undefined && key === lastKey && time - lastTime <= window;
			if (gesture) gesture.recorded = true;
			lastKey = key ?? null;
			lastTime = time;
			if (merge) return stacks.future.length ? { ...stacks, future: [] } : stacks;
			return { past: [...stacks.past, { project: before, action }].slice(-HISTORY_LIMIT), future: [] };
		},

		/** Moves the last change to the redo stack, given the current project. */
		undo(stacks: HistoryStacks, current: ProjectData) {
			const entry = stacks.past.at(-1);
			if (!entry) return null;
			breakMerge();
			return {
				project: entry.project,
				stacks: {
					past: stacks.past.slice(0, -1),
					future: [...stacks.future, { project: current, action: entry.action }],
				},
			};
		},

		redo(stacks: HistoryStacks, current: ProjectData) {
			const entry = stacks.future.at(-1);
			if (!entry) return null;
			breakMerge();
			return {
				project: entry.project,
				stacks: {
					past: [...stacks.past, { project: current, action: entry.action }],
					future: stacks.future.slice(0, -1),
				},
			};
		},

		beginGesture() {
			gesture = { recorded: false };
		},

		endGesture() {
			gesture = null;
			breakMerge();
		},

		breakMerge,
	};
}

export type History = ReturnType<typeof createHistory>;

/** Undo step for a batch of React Flow node or edge changes; null for selection and sizes only. */
export function classifyFlowChanges(
	changes: ReadonlyArray<{ type: string }>,
	kind: 'nodes' | 'edges',
): HistoryAction | null {
	const has = (type: string) => changes.some((change) => change.type === type);
	if (has('remove')) return 'delete';
	if (has('add')) return 'add';
	if (has('position')) return 'move';
	if (has('replace')) return kind === 'edges' ? 'bend' : 'edit';
	return null;
}
