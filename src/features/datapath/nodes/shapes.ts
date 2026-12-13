import type { SvgComponent } from '@/components/icons/Icon';
import AndShape from '@/assets/shapes/gates/and.svg?react';
import NandShape from '@/assets/shapes/gates/nand.svg?react';
import NorShape from '@/assets/shapes/gates/nor.svg?react';
import NotShape from '@/assets/shapes/gates/not.svg?react';
import OrShape from '@/assets/shapes/gates/or.svg?react';
import XnorShape from '@/assets/shapes/gates/xnor.svg?react';
import XorShape from '@/assets/shapes/gates/xor.svg?react';
import type { GateKind } from '../model/types';

/**
 * Schematic symbols drawn in `src/assets/shapes`. Gates are drawn in an 80×80 box with the inputs
 * at y = 30 and 50 on the left and the output at y = 40 on the right. Outlines are marked `shape`
 * and wire stubs `shape-line`; their colors come from CSS so they follow the theme.
 */
export const GATE_SHAPES: Record<GateKind, SvgComponent> = {
	and: AndShape,
	or: OrShape,
	not: NotShape,
	nand: NandShape,
	nor: NorShape,
	xor: XorShape,
	xnor: XnorShape,
};

/** ALU: a trapezoid with a notch between its two inputs. */
export { default as AluShape } from '@/assets/shapes/alu.svg?react';
