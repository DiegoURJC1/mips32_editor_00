import type { XYPosition } from '@xyflow/react';

export type AlignMode = 'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom';
export type DistributeAxis = 'horizontal' | 'vertical';

export interface Box {
	id: string;
	x: number;
	y: number;
	width: number;
	height: number;
}

const snapTo = (grid: number) => (value: number) => (grid > 0 ? Math.round(value / grid) * grid : Math.round(value));

/** New top-left corners that line the boxes up along one of their edges or centers. */
export function alignBoxes(boxes: readonly Box[], mode: AlignMode, grid: number): Map<string, XYPosition> {
	const snap = snapTo(grid);
	const left = Math.min(...boxes.map((b) => b.x));
	const right = Math.max(...boxes.map((b) => b.x + b.width));
	const top = Math.min(...boxes.map((b) => b.y));
	const bottom = Math.max(...boxes.map((b) => b.y + b.height));
	return new Map(
		boxes.map((box) => {
			const x = {
				left,
				center: (left + right) / 2 - box.width / 2,
				right: right - box.width,
			}[mode as 'left' | 'center' | 'right'];
			const y = {
				top,
				middle: (top + bottom) / 2 - box.height / 2,
				bottom: bottom - box.height,
			}[mode as 'top' | 'middle' | 'bottom'];
			return [box.id, { x: x === undefined ? box.x : snap(x), y: y === undefined ? box.y : snap(y) }];
		}),
	);
}

/**
 * New top-left corners that spread the boxes evenly between the first and the last one: their
 * centers end up the same distance apart.
 */
export function distributeBoxes(boxes: readonly Box[], axis: DistributeAxis, grid: number): Map<string, XYPosition> {
	const snap = snapTo(grid);
	const horizontal = axis === 'horizontal';
	const center = (b: Box) => (horizontal ? b.x + b.width / 2 : b.y + b.height / 2);
	const sorted = [...boxes].sort((a, b) => center(a) - center(b));
	const first = center(sorted[0]!);
	const step = (center(sorted.at(-1)!) - first) / Math.max(1, sorted.length - 1);
	return new Map(
		sorted.map((box, index) => {
			const c = first + step * index;
			return [
				box.id,
				horizontal ? { x: snap(c - box.width / 2), y: box.y } : { x: box.x, y: snap(c - box.height / 2) },
			];
		}),
	);
}
