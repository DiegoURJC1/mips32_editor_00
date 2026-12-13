import { describe, expect, it } from 'vitest';
import type { ControlSignal } from './controlSignals';
import {
	appendRow,
	getCell,
	getColumns,
	getSignalBits,
	isCellLocked,
	parseBitInput,
	removeRows,
	removeSignal,
	resizeSignal,
	rowLabel,
	setCell,
	tableFromMatrix,
	tableToCsv,
	type TruthTable,
} from './truthTable';

const write: ControlSignal = { id: 'write', bits: 1, side: 'left', builtIn: true };
const op: ControlSignal = { id: 'op', bits: 2, side: 'right', builtIn: true };
const signals = [write, op];

function table(): TruthTable {
	return {
		rows: tableFromMatrix(signals, [
			[1, 0, 1],
			[0, 'X', 'X'],
		]),
		reference: tableFromMatrix(signals, [
			[1, 'X', 'X'],
			['X', 'X', 'X'],
		]),
	};
}

describe('parseBitInput', () => {
	it('keeps the last valid character and uppercases it', () => {
		expect(parseBitInput('1')).toBe('1');
		expect(parseBitInput('01')).toBe('1');
		expect(parseBitInput('x')).toBe('X');
		expect(parseBitInput('')).toBe('');
	});

	it('rejects other characters', () => {
		expect(parseBitInput('2')).toBeNull();
		expect(parseBitInput('a')).toBeNull();
	});
});

describe('columns and cells', () => {
	it('creates one column per bit, most significant first', () => {
		expect(getColumns(signals).map((c) => `${c.signal.id}${c.bitNumber}`)).toEqual(['write0', 'op1', 'op0']);
	});

	it('reads bits aligned to the least significant bit', () => {
		expect(getSignalBits({ op: ['1'] }, op)).toEqual(['', '1']);
		expect(getSignalBits(undefined, op)).toEqual(['', '']);
		expect(getCell(table(), 0, op, 1)).toBe('1');
	});

	it('locks the cells defined by the reference design', () => {
		const t = table();
		expect(isCellLocked(t, 0, write, 0)).toBe(true);
		expect(isCellLocked(t, 0, op, 0)).toBe(false);
		expect(isCellLocked(t, 5, write, 0)).toBe(false);
	});

	it('edits only unlocked cells and returns the same table when nothing changes', () => {
		const t = table();
		expect(setCell(t, 0, write, 0, '0')).toBe(t);
		expect(setCell(t, 0, op, 0, '0')).toBe(t);
		expect(setCell(t, 9, op, 0, '1')).toBe(t);
		const next = setCell(t, 1, op, 0, '1');
		expect(next.rows[1]?.op).toEqual(['1', 'X']);
		expect(t.rows[1]?.op).toEqual(['X', 'X']);
	});
});

describe('resizeSignal', () => {
	it('pads on the left keeping values and don’t cares', () => {
		const widened = resizeSignal(table(), 'op', 3);
		expect(widened.rows[0]?.op).toEqual(['0', '0', '1']);
		expect(widened.rows[1]?.op).toEqual(['X', 'X', 'X']);
		expect(widened.reference[0]?.op).toEqual(['X', 'X', 'X']);
	});

	it('pads the reference with don’t cares so new bits stay editable', () => {
		const widened = resizeSignal(table(), 'write', 2);
		expect(widened.reference[0]?.write).toEqual(['X', '1']);
		expect(isCellLocked(widened, 0, { ...write, bits: 2 }, 0)).toBe(false);
		expect(isCellLocked(widened, 0, { ...write, bits: 2 }, 1)).toBe(true);
	});

	it('trims the most significant bits when narrowing', () => {
		expect(resizeSignal(table(), 'op', 1).rows[0]?.op).toEqual(['1']);
	});
});

describe('rows and signals', () => {
	it('removes a signal everywhere', () => {
		const t = removeSignal(table(), 'op');
		expect(t.rows.every((row) => !('op' in row))).toBe(true);
		expect(t.reference.every((row) => !('op' in row))).toBe(true);
	});

	it('appends and removes rows', () => {
		const t = appendRow(table());
		expect(t.rows).toHaveLength(3);
		expect(t.reference).toHaveLength(2);
		const removed = removeRows(t, [0]);
		expect(removed.rows).toHaveLength(2);
		expect(removed.rows[0]).toEqual(t.rows[1]);
		expect(removeRows(t, [])).toBe(t);
	});

	it('labels rows with the state number in binary', () => {
		expect(rowLabel(3, 10)).toBe('0011');
		expect(rowLabel(16, 17)).toBe('10000');
	});
});

describe('tableToCsv', () => {
	it('writes a header and one line per state', () => {
		const csv = tableToCsv(table(), signals, (s) => s.id.toUpperCase(), 'State');
		expect(csv.split('\n')).toEqual(['State,WRITE,OP1,OP0', '0000,1,0,1', '0001,0,X,X']);
	});

	it('escapes names with special characters', () => {
		const csv = tableToCsv(table(), [write], () => 'a, "b"');
		expect(csv.split('\n')[0]).toBe(',"a, ""b"""');
	});
});
