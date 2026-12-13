import { describe, expect, it } from 'vitest';
import { analyzeBitWidths } from '@/domain/bitWidthAnalysis';
import { createDefaultSignals } from '@/domain/controlSignals';
import { controlUnitSize, type Size } from '@/domain/controlUnitLayout';
import type { PortSpec } from '@/domain/ports';
import { createInitialProject } from '@/store/project/initialProject';
import { datapathPortContext, toWireLike } from '@/store/project/transforms';
import { BLOCKS } from './blocks';
import { createDatapathNode } from './factory';
import { ALU_SIZE, CONSTANT_SIZE, createPortContext, GATE_SIZE, muxSize, resolveAllPorts, resolvePorts } from './ports';
import { GATE_KINDS, type DatapathNode, type GateNode, type MuxNode } from './types';

const emptyContext = createPortContext(createDefaultSignals(), []);

describe('reference datapath', () => {
	const project = createInitialProject();
	const ports = resolveAllPorts(project.datapathNodes, datapathPortContext(project));
	const report = analyzeBitWidths(ports, project.datapathWires.map(toWireLike));

	it('has every input connected with the right width', () => {
		const problems = [...report.ports].filter(([, r]) => r.status === 'mismatch' || r.status === 'unconnected');
		expect(problems).toEqual([]);
	});

	it('connects only existing ports', () => {
		for (const wire of project.datapathWires) {
			expect(ports.get(wire.source)?.some((p) => p.id === wire.sourceHandle && p.direction === 'source')).toBe(
				true,
			);
			expect(ports.get(wire.target)?.some((p) => p.id === wire.targetHandle && p.direction === 'target')).toBe(
				true,
			);
		}
	});

	it('drives every control signal of the control unit', () => {
		const driven = new Set(project.datapathWires.filter((w) => w.source === 'control').map((w) => w.sourceHandle));
		expect([...driven].sort()).toEqual(project.signals.map((s) => s.id).sort());
	});

	it('protects the reference components', () => {
		const builtIn = project.datapathNodes.filter((node) => node.deletable === false).map((node) => node.id);
		expect(builtIn).toEqual(expect.arrayContaining(['pc', 'memory', 'alu', 'control', 'registerFile']));
	});
});

describe('multiplexer ports', () => {
	const mux = (inputCount: number): MuxNode => ({
		id: 'm',
		type: 'mux',
		position: { x: 0, y: 0 },
		data: { inputCount },
	});

	it('has one input per data line plus a select input sized for them', () => {
		const ports = resolvePorts(mux(5), emptyContext);
		expect(ports.filter((p) => p.id.startsWith('in-'))).toHaveLength(5);
		expect(ports.find((p) => p.id === 'select')?.bits).toBe(3);
	});

	it('takes the width of the connected inputs and ignores the free ones', () => {
		const context = createPortContext(createDefaultSignals(), [
			{ id: 'a', source: 'x', sourceHandle: 'out', target: 'm', targetHandle: 'in-0', bits: 32 },
			{ id: 'b', source: 'y', sourceHandle: 'out', target: 'm', targetHandle: 'in-1', bits: 32 },
		]);
		const ports = resolvePorts(mux(3), context);
		expect(ports.find((p) => p.id === 'in-2')?.bits).toBeNull();
		expect(ports.find((p) => p.id === 'out')?.bits).toBe(32);
	});

	it('has no output width while its inputs disagree', () => {
		const context = createPortContext(createDefaultSignals(), [
			{ id: 'a', source: 'x', sourceHandle: 'out', target: 'm', targetHandle: 'in-0', bits: 32 },
			{ id: 'b', source: 'y', sourceHandle: 'out', target: 'm', targetHandle: 'in-1', bits: 5 },
		]);
		expect(resolvePorts(mux(2), context).find((p) => p.id === 'out')?.bits).toBeNull();
	});
});

describe('gate ports', () => {
	it('swaps sides when the gate is flipped', () => {
		const gate: GateNode = {
			id: 'g',
			type: 'gate',
			position: { x: 0, y: 0 },
			data: { gate: 'and', flipped: false },
		};
		const flipped: GateNode = { ...gate, data: { gate: 'and', flipped: true } };
		const side = (node: GateNode, id: string) => resolvePorts(node, emptyContext).find((p) => p.id === id)?.side;
		expect(side(gate, 'out')).toBe('right');
		expect(side(flipped, 'out')).toBe('left');
		expect(side(flipped, 'in-0')).toBe('right');
	});

	it.each(GATE_KINDS)('gives a %s gate 1-bit ports and one output', (gate) => {
		const ports = resolvePorts(createDatapathNode(gate, { x: 0, y: 0 }), emptyContext);
		const inputs = ports.filter((p) => p.direction === 'target');
		expect(inputs).toHaveLength(gate === 'not' ? 1 : 2);
		expect(ports.filter((p) => p.direction === 'source')).toHaveLength(1);
		expect(ports.every((p) => p.bits === 1)).toBe(true);
	});
});

/** Size of a node on the canvas, as its view draws it. */
function nodeSize(node: DatapathNode, signals = createDefaultSignals()): Size {
	switch (node.type) {
		case 'block':
			return BLOCKS[node.data.block].size;
		case 'alu':
			return ALU_SIZE;
		case 'controlUnit':
			return controlUnitSize(signals);
		case 'mux':
			return muxSize(node.data.inputCount);
		case 'gate':
			return GATE_SIZE;
		case 'constant':
			return CONSTANT_SIZE;
		default:
			throw new Error(`Unknown node ${JSON.stringify(node)}`);
	}
}

/** Center of a port relative to its node: its offset, or the middle of its side. */
function portCenter(port: PortSpec, { width, height }: Size) {
	const side = {
		top: { left: width / 2, top: 0 },
		right: { left: width, top: height / 2 },
		bottom: { left: width / 2, top: height },
		left: { left: 0, top: height / 2 },
	}[port.side];
	return { left: port.offset?.left ?? side.left, top: port.offset?.top ?? side.top };
}

describe('grid', () => {
	const onGrid = (value: number) => value % 10 === 0;
	const nodes: DatapathNode[] = [
		...createInitialProject().datapathNodes,
		...Array.from({ length: 15 }, (_, i) => {
			const mux = createDatapathNode('mux', { x: 0, y: 0 }, `mux${i}`) as MuxNode;
			return { ...mux, data: { ...mux.data, inputCount: i + 2 } };
		}),
		...GATE_KINDS.flatMap((gate) =>
			[false, true].map((flipped) => {
				const node = createDatapathNode(gate, { x: 0, y: 0 }, `${gate}-${flipped}`) as GateNode;
				return { ...node, data: { ...node.data, flipped } };
			}),
		),
	];

	it.each(nodes.map((node) => [node.id, node] as const))('puts %s and its ports on the 10px grid', (_, node) => {
		const size = nodeSize(node);
		expect(onGrid(node.position.x) && onGrid(node.position.y)).toBe(true);
		expect(onGrid(size.width) && onGrid(size.height)).toBe(true);
		// Outputs of the control unit are evenly spaced on its ellipse instead (see controlUnitLayout).
		const ports = resolvePorts(node, emptyContext).filter(
			(port) => node.type !== 'controlUnit' || port.direction === 'target',
		);
		for (const port of ports) {
			const { left, top } = portCenter(port, size);
			expect([port.id, left % 10, top % 10]).toEqual([port.id, 0, 0]);
		}
	});
});
