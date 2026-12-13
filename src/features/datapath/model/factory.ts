import type { XYPosition } from '@xyflow/react';
import { GATE_KINDS, MUX_MIN_INPUTS, type DatapathNode, type GateKind } from './types';

/** Components that can be added to the datapath from the palette. */
export const DATAPATH_PALETTE = ['mux', 'constant', ...GATE_KINDS] as const;
export type DatapathPaletteItem = (typeof DATAPATH_PALETTE)[number];

export function isDatapathPaletteItem(value: string): value is DatapathPaletteItem {
	return (DATAPATH_PALETTE as readonly string[]).includes(value);
}

/** Factory for the nodes the user adds to the datapath. */
export function createDatapathNode(
	item: DatapathPaletteItem,
	position: XYPosition,
	id: string = `${item}-${crypto.randomUUID().slice(0, 8)}`,
): DatapathNode {
	switch (item) {
		case 'mux':
			return { id, type: 'mux', position, data: { inputCount: MUX_MIN_INPUTS } };
		case 'constant':
			return { id, type: 'constant', position, data: { value: 4, bits: 32 } };
		default:
			return { id, type: 'gate', position, data: { gate: item satisfies GateKind, flipped: false } };
	}
}
