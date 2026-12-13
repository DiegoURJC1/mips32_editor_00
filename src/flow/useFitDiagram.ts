import { useCallback } from 'react';
import { useReactFlow, type FitBoundsOptions, type Node } from '@xyflow/react';
import { diagramBounds } from './diagramBounds';
import type { WireEdge } from './wire/types';

/** Returns a function that fits the whole diagram, wire bends included, in the viewport. */
export function useFitDiagram(options: FitBoundsOptions) {
	const { getNodes, getEdges, fitBounds } = useReactFlow<Node, WireEdge>();

	return useCallback(() => {
		const bounds = diagramBounds(getNodes(), getEdges());
		if (bounds) void fitBounds(bounds, options);
	}, [fitBounds, getEdges, getNodes, options]);
}
