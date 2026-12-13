import { incomingBits, type WireLike } from '@/domain/bitWidthAnalysis';
import { selectBitsFor } from '@/domain/bits';
import { isBuiltInSignalId, type ControlSignal } from '@/domain/controlSignals';
import { controlUnitSize, layoutControlSignals, type Size } from '@/domain/controlUnitLayout';
import { port, portKey, snap10, type PortSpec } from '@/domain/ports';
import { BLOCKS, writeEnablePort } from './blocks';
import { rotatePorts, rotateSize } from './rotation';
import type { DatapathNode, GateKind, MuxNode } from './types';

/** Data the ports of a node may depend on besides the node itself. */
export interface PortContext {
	signals: readonly ControlSignal[];
	/** Bits arriving at each port, keyed by `portKey`. */
	incoming: ReadonlyMap<string, { bits: number; count: number }>;
}

export function createPortContext(signals: readonly ControlSignal[], wires: readonly WireLike[]): PortContext {
	return { signals, incoming: incomingBits(wires) };
}

export const ALU_SIZE: Size = { width: 140, height: 160 };
export const GATE_SIZE: Size = { width: 80, height: 80 };
export const CONSTANT_SIZE: Size = { width: 40, height: 40 };
const MUX_WIDTH = 60;

export function muxSize(inputCount: number): Size {
	return { width: MUX_WIDTH, height: 40 + inputCount * 40 };
}

function aluPorts(): PortSpec[] {
	const { height } = ALU_SIZE;
	return [
		port({
			id: 'a',
			direction: 'target',
			side: 'left',
			bits: 32,
			maxConnections: 1,
			name: { key: 'ports.aluInputA' },
			offset: { top: snap10(height / 3) },
		}),
		port({
			id: 'b',
			direction: 'target',
			side: 'left',
			bits: 32,
			maxConnections: 1,
			name: { key: 'ports.aluInputB' },
			offset: { top: snap10((height * 2) / 3) },
		}),
		// The bottom edge of the ALU is slanted; it crosses the grid at the center, 20px above the corner.
		port({
			id: 'operation',
			direction: 'target',
			side: 'bottom',
			bits: 4,
			kind: 'control',
			maxConnections: 1,
			label: { key: 'ports.aluOperation' },
			labelOutside: true,
			offset: { top: height - 20 },
		}),
		port({
			id: 'zero',
			direction: 'source',
			side: 'right',
			bits: 1,
			label: { key: 'ports.zero' },
			offset: { top: snap10(height / 3) },
		}),
		port({
			id: 'result',
			direction: 'source',
			side: 'right',
			bits: 32,
			label: { key: 'ports.aluResult' },
			offset: { top: snap10((height * 2) / 3) },
		}),
	];
}

function controlUnitPorts(signals: readonly ControlSignal[]): PortSpec[] {
	const size = controlUnitSize(signals);
	return [
		port({
			id: 'op',
			direction: 'target',
			side: 'bottom',
			bits: 6,
			maxConnections: 1,
			name: { key: 'ports.opcode' },
		}),
		...layoutControlSignals(signals, size).map(({ signal, top, left }) =>
			port({
				id: signal.id,
				direction: 'source',
				side: signal.side,
				bits: signal.bits,
				kind: 'control',
				label: isBuiltInSignalId(signal.id)
					? { key: `signals.${signal.id}` }
					: { text: signal.name ?? signal.id },
				labelOutside: true,
				offset: { top, left },
			}),
		),
	];
}

/** Width of the data inputs of a multiplexer: the bits of the wires connected to each one. */
export function muxInputBits(node: MuxNode, context: PortContext): (number | null)[] {
	return Array.from({ length: node.data.inputCount }, (_, i) => {
		const incoming = context.incoming.get(portKey(node.id, `in-${i}`));
		return incoming && incoming.count > 0 ? incoming.bits : null;
	});
}

