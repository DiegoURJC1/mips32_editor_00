import { createInitialDatapathWires } from '@/features/datapath/model/initialDatapath';
import { createInitialStateNodes, createInitialStateWires } from '@/features/state-diagram/model/initialStateDiagram';
import type { WireEdge } from '@/flow/wire/types';
import type { ProjectData } from './types';

type Point = readonly [x: number, y: number];
type Points = ReadonlyArray<Point>;

/**
 * Bends of the reference wires in version 1, which the current reference design moved: the
 * outputs of the control unit and the transitions back to the fetch state.
 */
const V1_BENDS: Readonly<Record<string, Points>> = {
	'control.PCWriteCond->and.in-1': [[1000, 500]],
	'control.PCWrite->or.in-1': [
		[990, 520],
		[730, 520],
		[730, 510],
	],
	'control.IorD->mux1.select': [
		[990, 560],
		[530, 560],
	],
	'control.MemRead->memory.memRead': [
		[990, 600],
		[660, 600],
	],
	'control.MemWrite->memory.memWrite': [
		[990, 640],
		[720, 640],
	],
	'control.MemtoReg->mux3.select': [
		[990, 680],
		[780, 680],
		[780, 1050],
		[1080, 1050],
	],
	'control.IRWrite->instructionRegister.write': [
		[990, 720],
		[860, 720],
	],
	'control.PCSource->mux6.select': [
		[1150, 490],
		[2080, 490],
	],
	'control.ALUOp->aluControl.aluOp': [
		[1160, 530],
		[1690, 530],
		[1690, 1320],
		[1640, 1320],
	],
	'control.ALUSrcB->mux5.select': [
		[1180, 570],
		[1630, 570],
		[1630, 940],
		[1580, 940],
	],
	'control.ALUSrcA->mux4.select': [
		[1180, 620],
		[1580, 620],
	],
	'control.RegWrite->registerFile.write': [
		[1180, 670],
		[1250, 670],
	],
	'control.RegDst->mux2.select': [
		[1150, 720],
		[1150, 840],
		[1080, 840],
	],
	'state-4.out->state-0.in': [
		[106, 1000],
		[1060, 1000],
		[1060, -40],
		[526, -40],
	],
	'state-5.out->state-0.in': [
		[286, 800],
		[1048, 800],
		[1048, -52],
		[526, -52],
	],
	'state-7.out->state-0.in': [
		[486, 810],
		[1036, 810],
		[1036, -64],
		[526, -64],
	],
	'state-8.out->state-0.in': [
		[686, 620],
		[1024, 620],
		[1024, -76],
		[526, -76],
	],
	'state-9.out->state-0.in': [
		[886, 610],
		[1012, 610],
		[1012, -88],
		[526, -88],
	],
};

/** Bends of the same wires in an earlier draft of version 2, with every control port on the grid. */
const GRID_DRAFT_BENDS: Readonly<Record<string, Points>> = {
	'control.PCWriteCond->and.in-1': [
		[1000, 510],
		[1000, 500],
	],
	'control.PCWrite->or.in-1': [
		[730, 540],
		[730, 510],
	],
	'control.IorD->mux1.select': [[530, 560]],
	'control.MemRead->memory.memRead': [[660, 610]],
	'control.MemWrite->memory.memWrite': [[720, 660]],
	'control.MemtoReg->mux3.select': [
		[780, 680],
		[780, 1050],
		[1080, 1050],
	],
	'control.IRWrite->instructionRegister.write': [[860, 710]],
	'control.PCSource->mux6.select': [
		[1150, 510],
		[1150, 490],
		[2080, 490],
	],
	'control.ALUOp->aluControl.aluOp': [
		[1690, 540],
		[1690, 1320],
		[1640, 1320],
	],
	'control.ALUSrcB->mux5.select': [
		[1630, 590],
		[1630, 940],
		[1580, 940],
	],
	'control.ALUSrcA->mux4.select': [[1580, 630]],
	'control.RegWrite->registerFile.write': [[1250, 680]],
	'control.RegDst->mux2.select': [
		[1150, 710],
		[1150, 840],
		[1080, 840],
	],
	'state-4.out->state-0.in': [
		[110, 1000],
		[1060, 1000],
		[1060, -40],
		[530, -40],
	],
	'state-5.out->state-0.in': [
		[290, 800],
		[1040, 800],
		[1040, -60],
		[530, -60],
	],
	'state-7.out->state-0.in': [
		[490, 810],
		[1020, 810],
		[1020, -80],
		[530, -80],
	],
	'state-8.out->state-0.in': [
		[690, 620],
		[1000, 620],
		[1000, -100],
		[530, -100],
	],
	'state-9.out->state-0.in': [
		[890, 610],
		[980, 610],
		[980, -120],
		[530, -120],
	],
};

/** Every earlier layout of the reference wires. */
const PREVIOUS_BENDS = [V1_BENDS, GRID_DRAFT_BENDS];

/** Earlier positions of reference nodes that the current reference design moved. */
const PREVIOUS_POSITIONS: Readonly<Record<string, readonly Point[]>> = {
	'state-4': [[40, 880]],
};

const sameBends = (wire: WireEdge, bends: Points) => {
	const points = wire.data?.points ?? [];
	return (
		points.length === bends.length &&
		points.every((point, i) => point.x === bends[i]![0] && point.y === bends[i]![1])
	);
};

/** Gives reference wires still drawn as in an earlier layout the bends of the current reference design. */
function updateReferenceBends(wires: WireEdge[], reference: readonly WireEdge[]): WireEdge[] {
	const current = new Map(reference.map((wire) => [wire.id, wire]));
	return wires.map((wire) => {
		const updated = current.get(wire.id);
		const outdated = PREVIOUS_BENDS.some((layout) => {
			const old = layout[wire.id];
			return old !== undefined && sameBends(wire, old);
		});
		if (!updated || !outdated) return wire;
		return { ...wire, data: { ...wire.data, points: updated.data?.points ?? [] } };
	});
}

/** Moves reference nodes still at an earlier reference position to the current one. */
function updateReferencePositions<N extends { id: string; position: { x: number; y: number } }>(
	nodes: N[],
	reference: readonly N[],
): N[] {
	const current = new Map(reference.map((node) => [node.id, node.position]));
	return nodes.map((node) => {
		const position = current.get(node.id);
		const outdated = PREVIOUS_POSITIONS[node.id]?.some(([x, y]) => node.position.x === x && node.position.y === y);
		return position && outdated ? { ...node, position: { ...position } } : node;
	});
}

/**
 * Brings the reference design of a saved project up to date: wires and nodes that are exactly
 * where an earlier version of the app drew them move to the current layout, and anything the
 * user has changed is kept as it is. Applying it twice changes nothing.
 */
export function migrateProject(project: ProjectData): ProjectData {
	return {
		...project,
		datapathWires: updateReferenceBends(project.datapathWires, createInitialDatapathWires()),
		stateNodes: updateReferencePositions(project.stateNodes, createInitialStateNodes()),
		stateWires: updateReferenceBends(project.stateWires, createInitialStateWires()),
	};
}
