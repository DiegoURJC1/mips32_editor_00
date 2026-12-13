import { describe, expect, it } from 'vitest';
import {
	BUILT_IN_SIGNALS,
	SIGNAL_NAME_MAX_LENGTH,
	createCustomSignal,
	createDefaultSignals,
	isBuiltInSignalId,
	nextSignalSide,
	signalsOnSide,
	validateSignalName,
	type ControlSignal,
} from './controlSignals';

describe('built-in signals', () => {
	it('match the multicycle MIPS control unit', () => {
		const signals = createDefaultSignals();
		expect(signals.map((s) => s.id)).toEqual(BUILT_IN_SIGNALS.map((s) => s.id));
		expect(signals.every((s) => s.builtIn)).toBe(true);
		// Ten one-bit signals plus PCSource, ALUOp and ALUSrcB with two bits each.
		expect(signals.reduce((total, s) => total + s.bits, 0)).toBe(16);
	});

	it('are recognised by id', () => {
		expect(isBuiltInSignalId('ALUOp')).toBe(true);
		expect(isBuiltInSignalId('signal-1234')).toBe(false);
	});

	it('are laid out so that the reference wires do not cross', () => {
		const signals = createDefaultSignals();
		expect(signalsOnSide(signals, 'left').map((s) => s.id)).toEqual([
			'PCWriteCond',
			'PCWrite',
			'IorD',
			'MemRead',
			'MemWrite',
			'MemtoReg',
			'IRWrite',
		]);
		expect(signalsOnSide(signals, 'right').map((s) => s.id)).toEqual([
			'PCSource',
			'ALUOp',
			'ALUSrcB',
			'ALUSrcA',
			'RegWrite',
			'RegDst',
		]);
	});
});

describe('custom signals', () => {
	it('go to the side with fewer ports', () => {
		const signals = createDefaultSignals();
		expect(nextSignalSide(signals)).toBe('right');
		const first = createCustomSignal(signals, ' ExtOp ', 1, 'signal-a');
		expect(first).toEqual({ id: 'signal-a', name: 'ExtOp', bits: 1, side: 'right', builtIn: false });
		const second = createCustomSignal([...signals, first], 'Other', 2, 'signal-b');
		expect(second.side).toBe('right');
		const third = createCustomSignal([...signals, first, second], 'Third', 1, 'signal-c');
		expect(third.side).toBe('left');
	});

	it('are placed after the built-in ones', () => {
		const signals: ControlSignal[] = [
			{ id: 'signal-z', name: 'Z', bits: 1, side: 'right', builtIn: false },
			...createDefaultSignals(),
		];
		expect(signalsOnSide(signals, 'right').at(-1)?.id).toBe('signal-z');
	});

	it('reject invalid widths', () => {
		expect(() => createCustomSignal([], 'Bad', 0)).toThrow(RangeError);
	});

	it('get a unique id by default', () => {
		const a = createCustomSignal([], 'A', 1);
		const b = createCustomSignal([], 'B', 1);
		expect(a.id).toMatch(/^signal-/);
		expect(a.id).not.toBe(b.id);
	});
});

describe('validateSignalName', () => {
	const taken = ['PCWrite', 'EscrPC'];

	it('accepts reasonable names', () => {
		expect(validateSignalName('ExtOp', taken)).toBeNull();
		expect(validateSignalName('Señal_2-b', taken)).toBeNull();
	});

	it('reports every kind of error', () => {
		expect(validateSignalName('   ', taken)).toBe('empty');
		expect(validateSignalName('x'.repeat(SIGNAL_NAME_MAX_LENGTH + 1), taken)).toBe('tooLong');
		expect(validateSignalName('a+b', taken)).toBe('invalidCharacters');
		expect(validateSignalName('pcwrite', taken)).toBe('duplicate');
		expect(validateSignalName(' EscrPC ', taken)).toBe('duplicate');
	});
});
