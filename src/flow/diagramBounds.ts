import { getNodesBounds, type Node, type Rect } from '@xyflow/react';
import type { WireEdge } from './wire/types';

/** Area covered by the nodes and by the bends of the wires (which can run outside the nodes). */
export function diagramBounds(nodes: Node[], wires: readonly WireEdge[]): Rect | null {
	if (nodes.length === 0) return null;
	const bounds = getNodesBounds(nodes);
	let [left, top, right, bottom] = [bounds.x, bounds.y, bounds.x + bounds.width, bounds.y + bounds.height];
	for (const wire of wires) {
		for (const point of wire.data?.points ?? []) {
			left = Math.min(left, point.x);
			top = Math.min(top, point.y);
			right = Math.max(right, point.x);
			bottom = Math.max(bottom, point.y);
		}
	}
	return { x: left, y: top, width: right - left, height: bottom - top };
}
