import type { XYPosition } from '@xyflow/react';
import { create } from 'zustand';

/**
 * Bends added while a wire is being drawn. They live outside the project because they are
 * only transferred to the new wire when the connection is completed.
 */
interface ConnectionDraftState {
	points: XYPosition[];
	setPoints: (points: XYPosition[]) => void;
	/** Returns the bends collected so far and clears them. */
	take: () => XYPosition[];
}

export const useConnectionDraft = create<ConnectionDraftState>()((set, get) => ({
	points: [],
	setPoints: (points) => set({ points }),
	take: () => {
		const { points } = get();
		set({ points: [] });
		return points;
	},
}));
