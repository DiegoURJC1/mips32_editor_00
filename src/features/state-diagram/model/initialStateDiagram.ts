import { createDefaultSignals } from '@/domain/controlSignals';
import { tableFromMatrix, type TruthTable } from '@/domain/truthTable';
import { createWire, wireId } from '@/flow/wire/factory';
import type { WireEdge } from '@/flow/wire/types';
import { STATE_NODE_WIDTH, type StateNode } from './types';

/** Top-left corner of each state of the reference control unit. */
const POSITIONS: ReadonlyArray<[x: number, y: number]> = [
	[460, 0], // 0: instruction fetch
	[460, 300], // 1: decode and register fetch
	[130, 480], // 2: memory address computation
	[40, 680], // 3: memory read
	[40, 800], // 4: memory read completion
	[220, 680], // 5: memory write
	[420, 480], // 6: execution (R-type)
	[420, 680], // 7: R-type completion
	[620, 480], // 8: branch completion
	[820, 480], // 9: jump completion
];

const center = (index: number) => (POSITIONS[index]?.[0] ?? 0) + STATE_NODE_WIDTH / 2;

export function createInitialStateNodes(): StateNode[] {
	return POSITIONS.map(([x, y], index) => ({
		id: `state-${index}`,
		type: 'state',
		position: { x, y },
		deletable: false,
		data: { index },
	}));
}

function transition(from: number, to: number, points: Array<[number, number]> = []): WireEdge {
	const ends = { source: `state-${from}`, sourceHandle: 'out', target: `state-${to}`, targetHandle: 'in' };
	const id = wireId(ends);
	return createWire(ends, { points: points.map(([x, y]) => ({ x, y })), pointId: (i) => `${id}#${i}` });
}

/** Transitions that go back to the fetch state, each on its own lane. */
const RETURN_LANES = 5;
const LANE_SPACING = 20;

/**
 * Transitions back to the fetch state leave every final state downwards, run along the
 * right of the diagram on their own lane and enter state 0 from above. Outer lanes on the
 * right stay outer above, so the lanes never cross.
 */
function backToFetch(from: number, exitY: number, lane: number): WireEdge {
	const right = 1060 - lane * LANE_SPACING;
	const top = -50 - (RETURN_LANES - 1 - lane) * LANE_SPACING;
	return transition(from, 0, [
		[center(from), exitY],
		[right, exitY],
		[right, top],
		[center(0), top],
	]);
}

export function createInitialStateWires(): WireEdge[] {
	return [
		transition(0, 1),
		transition(1, 2),
		transition(1, 6),
		transition(1, 8),
		transition(1, 9),
		transition(2, 3),
		transition(2, 5),
		transition(3, 4),
		transition(6, 7),
		backToFetch(4, 950, 0),
		backToFetch(5, 800, 1),
		backToFetch(7, 780, 2),
		backToFetch(8, 630, 3),
		backToFetch(9, 610, 4),
	];
}

/**
 * Control outputs of the reference design, one row per state. Columns follow the order of
 * the built-in signals (multi-bit signals use several columns, MSB first).
 */
const REFERENCE_MATRIX: ReadonlyArray<ReadonlyArray<0 | 1 | 'X'>> = [
	[1, 0, 0, 1, 0, 1, 'X', 0, 0, 0, 0, 0, 1, 0, 0, 'X'],
	[0, 0, 'X', 0, 0, 0, 'X', 'X', 'X', 0, 0, 1, 1, 0, 0, 'X'],
	[0, 0, 'X', 0, 0, 0, 'X', 'X', 'X', 0, 0, 1, 0, 1, 0, 'X'],
	[0, 0, 1, 1, 0, 0, 'X', 'X', 'X', 'X', 'X', 'X', 'X', 'X', 0, 'X'],
	[0, 0, 'X', 0, 0, 0, 1, 'X', 'X', 'X', 'X', 'X', 'X', 'X', 1, 0],
	[0, 0, 1, 0, 1, 0, 'X', 'X', 'X', 'X', 'X', 'X', 'X', 'X', 0, 'X'],
	[0, 0, 'X', 0, 0, 0, 'X', 'X', 'X', 1, 0, 0, 0, 1, 0, 'X'],
	[0, 0, 'X', 0, 0, 0, 0, 'X', 'X', 'X', 'X', 'X', 'X', 'X', 1, 1],
	[0, 1, 'X', 0, 0, 0, 'X', 0, 1, 0, 1, 0, 0, 1, 0, 'X'],
	[1, 0, 'X', 0, 0, 0, 'X', 1, 0, 'X', 'X', 'X', 'X', 'X', 0, 'X'],
];

export function createInitialTruthTable(): TruthTable {
	const signals = createDefaultSignals();
	return {
		rows: tableFromMatrix(signals, REFERENCE_MATRIX),
		reference: tableFromMatrix(signals, REFERENCE_MATRIX),
	};
}
