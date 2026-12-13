import { describe, expect, it } from 'vitest';
import type { ControlSignal } from './controlSignals';
import { describeStateOutputs } from './stateOutputs';
import { tableFromMatrix, type TruthTable } from './truthTable';

const a: ControlSignal = { id: 'a', bits: 1, side: 'left', builtIn: true };
const b: ControlSignal = { id: 'b', bits: 2, side: 'right', builtIn: true };
const signals = [a, b];

const table: TruthTable = {
	rows: [
		...tableFromMatrix(signals, [
			[1, 0, 1],
			[1, 1, 0],
			['X', 'X', 'X'],
		]),
		{ a: ['0'] },
	],
	reference: [],
};

const shown = (stateIndex: number, predecessors: number[]) =>
	describeStateOutputs(table, signals, stateIndex, predecessors).map(
		({ signal, value, complete }) => `${signal.id}=${value}${complete ? '' : '?'}`,
	);

describe('describeStateOutputs', () => {
	it('lists every defined output of the initial state', () => {
		expect(shown(0, [1])).toEqual(['a=1', 'b=01']);
	});

	it('lists only the outputs that change with respect to a predecessor', () => {
		expect(shown(1, [0])).toEqual(['b=10']);
	});

	it('hides don’t cares', () => {
		expect(shown(2, [])).toEqual([]);
	});

	it('lists everything for states without predecessors', () => {
		expect(shown(1, [])).toEqual(['a=1', 'b=10']);
	});

	it('always lists incomplete outputs', () => {
		expect(shown(3, [0])).toEqual(['a=0', 'b=?']);
	});

	it('returns nothing for unknown states', () => {
		expect(shown(9, [])).toEqual([]);
	});
});
