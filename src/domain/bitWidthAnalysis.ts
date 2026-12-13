import { portKey, type PortSpec } from './ports';

/** Minimal shape of a wire needed to analyse bus widths. */
export interface WireLike {
	id: string;
	source: string;
	sourceHandle?: string | null;
	target: string;
	targetHandle?: string | null;
	bits?: number | null;
}

/**
 * - `ok`: the widths match.
 * - `unconnected`: an input with a fixed width has no wire.
 * - `mismatch`: the wires do not carry the expected number of bits.
 * - `unknown`: the port has no fixed width, so it cannot be checked.
 */
export type PortStatus = 'ok' | 'unconnected' | 'mismatch' | 'unknown';

export interface PortReport {
	expected: number | null;
	/** Bits delivered by all incoming wires (inputs) or bits of the port (outputs). */
	received: number;
	connections: number;
	status: PortStatus;
}

export interface WireReport {
	/** The wire ends in a port whose width does not match. */
	mismatch: boolean;
	/** The wire carries a control signal. */
	control: boolean;
}

export interface BitWidthReport {
	ports: Map<string, PortReport>;
	wires: Map<string, WireReport>;
}

/** Bits carried by every wire that arrives at a port, keyed by `portKey`. */
export function incomingBits(wires: readonly WireLike[]): Map<string, { bits: number; count: number }> {
	const totals = new Map<string, { bits: number; count: number }>();
	for (const wire of wires) {
		const key = portKey(wire.target, wire.targetHandle);
		const total = totals.get(key) ?? { bits: 0, count: 0 };
		totals.set(key, { bits: total.bits + (wire.bits ?? 0), count: total.count + 1 });
	}
	return totals;
}

/**
 * Checks that every input receives exactly as many bits as it expects. Several wires can
 * feed the same input (e.g. the jump address is the concatenation of three fields), so the
 * bits of all of them are added up. Outputs are flagged when any of their wires ends in a
 * mismatched input.
 */
export function analyzeBitWidths(
	ports: ReadonlyMap<string, readonly PortSpec[]>,
	wires: readonly WireLike[],
): BitWidthReport {
	const incoming = incomingBits(wires);
	const reports = new Map<string, PortReport>();

	for (const [nodeId, nodePorts] of ports) {
		for (const spec of nodePorts) {
			if (spec.direction !== 'target') continue;
			const key = portKey(nodeId, spec.id);
			const { bits: received, count } = incoming.get(key) ?? { bits: 0, count: 0 };
			let status: PortStatus;
			if (spec.bits === null) status = 'unknown';
			else if (count === 0) status = 'unconnected';
			else status = received === spec.bits ? 'ok' : 'mismatch';
			reports.set(key, { expected: spec.bits, received, connections: count, status });
		}
	}

	const portByKey = new Map<string, PortSpec>();
	for (const [nodeId, nodePorts] of ports) {
		for (const spec of nodePorts) portByKey.set(portKey(nodeId, spec.id), spec);
	}

	const wireReports = new Map<string, WireReport>();
	const mismatchedSources = new Set<string>();
	const outgoingCount = new Map<string, number>();
	for (const wire of wires) {
		const sourceKey = portKey(wire.source, wire.sourceHandle);
		const targetKey = portKey(wire.target, wire.targetHandle);
		const mismatch = reports.get(targetKey)?.status === 'mismatch';
		if (mismatch) mismatchedSources.add(sourceKey);
		outgoingCount.set(sourceKey, (outgoingCount.get(sourceKey) ?? 0) + 1);
		const control = portByKey.get(sourceKey)?.kind === 'control' || portByKey.get(targetKey)?.kind === 'control';
		wireReports.set(wire.id, { mismatch, control });
	}

	for (const [nodeId, nodePorts] of ports) {
		for (const spec of nodePorts) {
			if (spec.direction !== 'source') continue;
			const key = portKey(nodeId, spec.id);
			reports.set(key, {
				expected: spec.bits,
				received: spec.bits ?? 0,
				connections: outgoingCount.get(key) ?? 0,
				status: mismatchedSources.has(key) ? 'mismatch' : spec.bits === null ? 'unknown' : 'ok',
			});
		}
	}

	return { ports: reports, wires: wireReports };
}
