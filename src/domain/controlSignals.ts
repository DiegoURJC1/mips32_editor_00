import { isValidBitWidth } from './bits';

/** Side of the control unit ellipse where a signal's output port is drawn. */
export type SignalSide = 'left' | 'right';

/** An output of the control unit; every signal owns `bits` columns in the truth table. */
export interface ControlSignal {
	/** Stable identifier, also used as the control unit port id and as the truth table key. */
	id: string;
	bits: number;
	side: SignalSide;
	/** Built-in signals belong to the reference design: they cannot be renamed or removed. */
	builtIn: boolean;
	/** Display name of custom signals. Built-in names are translated by the UI. */
	name?: string;
}

/** Control signals of the multicycle MIPS datapath, in truth table order. */
export const BUILT_IN_SIGNALS = [
	{ id: 'PCWrite', bits: 1, side: 'left' },
	{ id: 'PCWriteCond', bits: 1, side: 'left' },
	{ id: 'IorD', bits: 1, side: 'left' },
	{ id: 'MemRead', bits: 1, side: 'left' },
	{ id: 'MemWrite', bits: 1, side: 'left' },
	{ id: 'IRWrite', bits: 1, side: 'left' },
	{ id: 'MemtoReg', bits: 1, side: 'left' },
	{ id: 'PCSource', bits: 2, side: 'right' },
	{ id: 'ALUOp', bits: 2, side: 'right' },
	{ id: 'ALUSrcB', bits: 2, side: 'right' },
	{ id: 'ALUSrcA', bits: 1, side: 'right' },
	{ id: 'RegWrite', bits: 1, side: 'right' },
	{ id: 'RegDst', bits: 1, side: 'right' },
] as const satisfies ReadonlyArray<Omit<ControlSignal, 'builtIn'>>;

export type BuiltInSignalId = (typeof BUILT_IN_SIGNALS)[number]['id'];

/**
 * Top-to-bottom order of the built-in ports on each side of the control unit, chosen so
 * that the wires of the reference datapath do not cross. Custom signals go after them.
 */
const LAYOUT_RANK: Record<BuiltInSignalId, number> = {
	PCWriteCond: 0,
	PCWrite: 1,
	IorD: 2,
	MemRead: 3,
	MemWrite: 4,
	MemtoReg: 5,
	IRWrite: 6,
	PCSource: 0,
	ALUOp: 1,
	ALUSrcB: 2,
	ALUSrcA: 3,
	RegWrite: 4,
	RegDst: 5,
};

export function isBuiltInSignalId(id: string): id is BuiltInSignalId {
	return id in LAYOUT_RANK;
}

export function createDefaultSignals(): ControlSignal[] {
	return BUILT_IN_SIGNALS.map((signal) => ({ ...signal, builtIn: true }));
}

/** Returns the signals of one side of the control unit, sorted top to bottom. */
export function signalsOnSide(signals: readonly ControlSignal[], side: SignalSide): ControlSignal[] {
	const rank = (signal: ControlSignal, index: number) =>
		isBuiltInSignalId(signal.id) ? LAYOUT_RANK[signal.id] : 1000 + index;
	return signals
		.map((signal, index) => ({ signal, rank: rank(signal, index) }))
		.filter(({ signal }) => signal.side === side)
		.sort((a, b) => a.rank - b.rank)
		.map(({ signal }) => signal);
}

/** New custom signals go to the side with fewer ports (the right side on ties). */
export function nextSignalSide(signals: readonly ControlSignal[]): SignalSide {
	const left = signals.filter((signal) => signal.side === 'left').length;
	const right = signals.length - left;
	return right <= left ? 'right' : 'left';
}

export const SIGNAL_NAME_MAX_LENGTH = 16;

export type SignalNameError = 'empty' | 'tooLong' | 'invalidCharacters' | 'duplicate';

/**
 * Validates the name of a custom signal. `takenNames` must contain every name already in
 * use (in any language) and is compared case-insensitively.
 */
export function validateSignalName(name: string, takenNames: Iterable<string>): SignalNameError | null {
	const trimmed = name.trim();
	if (trimmed.length === 0) return 'empty';
	if (trimmed.length > SIGNAL_NAME_MAX_LENGTH) return 'tooLong';
	if (!/^[\p{L}\p{N}_\- ]+$/u.test(trimmed)) return 'invalidCharacters';
	const lower = trimmed.toLowerCase();
	for (const taken of takenNames) {
		if (taken.trim().toLowerCase() === lower) return 'duplicate';
	}
	return null;
}

export function createCustomSignal(
	signals: readonly ControlSignal[],
	name: string,
	bits: number,
	id: string = `signal-${crypto.randomUUID()}`,
): ControlSignal {
	if (!isValidBitWidth(bits)) throw new RangeError(`Invalid bit width: ${bits}`);
	return { id, name: name.trim(), bits, side: nextSignalSide(signals), builtIn: false };
}
