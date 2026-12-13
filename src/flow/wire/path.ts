import type { XYPosition } from '@xyflow/react';
import type { WirePoint } from './types';

/** SVG path of a polyline through `points`. */
export function polylinePath(points: readonly XYPosition[]): string {
	const [first, ...rest] = points;
	if (!first) return '';
	return [`M ${first.x} ${first.y}`, ...rest.map(({ x, y }) => `L ${x} ${y}`)].join(' ');
}

/** Real bends plus one inactive handle at the midpoint of every segment, ready to become a bend. */
export interface EditablePoint extends WirePoint {
	/** Index in `WireData.points` where the point is (active) or would be inserted (inactive). */
	insertAt: number;
}

/**
 * Builds the handles shown on a selected wire: the bends themselves and, between every two
 * consecutive points of the path (including both ends), a midpoint that can be dragged to
 * create a new bend.
 */
export function editablePoints(source: XYPosition, bends: readonly WirePoint[], target: XYPosition): EditablePoint[] {
	const path = [source, ...bends, target];
	const result: EditablePoint[] = [];
	for (let i = 0; i < path.length - 1; i++) {
		const from = path[i]!;
		const to = path[i + 1]!;
		if (i > 0) result.push({ ...bends[i - 1]!, active: true, insertAt: i - 1 });
		result.push({ id: `mid-${i}`, x: (from.x + to.x) / 2, y: (from.y + to.y) / 2, active: false, insertAt: i });
	}
	return result;
}

/** Euclidean distance between two points. */
export function distance(a: XYPosition, b: XYPosition): number {
	return Math.hypot(a.x - b.x, a.y - b.y);
}
