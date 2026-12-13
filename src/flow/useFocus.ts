import { useCallback } from 'react';
import { useReactFlow, useStoreApi, type Node, type Rect } from '@xyflow/react';
import type { WireEdge } from './wire/types';

/** Zoom used when focusing on something small, so a single component does not fill the screen. */
const MAX_FOCUS_ZOOM = 1.4;
const FOCUS_PADDING = 0.2;

const prefersReducedMotion = () =>
	typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Smallest rectangle around some rectangles and points. */
function union(rects: readonly Rect[], points: ReadonlyArray<{ x: number; y: number }> = []): Rect | null {
	const xs = [...rects.flatMap((r) => [r.x, r.x + r.width]), ...points.map((p) => p.x)];
	const ys = [...rects.flatMap((r) => [r.y, r.y + r.height]), ...points.map((p) => p.y)];
	if (xs.length === 0) return null;
	const [left, top] = [Math.min(...xs), Math.min(...ys)];
	return { x: left, y: top, width: Math.max(...xs) - left, height: Math.max(...ys) - top };
}

/** Moving the view to parts of a diagram, and selecting them. */
export function useFocus() {
	const store = useStoreApi<Node, WireEdge>();
	const { fitBounds, getNodes, getEdges, getNodesBounds } = useReactFlow<Node, WireEdge>();

	/** Shows a rectangle of the diagram in the middle of the canvas, without zooming in too much. */
	const focusBounds = useCallback(
		(bounds: Rect) => {
			const { width, height } = store.getState();
			// Grow small areas so that fitting them never zooms past MAX_FOCUS_ZOOM.
			const minWidth = width / MAX_FOCUS_ZOOM / (1 + 2 * FOCUS_PADDING);
			const minHeight = height / MAX_FOCUS_ZOOM / (1 + 2 * FOCUS_PADDING);
			const grownWidth = Math.max(bounds.width, minWidth);
			const grownHeight = Math.max(bounds.height, minHeight);
			const rect = {
				x: bounds.x - (grownWidth - bounds.width) / 2,
				y: bounds.y - (grownHeight - bounds.height) / 2,
				width: grownWidth,
				height: grownHeight,
			};
			void fitBounds(rect, { padding: FOCUS_PADDING, duration: prefersReducedMotion() ? 0 : 300 });
		},
		[fitBounds, store],
	);

	/** Area of some nodes and wires (with the bends of the wires and their end nodes). */
	const boundsOf = useCallback(
		(nodeIds: readonly string[], wireIds: readonly string[] = []) => {
			const wires = getEdges().filter((edge) => wireIds.includes(edge.id));
			const ids = new Set([...nodeIds, ...wires.flatMap((wire) => [wire.source, wire.target])]);
			const nodes = getNodes().filter((node) => ids.has(node.id));
			const rects = nodes.length > 0 ? [getNodesBounds(nodes)] : [];
			return union(
				rects,
				wires.flatMap((wire) => wire.data?.points ?? []),
			);
		},
		[getEdges, getNodes, getNodesBounds],
	);

	/** Selects some nodes and wires (and nothing else) and shows them. */
	const selectAndFocus = useCallback(
		(nodeIds: readonly string[], wireIds: readonly string[] = []) => {
			const { nodes, edges, triggerNodeChanges, triggerEdgeChanges } = store.getState();
			const selectedNodes = new Set(nodeIds);
			const selectedWires = new Set(wireIds);
			triggerNodeChanges(
				nodes
					.filter((node) => !!node.selected !== selectedNodes.has(node.id))
					.map((node) => ({ id: node.id, type: 'select', selected: selectedNodes.has(node.id) })),
			);
			triggerEdgeChanges(
				edges
					.filter((edge) => !!edge.selected !== selectedWires.has(edge.id))
					.map((edge) => ({ id: edge.id, type: 'select', selected: selectedWires.has(edge.id) })),
			);
			const bounds = boundsOf(nodeIds, wireIds);
			if (bounds) focusBounds(bounds);
		},
		[boundsOf, focusBounds, store],
	);

	/** Shows the selected nodes and wires. Returns false when nothing is selected. */
	const fitSelection = useCallback(() => {
		const nodeIds = getNodes()
			.filter((node) => node.selected)
			.map((node) => node.id);
		const wireIds = getEdges()
			.filter((edge) => edge.selected)
			.map((edge) => edge.id);
		const bounds = boundsOf(nodeIds, wireIds);
		if (!bounds) return false;
		focusBounds(bounds);
		return true;
	}, [boundsOf, focusBounds, getEdges, getNodes]);

	return { focusBounds, selectAndFocus, fitSelection };
}
