import { describe, expect, it } from 'vitest';
import {
	clearBendSelection,
	moveSelectedBends,
	moveWiresWithNodes,
	selectBendsInside,
	toggleBend,
	withoutStaleBendSelection,
} from './bendSelection';
import type { WireEdge } from './types';

const wire = (id: string, source: string, target: string, points: Array<[number, number]>): WireEdge => ({
	id,
	type: 'wire',
	source,
	target,
	sourceHandle: 'out',
	targetHandle: 'in',
	data: { points: points.map(([x, y], i) => ({ id: `${id}#${i}`, x, y, active: true })) },
});

const coords = (w: WireEdge | undefined) => w?.data?.points.map(({ x, y }) => [x, y]);
const selected = (w: WireEdge | undefined) => w?.data?.points.filter((p) => p.selected).map((p) => p.id);

describe('bend selection', () => {
	const wires = [
		wire('a', 'n1', 'n2', [
			[10, 10],
			[100, 10],
		]),
		wire('b', 'n2', 'n3', [[200, 200]]),
	];

	it('selects the bends inside a box and their wires', () => {
		const result = selectBendsInside(wires, { x: 0, y: 0, width: 50, height: 50 });
		expect(selected(result[0])).toEqual(['a#0']);
		expect(result[0]?.selected).toBe(true);
		expect(result[1]).toBe(wires[1]);
	});

	it('toggles single bends and clears them', () => {
		const once = toggleBend(wires, 'b', 'b#0');
		expect(selected(once[1])).toEqual(['b#0']);
		expect(selected(toggleBend(once, 'b', 'b#0')[1])).toEqual([]);
		expect(selected(clearBendSelection(once)[1])).toEqual([]);
		expect(clearBendSelection(wires)).toBe(wires);
	});

	it('forgets the bends of wires that are no longer selected', () => {
		const picked = toggleBend(wires, 'b', 'b#0').map((w) => ({ ...w, selected: false }));
		expect(selected(withoutStaleBendSelection(picked)[1])).toEqual([]);
	});

	it('moves the selected bends of selected wires', () => {
		const picked = selectBendsInside(wires, { x: 0, y: 0, width: 50, height: 50 });
		expect(coords(moveSelectedBends(picked, 10, 20)[0])).toEqual([
			[20, 30],
			[100, 10],
		]);
	});
});

describe('moveWiresWithNodes', () => {
	const before = [
		{ id: 'n1', position: { x: 0, y: 0 } },
		{ id: 'n2', position: { x: 0, y: 0 } },
		{ id: 'n3', position: { x: 0, y: 0 } },
	];
	const wires = [wire('a', 'n1', 'n2', [[10, 10]]), wire('b', 'n2', 'n3', [[50, 50]])];

	it('moves a whole wire when both its ends move together', () => {
		const after = before.map((n) => (n.id === 'n3' ? n : { ...n, position: { x: 10, y: 0 } }));
		const result = moveWiresWithNodes(wires, before, after);
		expect(coords(result[0])).toEqual([[20, 10]]);
		expect(result[1]).toBe(wires[1]);
	});

	it('moves the selected bends of wires half in the group', () => {
		const picked = toggleBend(wires, 'b', 'b#0');
		const after = before.map((n) => (n.id === 'n2' ? { ...n, position: { x: 0, y: 30 } } : n));
		expect(coords(moveWiresWithNodes(picked, before, after)[1])).toEqual([[50, 80]]);
	});

	it('changes nothing when no node moves', () => {
		expect(moveWiresWithNodes(wires, before, before)).toBe(wires);
	});
});
