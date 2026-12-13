import { useCallback } from 'react';
import type { XYPosition } from '@xyflow/react';
import { useProjectStore } from '@/store/project/projectStore';

export const STATE_PALETTE_ITEM = 'state';

/** Adds a palette item to the state diagram (ignores items of other diagrams). */
export function useAddStateItem() {
	const addState = useProjectStore((state) => state.addState);
	return useCallback(
		(item: string, position: XYPosition) => {
			if (item === STATE_PALETTE_ITEM) addState(position);
		},
		[addState],
	);
}
