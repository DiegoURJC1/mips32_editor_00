import { describe, expect, it } from 'vitest';
import { port } from '@/domain/ports';
import { createPortContext, resolvePorts, nodeSize, muxSize } from './ports';
import { nextRotation, rotatePorts, rotateSize } from './rotation';
import type { MuxNode } from './types';

const size = { width: 60, height: 120 };
const ports = [
	port({ id: 'in', direction: 'target', side: 'left', bits: 1, offset: { top: 40 } }),
	port({ id: 'select', direction: 'target', side: 'top', bits: 1 }),
	port({ id: 'out', direction: 'source', side: 'right', bits: 1 }),
];
const where = (rotated: ReturnType<typeof rotatePorts>) =>
	rotated.map(({ id, side, offset }) => ({ id, side, offset }));

describe('rotation', () => {
	it('cycles through the four quarter turns', () => {
		expect([nextRotation(), nextRotation(90), nextRotation(180), nextRotation(270)]).toEqual([90, 180, 270, 0]);
	});

	it('swaps width and height when the component lies on its side', () => {
		expect(rotateSize(size, 90)).toEqual({ width: 120, height: 60 });
		expect(rotateSize(size, 180)).toEqual(size);
	});

	it('moves every port to the side and point it turns to', () => {
		expect(where(rotatePorts(ports, size, 90))).toEqual([
			{ id: 'in', side: 'top', offset: { left: 80 } },
			{ id: 'select', side: 'right', offset: { top: 30 } },
			{ id: 'out', side: 'bottom', offset: { left: 60 } },
		]);
		expect(where(rotatePorts(ports, size, 180))).toEqual([
			{ id: 'in', side: 'right', offset: { top: 80 } },
			{ id: 'select', side: 'bottom', offset: { left: 30 } },
			{ id: 'out', side: 'left', offset: { top: 60 } },
		]);
		expect(where(rotatePorts(ports, size, 270))).toEqual([
			{ id: 'in', side: 'bottom', offset: { left: 40 } },
			{ id: 'select', side: 'left', offset: { top: 30 } },
			{ id: 'out', side: 'top', offset: { left: 60 } },
		]);
		expect(rotatePorts(ports, size, 0)).toEqual(ports);
	});

	it('keeps the ports of a turned multiplexer on the 10 px grid', () => {
		const context = createPortContext([], []);
		for (const rotation of [90, 180, 270] as const) {
			for (const inputCount of [2, 3, 5]) {
				const mux: MuxNode = { id: 'm', type: 'mux', position: { x: 0, y: 0 }, data: { inputCount, rotation } };
				expect(nodeSize(mux, [])).toEqual(rotateSize(muxSize(inputCount), rotation));
				for (const { offset } of resolvePorts(mux, context)) {
					for (const value of Object.values(offset ?? {})) expect(value % 10).toBe(0);
				}
			}
		}
	});
});
