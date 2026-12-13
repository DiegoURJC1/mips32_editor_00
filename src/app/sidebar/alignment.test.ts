import { describe, expect, it } from 'vitest';
import { alignBoxes, distributeBoxes, type Box } from './alignment';

const boxes: Box[] = [
	{ id: 'a', x: 0, y: 0, width: 40, height: 40 },
	{ id: 'b', x: 100, y: 50, width: 80, height: 20 },
	{ id: 'c', x: 300, y: 10, width: 20, height: 60 },
];

describe('alignBoxes', () => {
	it('lines up left and right edges', () => {
		expect([...alignBoxes(boxes, 'left', 10).values()].map((p) => p.x)).toEqual([0, 0, 0]);
		expect([...alignBoxes(boxes, 'right', 10).values()].map((p) => p.x)).toEqual([280, 240, 300]);
	});

	it('centers on the grid and keeps the other axis', () => {
		const middle = alignBoxes(boxes, 'middle', 10);
		expect([...middle.values()].map((p) => p.y)).toEqual([20, 30, 10]);
		expect([...middle.values()].map((p) => p.x)).toEqual([0, 100, 300]);
	});
});

describe('distributeBoxes', () => {
	it('spaces the centers evenly between the outer boxes', () => {
		const result = distributeBoxes(boxes, 'horizontal', 10);
		// Centers 20 and 310 stay; the middle one moves to 165, snapped to the grid.
		expect(result.get('a')).toEqual({ x: 0, y: 0 });
		expect(result.get('b')).toEqual({ x: 130, y: 50 });
		expect(result.get('c')).toEqual({ x: 300, y: 10 });
	});
});
