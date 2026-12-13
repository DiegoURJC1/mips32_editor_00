import type { XYPosition } from '@xyflow/react';
import { WIRE_EDGE_TYPE, type WireEdge, type WirePoint } from './types';

export interface WireEnds {
	source: string;
	sourceHandle: string;
	target: string;
	targetHandle: string;
}

/** Deterministic id: two wires can never join the same pair of ports. */
export function wireId({ source, sourceHandle, target, targetHandle }: WireEnds): string {
	return `${source}.${sourceHandle}->${target}.${targetHandle}`;
}

export function createWire(
	ends: WireEnds,
	options: {
		bits?: number;
		points?: readonly XYPosition[];
		selected?: boolean;
		pointId?: (index: number) => string;
	} = {},
): WireEdge {
	const id = wireId(ends);
	const pointId = options.pointId ?? (() => crypto.randomUUID());
	const points: WirePoint[] = (options.points ?? []).map(({ x, y }, index) => ({
		id: pointId(index),
		x,
		y,
		active: true,
	}));
	return {
		id,
		type: WIRE_EDGE_TYPE,
		...ends,
		...(options.selected ? { selected: true } : {}),
		data: { points, ...(options.bits !== undefined ? { bits: options.bits } : {}) },
	};
}
