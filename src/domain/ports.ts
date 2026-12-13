import type { MessageKey } from '@/i18n/types';

/** Text that is either translated (`key`) or shown verbatim (`text`, e.g. user input). */
export type Label = { key: MessageKey; values?: Record<string, string | number> } | { text: string };

export type PortDirection = 'source' | 'target';
export type PortSide = 'top' | 'right' | 'bottom' | 'left';
/** Control ports carry control signals and are drawn in the control color. */
export type PortKind = 'data' | 'control';

/** A connection point (React Flow handle) of a node. */
export interface PortSpec {
	/** Unique inside its node. */
	id: string;
	direction: PortDirection;
	side: PortSide;
	/** Bus width; null when it is not fixed (e.g. multiplexer inputs before connecting). */
	bits: number | null;
	kind: PortKind;
	/** Maximum number of wires that can be attached; undefined means unlimited. */
	maxConnections?: number;
	/** Text drawn next to the port on the canvas. */
	label?: Label;
	/** Descriptive name for the inspector, defaults to `label`. */
	name?: Label;
	/** Center of the port (px) relative to the node's top-left corner, overriding the centered default. */
	offset?: { top?: number; left?: number };
	/** Draw the label outside the node instead of inside it. */
	labelOutside?: boolean;
}

/** Convenience factory that fills in the defaults of a port. */
export function port(spec: Omit<PortSpec, 'kind'> & { kind?: PortKind }): PortSpec {
	return { kind: 'data', ...spec };
}

/** Key that identifies a port across the whole diagram. */
export function portKey(nodeId: string, portId: string | null | undefined): string {
	return `${nodeId}::${portId ?? ''}`;
}

/**
 * Step of the geometry of every component: positions, sizes and ports are multiples of it, so
 * ports land on the snap grid (whose sizes divide it) and wires between them run straight.
 */
export const GRID_STEP = 10;

/** Rounds a coordinate to the 10 px grid, so ports line up with snapped wires. */
export function snap10(value: number): number {
	return Math.round(value / GRID_STEP) * GRID_STEP;
}

/** Rounds a length up to the 10 px grid. */
export function snapUp10(value: number): number {
	return Math.ceil(value / GRID_STEP) * GRID_STEP;
}
