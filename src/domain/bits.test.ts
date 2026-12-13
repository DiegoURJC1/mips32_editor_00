import { describe, expect, it } from 'vitest';
import {
	MAX_BITS,
	MIN_BITS,
	clampBits,
	fitsInBits,
	indexWidth,
	isValidBitWidth,
	parseBitWidth,
	selectBitsFor,
	toBinary,
} from './bits';

describe('isValidBitWidth', () => {
	it('accepts integers inside the supported range', () => {
		expect(isValidBitWidth(MIN_BITS)).toBe(true);
		expect(isValidBitWidth(16)).toBe(true);
		expect(isValidBitWidth(MAX_BITS)).toBe(true);
	});

	it('rejects anything else', () => {
		for (const value of [0, 33, 1.5, -1, Number.NaN, '8', null, undefined]) {
			expect(isValidBitWidth(value)).toBe(false);
		}
	});
});

describe('clampBits', () => {
	it('keeps the width inside the range and rounds it', () => {
		expect(clampBits(0)).toBe(1);
		expect(clampBits(40)).toBe(32);
		expect(clampBits(4.6)).toBe(5);
		expect(clampBits(Number.NaN)).toBe(1);
	});

	it('honours a lower maximum', () => {
		expect(clampBits(20, 16)).toBe(16);
		expect(clampBits(40, 64)).toBe(32);
	});
});

describe('selectBitsFor', () => {
	it.each([
		[2, 1],
		[3, 2],
		[4, 2],
		[5, 3],
		[8, 3],
		[9, 4],
		[16, 4],
	])('a %i-input multiplexer needs %i select bits', (inputs, bits) => {
		expect(selectBitsFor(inputs)).toBe(bits);
	});

	it('never returns less than one bit', () => {
		expect(selectBitsFor(1)).toBe(1);
		expect(selectBitsFor(0)).toBe(1);
	});
});

describe('toBinary and indexWidth', () => {
	it('pads binary numbers', () => {
		expect(toBinary(5, 4)).toBe('0101');
		expect(toBinary(10, 2)).toBe('1010');
	});

	it('uses at least four digits for state numbers', () => {
		expect(indexWidth(1)).toBe(4);
		expect(indexWidth(10)).toBe(4);
		expect(indexWidth(16)).toBe(4);
		expect(indexWidth(17)).toBe(5);
		expect(indexWidth(3, 1)).toBe(2);
	});
});

describe('fitsInBits', () => {
	it('accepts unsigned and two’s complement values', () => {
		expect(fitsInBits(15, 4)).toBe(true);
		expect(fitsInBits(-8, 4)).toBe(true);
		expect(fitsInBits(16, 4)).toBe(false);
		expect(fitsInBits(-9, 4)).toBe(false);
	});

	it('rejects fractions', () => {
		expect(fitsInBits(1.5, 8)).toBe(false);
	});
});

describe('parseBitWidth', () => {
	it('parses valid widths', () => {
		expect(parseBitWidth('8')).toBe(8);
		expect(parseBitWidth(' 32 ')).toBe(32);
	});

	it('rejects invalid input', () => {
		expect(parseBitWidth('')).toBeNull();
		expect(parseBitWidth('0')).toBeNull();
		expect(parseBitWidth('33')).toBeNull();
		expect(parseBitWidth('4.5')).toBeNull();
		expect(parseBitWidth('-2')).toBeNull();
		expect(parseBitWidth('abc')).toBeNull();
	});

	it('honours a lower maximum', () => {
		expect(parseBitWidth('16', 8)).toBeNull();
		expect(parseBitWidth('8', 8)).toBe(8);
	});
});
