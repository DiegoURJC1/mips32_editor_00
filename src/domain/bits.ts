/** Smallest and largest bus width supported by the editor. */
export const MIN_BITS = 1;
export const MAX_BITS = 32;

/** Returns true when `bits` is an integer bus width inside the supported range. */
export function isValidBitWidth(bits: unknown): bits is number {
	return typeof bits === 'number' && Number.isInteger(bits) && bits >= MIN_BITS && bits <= MAX_BITS;
}

/** Clamps any number to a valid bus width. */
export function clampBits(bits: number, max: number = MAX_BITS): number {
	if (!Number.isFinite(bits)) return MIN_BITS;
	return Math.min(Math.max(Math.round(bits), MIN_BITS), Math.min(max, MAX_BITS));
}

/** Number of select bits a multiplexer needs to address `inputCount` inputs. */
export function selectBitsFor(inputCount: number): number {
	return Math.max(1, Math.ceil(Math.log2(Math.max(2, inputCount))));
}

/** Formats `value` as an unsigned binary string padded to `width` digits. */
export function toBinary(value: number, width: number): string {
	return value.toString(2).padStart(width, '0');
}

/** Width needed to print every index in `[0, count)` in binary, never less than `minWidth`. */
export function indexWidth(count: number, minWidth = 4): number {
	return Math.max(minWidth, Math.ceil(Math.log2(Math.max(count, 1))));
}

/**
 * Whether an integer fits in a bus of `bits` bits, either as an unsigned value
 * or as a two's complement signed value.
 */
export function fitsInBits(value: number, bits: number): boolean {
	if (!Number.isInteger(value)) return false;
	const range = 2 ** bits;
	return value >= -(range / 2) && value < range;
}

/** Parses user input into a bus width, returning null when it is not a valid width. */
export function parseBitWidth(raw: string, max: number = MAX_BITS): number | null {
	if (!/^\d+$/.test(raw.trim())) return null;
	const bits = Number(raw);
	return isValidBitWidth(bits) && bits <= max ? bits : null;
}
