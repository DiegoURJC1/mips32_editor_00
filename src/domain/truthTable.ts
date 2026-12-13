import { toBinary, indexWidth } from './bits';
import type { ControlSignal } from './controlSignals';

/** Value of a single truth table cell: a bit, a don't care or still undefined. */
export type BitValue = '0' | '1' | 'X' | '';

/** Values of every signal for one state, indexed by signal id. Bits are stored MSB first. */
export type SignalValues = Record<string, BitValue[]>;

/**
 * Control outputs of every state (one row per state of the state diagram).
 *
 * `reference` holds the reference design for the built-in states: its cells that are not
 * don't cares are locked, so the reference control unit cannot be broken while editing.
 */
export interface TruthTable {
	rows: SignalValues[];
	reference: SignalValues[];
}

/** A single column of the table: one bit of one signal. */
export interface TableColumn {
	signal: ControlSignal;
	/** Position of the bit inside the signal, 0 being the most significant bit. */
	bitIndex: number;
	/** Bit number as printed in headers (`bits - 1` for the MSB down to 0). */
	bitNumber: number;
}

export const BIT_VALUES: readonly BitValue[] = ['0', '1', 'X', ''];

export function isBitValue(value: unknown): value is BitValue {
	return typeof value === 'string' && (BIT_VALUES as readonly string[]).includes(value);
}

/**
 * Normalizes what the user typed in a cell. Only the last character counts, so typing over
 * a filled cell replaces its value. Returns null for characters that are not allowed.
 */
export function parseBitInput(raw: string): BitValue | null {
	const last = raw.slice(-1).toUpperCase();
	return isBitValue(last) ? last : null;
}

export function getColumns(signals: readonly ControlSignal[]): TableColumn[] {
	return signals.flatMap((signal) =>
		Array.from({ length: signal.bits }, (_, bitIndex) => ({
			signal,
			bitIndex,
			bitNumber: signal.bits - 1 - bitIndex,
		})),
	);
}

/** Bits of `signal` in `row`, always exactly `signal.bits` long (missing bits are ''). */
export function getSignalBits(row: SignalValues | undefined, signal: Pick<ControlSignal, 'id' | 'bits'>): BitValue[] {
	const stored = row?.[signal.id] ?? [];
	return Array.from({ length: signal.bits }, (_, i) => stored[stored.length - signal.bits + i] ?? '');
}

export function formatBits(bits: readonly BitValue[]): string {
	return bits.join('');
}

export function getCell(table: TruthTable, rowIndex: number, signal: ControlSignal, bitIndex: number): BitValue {
	return getSignalBits(table.rows[rowIndex], signal)[bitIndex] ?? '';
}

export function isCellLocked(table: TruthTable, rowIndex: number, signal: ControlSignal, bitIndex: number): boolean {
	const reference = table.reference[rowIndex]?.[signal.id];
	if (!reference) return false;
	const value = getSignalBits(table.reference[rowIndex], signal)[bitIndex];
	return value !== undefined && value !== 'X' && value !== '';
}

export function setCell(
	table: TruthTable,
	rowIndex: number,
	signal: ControlSignal,
	bitIndex: number,
	value: BitValue,
): TruthTable {
	if (rowIndex < 0 || rowIndex >= table.rows.length) return table;
	if (isCellLocked(table, rowIndex, signal, bitIndex)) return table;
	const bits = getSignalBits(table.rows[rowIndex], signal);
	if (bits[bitIndex] === value) return table;
	bits[bitIndex] = value;
	const rows = table.rows.map((row, i) => (i === rowIndex ? { ...row, [signal.id]: bits } : row));
	return { ...table, rows };
}

/**
 * Pads or trims the bits of every value of a signal after its width changed.
 * Values are kept aligned to the least significant bit, so `01` widened to 3 bits becomes
 * `001` and a don't care stays a don't care.
 */
function resizeValues(
	values: SignalValues[],
	signalId: string,
	newBits: number,
	padReference: boolean,
): SignalValues[] {
	return values.map((row) => {
		const current = row[signalId];
		if (!current) return row;
		if (current.length === newBits) return row;
		if (current.length > newBits) return { ...row, [signalId]: current.slice(current.length - newBits) };
		const msb = current[0] ?? '';
		const pad: BitValue = padReference ? 'X' : msb === 'X' || msb === '' ? msb : '0';
		return { ...row, [signalId]: [...Array<BitValue>(newBits - current.length).fill(pad), ...current] };
	});
}

export function resizeSignal(table: TruthTable, signalId: string, newBits: number): TruthTable {
	return {
		rows: resizeValues(table.rows, signalId, newBits, false),
		reference: resizeValues(table.reference, signalId, newBits, true),
	};
}

export function removeSignal(table: TruthTable, signalId: string): TruthTable {
	const without = (values: SignalValues[]) =>
		values.map((row) => {
			if (!(signalId in row)) return row;
			const { [signalId]: _removed, ...rest } = row;
			return rest;
		});
	return { rows: without(table.rows), reference: without(table.reference) };
}

export function appendRow(table: TruthTable): TruthTable {
	return { ...table, rows: [...table.rows, {}] };
}

export function removeRows(table: TruthTable, indices: Iterable<number>): TruthTable {
	const removed = new Set(indices);
	if (removed.size === 0) return table;
	return {
		rows: table.rows.filter((_, i) => !removed.has(i)),
		reference: table.reference.filter((_, i) => !removed.has(i)),
	};
}

/** Label of a row (state) in the table: its index in binary. */
export function rowLabel(rowIndex: number, rowCount: number): string {
	return toBinary(rowIndex, indexWidth(rowCount));
}

/** Builds a table from a dense matrix whose columns follow `getColumns(signals)`. */
export function tableFromMatrix(
	signals: readonly ControlSignal[],
	matrix: ReadonlyArray<ReadonlyArray<0 | 1 | 'X'>>,
): SignalValues[] {
	return matrix.map((cells) => {
		let offset = 0;
		const row: SignalValues = {};
		for (const signal of signals) {
			row[signal.id] = cells.slice(offset, offset + signal.bits).map((cell) => String(cell) as BitValue);
			offset += signal.bits;
		}
		return row;
	});
}

function escapeCsv(value: string): string {
	return /[",\n\r]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
}

/**
 * Serializes the table as CSV: a header with one column per bit and one line per state
 * whose first cell is the state number in binary.
 */
export function tableToCsv(
	table: TruthTable,
	signals: readonly ControlSignal[],
	signalName: (signal: ControlSignal) => string,
	stateHeader = '',
): string {
	const columns = getColumns(signals);
	const header = [
		stateHeader,
		...columns.map(({ signal, bitNumber }) =>
			signal.bits > 1 ? `${signalName(signal)}${bitNumber}` : signalName(signal),
		),
	];
	const lines = table.rows.map((row, rowIndex) => [
		rowLabel(rowIndex, table.rows.length),
		...columns.map(({ signal, bitIndex }) => getSignalBits(row, signal)[bitIndex] ?? ''),
	]);
	return [header, ...lines].map((line) => line.map(escapeCsv).join(',')).join('\n');
}