function muxPorts(node: MuxNode, context: PortContext): PortSpec[] {
	const { inputCount } = node.data;
	const { height } = muxSize(inputCount);
	const inputBits = muxInputBits(node, context);
	// The output takes the width shared by the connected inputs; it is unknown while they disagree.
	const known = new Set(inputBits.filter((bits): bits is number => bits !== null));
	const outputBits = known.size === 1 ? [...known][0]! : null;
	return [
		...inputBits.map((bits, i) =>
			port({
				id: `in-${i}`,
				direction: 'target',
				side: 'left',
				bits,
				// Two wires allow building an input by concatenation (e.g. PC[31-28] and the jump field).
				maxConnections: 2,
				label: { text: String(i) },
				name: { key: 'ports.muxInput', values: { index: i } },
				offset: { top: snap10((height * (i + 1)) / (inputCount + 1)) },
			}),
		),
		port({
			id: 'select',
			direction: 'target',
			side: 'top',
			bits: selectBitsFor(inputCount),
			kind: 'control',
			maxConnections: 1,
			name: { key: 'ports.select' },
		}),
		port({ id: 'out', direction: 'source', side: 'right', bits: outputBits, name: { key: 'ports.output' } }),
	];
}

function gatePorts(gate: GateKind, flipped: boolean): PortSpec[] {
	const inputSide = flipped ? 'right' : 'left';
	const outputSide = flipped ? 'left' : 'right';
	const out = port({ id: 'out', direction: 'source', side: outputSide, bits: 1, name: { key: 'ports.output' } });
	if (gate === 'not') {
		return [
			port({
				id: 'in',
				direction: 'target',
				side: inputSide,
				bits: 1,
				maxConnections: 1,
				name: { key: 'ports.input' },
			}),
			out,
		];
	}
	return [
		port({
			id: 'in-0',
			direction: 'target',
			side: inputSide,
			bits: 1,
			maxConnections: 1,
			name: { key: 'ports.upperInput' },
			offset: { top: 30 },
		}),
		port({
			id: 'in-1',
			direction: 'target',
			side: inputSide,
			bits: 1,
			maxConnections: 1,
			name: { key: 'ports.lowerInput' },
			offset: { top: GATE_SIZE.height - 30 },
		}),
		out,
	];
}

/** Ports of any datapath node (Strategy per node type). */
export function resolvePorts(node: DatapathNode, context: PortContext): PortSpec[] {
	switch (node.type) {
		case 'block': {
			const definition = BLOCKS[node.data.block];
			const ports = definition.ports(definition.size);
			return definition.supportsWriteEnable && node.data.writeEnable ? [...ports, writeEnablePort()] : ports;
		}
		case 'alu':
			return aluPorts();
		case 'controlUnit':
			return controlUnitPorts(context.signals);
		case 'mux':
			return rotatePorts(muxPorts(node, context), muxSize(node.data.inputCount), node.data.rotation);
		case 'gate':
			return rotatePorts(gatePorts(node.data.gate, node.data.flipped), GATE_SIZE, node.data.rotation);
		case 'constant':
			return rotatePorts(
				[
					port({
						id: 'out',
						direction: 'source',
						side: 'right',
						bits: node.data.bits,
						name: { key: 'ports.output' },
					}),
				],
				CONSTANT_SIZE,
				node.data.rotation,
			);
	}
}

export function resolveAllPorts(nodes: readonly DatapathNode[], context: PortContext): Map<string, PortSpec[]> {
	return new Map(nodes.map((node) => [node.id, resolvePorts(node, context)]));
}

export function findPort(
	nodes: readonly DatapathNode[],
	context: PortContext,
	nodeId: string,
	portId: string | null | undefined,
) {
	const node = nodes.find((n) => n.id === nodeId);
	return node ? resolvePorts(node, context).find((p) => p.id === portId) : undefined;
}

/** Size of a node, used to draw it and to export images. */
export function nodeSize(node: DatapathNode, signals: readonly ControlSignal[]): Size {
	switch (node.type) {
		case 'block':
			return BLOCKS[node.data.block].size;
		case 'alu':
			return ALU_SIZE;
		case 'controlUnit':
			return controlUnitSize(signals);
		case 'mux':
			return rotateSize(muxSize(node.data.inputCount), node.data.rotation);
		case 'gate':
			return GATE_SIZE;
		case 'constant':
			return CONSTANT_SIZE;
	}
}
