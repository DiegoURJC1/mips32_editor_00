import { useEffect, useRef } from 'react';
import { useNodesInitialized, type FitBoundsOptions } from '@xyflow/react';
import { useFitDiagram } from './useFitDiagram';

/**
 * Fits the diagram once every node has been measured.
 *
 * The `fitView` prop of React Flow fits as soon as the first nodes report their size, so
 * with many nodes it can zoom onto a couple of them. Waiting for all nodes avoids that.
 */
export function InitialFitView({ options }: { options: FitBoundsOptions }) {
	const initialized = useNodesInitialized();
	const fit = useFitDiagram(options);
	const done = useRef(false);

	useEffect(() => {
		if (!initialized || done.current) return;
		done.current = true;
		fit();
	}, [fit, initialized]);

	return null;
}
