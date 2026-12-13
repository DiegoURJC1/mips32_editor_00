import { describe, expect, it } from 'vitest';
import { createCustomSignal, createDefaultSignals, type ControlSignal } from './controlSignals';
import { CONTROL_UNIT_WIDTH, controlUnitEllipse, controlUnitSize, layoutControlSignals } from './controlUnitLayout';

describe('controlUnitSize', () => {
	it('keeps a minimum size for the reference signals', () => {
		expect(controlUnitSize(createDefaultSignals())).toEqual({ width: CONTROL_UNIT_WIDTH, height: 220 });
	});

	it('grows when one side has many ports, staying on the grid', () => {
		let signals: ControlSignal[] = createDefaultSignals();
		for (let i = 0; i < 6; i++) signals = [...signals, createCustomSignal(signals, `S${i}`, 1, `s${i}`)];
		// Ten ports on the busiest side.
		expect(controlUnitSize(signals).height).toBe(290);
	});
});

describe('layoutControlSignals', () => {
	const signals = createDefaultSignals();
	const size = controlUnitSize(signals);
	const placed = layoutControlSignals(signals, size);

	it('places every signal once', () => {
		expect(placed).toHaveLength(signals.length);
		expect(new Set(placed.map((p) => p.signal.id)).size).toBe(signals.length);
	});

	it('puts each signal on its side, ordered top to bottom', () => {
		const middle = size.width / 2;
		for (const side of ['left', 'right'] as const) {
			const onSide = placed.filter((p) => p.signal.side === side);
			expect(onSide.every((p) => (side === 'left' ? p.left < middle : p.left > middle))).toBe(true);
			const tops = onSide.map((p) => p.top);
			expect(tops).toEqual([...tops].sort((a, b) => a - b));
		}
	});

	it('keeps the ports on the outline of the ellipse', () => {
		const { cx, cy, rx, ry } = controlUnitEllipse(size);
		for (const { top, left } of placed) {
			expect(((left - cx) / rx) ** 2 + ((top - cy) / ry) ** 2).toBeCloseTo(1, 2);
		}
	});

	it('spaces the ports of a side evenly', () => {
		for (const side of ['left', 'right'] as const) {
			const onSide = placed.filter((p) => p.signal.side === side);
			const gaps = onSide.slice(1).map((p, i) => Math.hypot(p.left - onSide[i]!.left, p.top - onSide[i]!.top));
			for (const gap of gaps) expect(gap).toBeCloseTo(gaps[0]!, 0);
		}
	});
});
