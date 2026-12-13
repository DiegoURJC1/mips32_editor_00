import type { Edge } from '@xyflow/react';

/** A bend of a wire. */
export interface WirePoint {
	id: string;
	x: number;
	y: number;
	/** Inactive points are the virtual midpoints that become real bends when dragged. */
	active?: boolean;
	/** Selected together with other elements, so it moves with them (never saved). */
	selected?: boolean;
}

export type WireData = {
	points: WirePoint[];
	/** Bits carried by the wire (datapath only). */
	bits?: number;
};

/** Edge type used by both diagrams: a polyline with editable bends. */
export type WireEdge = Edge<WireData, 'wire'>;

export const WIRE_EDGE_TYPE = 'wire';
