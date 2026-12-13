import { useCallback } from 'react';
import type { XYPosition } from '@xyflow/react';
import { useProjectStore } from '@/store/project/projectStore';
import { isDatapathPaletteItem } from './model/factory';

/** Adds a palette item to the datapath (ignores items of other diagrams). */
export function useAddDatapathItem() {
	const addNode = useProjectStore((state) => state.addDatapathNode);
	return useCallback(
		(item: string, position: XYPosition) => {
			if (isDatapathPaletteItem(item)) addNode(item, position);
		},
		[addNode],
	);
}
