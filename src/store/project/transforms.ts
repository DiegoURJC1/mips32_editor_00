/**
 * Pure state transitions of a project. The store only wires them to React; keeping them
 * pure makes every rule of the editor easy to test.
 */
import {
	applyEdgeChanges,
	applyNodeChanges,
	type Connection,
	type EdgeChange,
	type Node,
	type NodeChange,
	type XYPosition,
} from '@xyflow/react';
import type { WireLike } from '@/domain/bitWidthAnalysis';
import { snap10 } from '@/domain/ports';
import { clampBits, selectBitsFor } from '@/domain/bits';
import { createCustomSignal, type ControlSignal } from '@/domain/controlSignals';
import * as truthTable from '@/domain/truthTable';
import type { BitValue } from '@/domain/truthTable';
import { BLOCKS } from '@/features/datapath/model/blocks';
import { createDatapathNode, type DatapathPaletteItem } from '@/features/datapath/model/factory';
import { createPortContext, findPort, nodeSize } from '@/features/datapath/model/ports';
import { nextRotation } from '@/features/datapath/model/rotation';
import {
	CONTROL_UNIT_ID,
	MUX_MAX_INPUTS,
	MUX_MIN_INPUTS,
	isRotatable,
	type ConstantNodeData,
	type DatapathNode,
	type RotatableNode,
} from '@/features/datapath/model/types';
import { renumberStates } from '@/features/state-diagram/model/stateNumbering';
import type { StateNode } from '@/features/state-diagram/model/types';
import { createWire, wireId, type WireEnds } from '@/flow/wire/factory';
import type { WireList } from '@/flow/diagram';
import {
	clearBendSelection,
	moveWiresWithNodes,
	selectBendsInside,
	toggleBend,
	withoutStaleBendSelection,
	type Rect,
} from '@/flow/wire/bendSelection';
import type { WireEdge } from '@/flow/wire/types';
import type { ProjectData } from './types';

export const toWireLike = (wire: WireEdge): WireLike => ({
	id: wire.id,
	source: wire.source,
	sourceHandle: wire.sourceHandle,
	target: wire.target,
	targetHandle: wire.targetHandle,
	bits: wire.data?.bits,
});

export function datapathPortContext(project: ProjectData) {
	return createPortContext(project.signals, project.datapathWires.map(toWireLike));
}

function toWireEnds(connection: Connection): WireEnds | null {
	const { source, sourceHandle, target, targetHandle } = connection;
	if (!source || !target || !sourceHandle || !targetHandle || source === target) return null;
	return { source, sourceHandle, target, targetHandle };
}

/** Removes the wires whose end nodes no longer exist. */
function withoutDanglingWires(wires: WireEdge[], nodes: ReadonlyArray<{ id: string }>): WireEdge[] {
	const ids = new Set(nodes.map((node) => node.id));
	const kept = wires.filter((wire) => ids.has(wire.source) && ids.has(wire.target));
	return kept.length === wires.length ? wires : kept;
}

/** Drops removal requests for nodes that are part of the reference design. */
function protectBuiltInNodes<N extends Node>(changes: NodeChange<N>[], nodes: readonly N[]) {
	const locked = new Set(nodes.filter((node) => node.deletable === false).map((node) => node.id));
	return changes.filter((change) => change.type !== 'remove' || !locked.has(change.id));
}

/** Appends a node as the only selected element, so the inspector opens on it. */
function appendSelected<N extends Node>(nodes: readonly N[], node: N): N[] {
	return [...nodes.map((n) => (n.selected ? { ...n, selected: false } : n)), { ...node, selected: true }];
}

const deselectWires = (wires: WireEdge[]) =>
	wires.some((w) => w.selected) ? wires.map((w) => (w.selected ? { ...w, selected: false } : w)) : wires;

function updateNode(project: ProjectData, nodeId: string, update: (node: DatapathNode) => DatapathNode): ProjectData {
	let changed = false;
	const datapathNodes = project.datapathNodes.map((node) => {
		if (node.id !== nodeId) return node;
		const next = update(node);
		changed ||= next !== node;
		return next;
	});
	return changed ? { ...project, datapathNodes } : project;
}

function updateOutgoingWireBits(
	wires: WireEdge[],
	source: string,
	sourceHandle: string,
	oldBits: number | undefined,
	newBits: number,
) {
	return wires.map((wire) => {
		const followsSource = wire.data?.bits === undefined || wire.data.bits === oldBits;
		if (wire.source !== source || wire.sourceHandle !== sourceHandle || !followsSource) return wire;
		return { ...wire, data: { points: [], ...wire.data, bits: newBits } };
	});
}

// --- Datapath ------------------------------------------------------------------------

export function applyDatapathNodeChanges(project: ProjectData, changes: NodeChange<DatapathNode>[]): ProjectData {
	const allowed = protectBuiltInNodes(changes, project.datapathNodes);
	if (allowed.length === 0) return project;
	const datapathNodes = applyNodeChanges(allowed, project.datapathNodes);
	const datapathWires = moveWiresWithNodes(
		withoutDanglingWires(project.datapathWires, datapathNodes),
		project.datapathNodes,
		datapathNodes,
	);
	return { ...project, datapathNodes, datapathWires };
}

export function applyDatapathWireChanges(project: ProjectData, changes: EdgeChange<WireEdge>[]): ProjectData {
	return { ...project, datapathWires: withoutStaleBendSelection(applyEdgeChanges(changes, project.datapathWires)) };
}

export function canConnectDatapath(project: ProjectData, connection: Connection): boolean {
	const ends = toWireEnds(connection);
	if (!ends) return false;
	const context = datapathPortContext(project);
	const sourcePort = findPort(project.datapathNodes, context, ends.source, ends.sourceHandle);
	const targetPort = findPort(project.datapathNodes, context, ends.target, ends.targetHandle);
	if (sourcePort?.direction !== 'source' || targetPort?.direction !== 'target') return false;
	if (project.datapathWires.some((wire) => wire.id === wireId(ends))) return false;
	if (targetPort.maxConnections === undefined) return true;
	const used = project.datapathWires.filter(
		(w) => w.target === ends.target && w.targetHandle === ends.targetHandle,
	).length;
	return used < targetPort.maxConnections;
}

/** Sets the width of a control signal and keeps the table and its wires consistent. */
export function resizeSignal(project: ProjectData, signalId: string, bits: number): ProjectData {
	const signal = project.signals.find((s) => s.id === signalId);
	const newBits = clampBits(bits);
	if (!signal || signal.bits === newBits) return project;
	return {
		...project,
		signals: project.signals.map((s) => (s.id === signalId ? { ...s, bits: newBits } : s)),
		table: truthTable.resizeSignal(project.table, signalId, newBits),
		datapathWires: updateOutgoingWireBits(project.datapathWires, CONTROL_UNIT_ID, signalId, signal.bits, newBits),
	};
}

/** Control signals driving the select input of a multiplexer get as many bits as it needs. */
function syncMuxSelectSignals(project: ProjectData, muxId: string): ProjectData {
	const mux = project.datapathNodes.find((node) => node.id === muxId);
	if (mux?.type !== 'mux') return project;
	const bits = selectBitsFor(mux.data.inputCount);
	return project.datapathWires
		.filter(
			(w) => w.target === muxId && w.targetHandle === 'select' && w.source === CONTROL_UNIT_ID && w.sourceHandle,
		)
		.reduce((acc, wire) => resizeSignal(acc, wire.sourceHandle!, bits), project);
}

export function connectDatapath(
	project: ProjectData,
	connection: Connection,
	points: readonly XYPosition[] = [],
): ProjectData {
	const ends = toWireEnds(connection);
	if (!ends || !canConnectDatapath(project, connection)) return project;
	const context = datapathPortContext(project);
	const sourcePort = findPort(project.datapathNodes, context, ends.source, ends.sourceHandle);
	const targetPort = findPort(project.datapathNodes, context, ends.target, ends.targetHandle);
	const bits = sourcePort?.bits ?? targetPort?.bits ?? undefined;
	const wire = createWire(ends, { bits: bits ?? undefined, points });
	const next = { ...project, datapathWires: [...project.datapathWires, wire] };
	return ends.targetHandle === 'select' ? syncMuxSelectSignals(next, ends.target) : next;
}

export function addDatapathNode(project: ProjectData, item: DatapathPaletteItem, position: XYPosition, id?: string) {
	const node = createDatapathNode(item, position, id);
	return {
		project: {
			...project,
			datapathNodes: appendSelected(project.datapathNodes, node),
			datapathWires: deselectWires(project.datapathWires),
		},
		id: node.id,
	};
}

export function setMuxInputCount(project: ProjectData, muxId: string, count: number): ProjectData {
	const inputCount = Math.min(MUX_MAX_INPUTS, Math.max(MUX_MIN_INPUTS, Math.round(count)));
	const updated = updateNode(project, muxId, (node) =>
		node.type === 'mux' && node.data.inputCount !== inputCount
			? { ...node, data: { ...node.data, inputCount } }
			: node,
	);
	if (updated === project) return project;
	const datapathWires = updated.datapathWires.filter((wire) => {
		const match = wire.target === muxId ? /^in-(\d+)$/.exec(wire.targetHandle ?? '') : null;
		return !match || Number(match[1]) < inputCount;
	});
	return syncMuxSelectSignals({ ...updated, datapathWires }, muxId);
}

export function updateConstant(project: ProjectData, nodeId: string, patch: Partial<ConstantNodeData>): ProjectData {
	const node = project.datapathNodes.find((n) => n.id === nodeId);
	if (node?.type !== 'constant') return project;
	const bits = patch.bits === undefined ? node.data.bits : clampBits(patch.bits);
	const value =
		patch.value === undefined || !Number.isFinite(patch.value) ? node.data.value : Math.trunc(patch.value);
	if (bits === node.data.bits && value === node.data.value) return project;
	const next = updateNode(project, nodeId, () => ({ ...node, data: { ...node.data, value, bits } }));
	return bits === node.data.bits
		? next
		: { ...next, datapathWires: updateOutgoingWireBits(next.datapathWires, nodeId, 'out', node.data.bits, bits) };
}

export function toggleGateOrientation(project: ProjectData, nodeId: string): ProjectData {
	return updateNode(project, nodeId, (node) =>
		node.type === 'gate' ? { ...node, data: { ...node.data, flipped: !node.data.flipped } } : node,
	);
}

/**
 * Turns a multiplexer, gate or constant a quarter to the right, around its center. The new corner is
 * rounded to the grid, so its ports stay on it. Its wires stay attached to the same ports.
 */
export function rotateNode(project: ProjectData, nodeId: string): ProjectData {
	return updateNode(project, nodeId, (node) => {
		if (!isRotatable(node)) return node;
		const before = nodeSize(node, project.signals);
		const turned = { ...node, data: { ...node.data, rotation: nextRotation(node.data.rotation) } } as RotatableNode;
		const after = nodeSize(turned, project.signals);
		const position = {
			x: snap10(node.position.x + (before.width - after.width) / 2),
			y: snap10(node.position.y + (before.height - after.height) / 2),
		};
		return { ...turned, position };
	});
}

export function setWriteEnable(project: ProjectData, nodeId: string, enabled: boolean): ProjectData {
	const updated = updateNode(project, nodeId, (node) =>
		node.type === 'block' && BLOCKS[node.data.block].supportsWriteEnable && !!node.data.writeEnable !== enabled
			? { ...node, data: { ...node.data, writeEnable: enabled } }
			: node,
	);
	if (updated === project || enabled) return updated;
	return {
		...updated,
		datapathWires: updated.datapathWires.filter((w) => !(w.target === nodeId && w.targetHandle === 'write')),
	};
}

export function setWireBits(project: ProjectData, wireId: string, bits: number): ProjectData {
	const wire = project.datapathWires.find((w) => w.id === wireId);
	if (!wire) return project;
	const sourcePort = findPort(project.datapathNodes, datapathPortContext(project), wire.source, wire.sourceHandle);
	const newBits = clampBits(bits, sourcePort?.bits ?? undefined);
	if (wire.data?.bits === newBits) return project;
	return {
		...project,
		datapathWires: project.datapathWires.map((w) =>
			w.id === wireId ? { ...w, data: { points: [], ...w.data, bits: newBits } } : w,
		),
	};
}

// --- Control signals and truth table ---------------------------------------------------

export function addCustomSignal(project: ProjectData, name: string, bits: number, id?: string) {
	const signal = createCustomSignal(project.signals, name, bits, id);
	return { project: { ...project, signals: [...project.signals, signal] }, signal };
}

export function renameSignal(project: ProjectData, signalId: string, name: string): ProjectData {
	const trimmed = name.trim();
	if (!trimmed) return project;
	return {
		...project,
		signals: project.signals.map((s): ControlSignal =>
			s.id === signalId && !s.builtIn ? { ...s, name: trimmed } : s,
		),
	};
}

export function removeSignal(project: ProjectData, signalId: string): ProjectData {
	const signal = project.signals.find((s) => s.id === signalId);
	if (!signal || signal.builtIn) return project;
	return {
		...project,
		signals: project.signals.filter((s) => s.id !== signalId),
		table: truthTable.removeSignal(project.table, signalId),
		datapathWires: project.datapathWires.filter(
			(w) => !(w.source === CONTROL_UNIT_ID && w.sourceHandle === signalId),
		),
	};
}

export function setTableCell(
	project: ProjectData,
	rowIndex: number,
	signalId: string,
	bitIndex: number,
	value: BitValue,
): ProjectData {
	const signal = project.signals.find((s) => s.id === signalId);
	if (!signal) return project;
	const table = truthTable.setCell(project.table, rowIndex, signal, bitIndex, value);
	return table === project.table ? project : { ...project, table };
}

// --- State diagram ------------------------------------------------------------------

export function addState(
	project: ProjectData,
	position: XYPosition,
	id: string = `state-${crypto.randomUUID().slice(0, 8)}`,
) {
	const node: StateNode = { id, type: 'state', position, data: { index: project.stateNodes.length } };
	return {
		project: {
			...project,
			stateNodes: appendSelected(project.stateNodes, node),
			stateWires: deselectWires(project.stateWires),
			table: truthTable.appendRow(project.table),
		},
		id,
	};
}

/**
 * Applies React Flow changes to the states. Deleting states also deletes their rows in the
 * truth table and renumbers the remaining states so they keep matching the table.
 */
export function applyStateNodeChanges(project: ProjectData, changes: NodeChange<StateNode>[]): ProjectData {
	const allowed = protectBuiltInNodes(changes, project.stateNodes);
	if (allowed.length === 0) return project;
	const removedIds = new Set(allowed.flatMap((change) => (change.type === 'remove' ? [change.id] : [])));
	const removedIndices = new Set(
		project.stateNodes.filter((node) => removedIds.has(node.id)).map((node) => node.data.index),
	);
	const stateNodes = renumberStates(applyNodeChanges(allowed, project.stateNodes), removedIndices);
	return {
		...project,
		stateNodes,
		stateWires: moveWiresWithNodes(
			withoutDanglingWires(project.stateWires, stateNodes),
			project.stateNodes,
			stateNodes,
		),
		table: truthTable.removeRows(project.table, removedIndices),
	};
}

export function applyStateWireChanges(project: ProjectData, changes: EdgeChange<WireEdge>[]): ProjectData {
	return { ...project, stateWires: withoutStaleBendSelection(applyEdgeChanges(changes, project.stateWires)) };
}

// --- Selection of bends ----------------------------------------------------------------

function updateWires(project: ProjectData, list: WireList, update: (wires: WireEdge[]) => WireEdge[]): ProjectData {
	const wires = update(project[list]);
	return wires === project[list] ? project : { ...project, [list]: wires };
}

/** Selects the bends inside a selection box (in flow coordinates), or none. */
export function selectBends(project: ProjectData, list: WireList, rect: Rect | null): ProjectData {
	return updateWires(project, list, (wires) => (rect ? selectBendsInside(wires, rect) : clearBendSelection(wires)));
}

export function toggleBendSelection(
	project: ProjectData,
	list: WireList,
	wireId: string,
	pointId: string,
): ProjectData {
	return updateWires(project, list, (wires) => toggleBend(wires, wireId, pointId));
}

export function canConnectStates(project: ProjectData, connection: Connection): boolean {
	const ends = toWireEnds(connection);
	return !!ends && !project.stateWires.some((wire) => wire.id === wireId(ends));
}

export function connectStates(
	project: ProjectData,
	connection: Connection,
	points: readonly XYPosition[] = [],
): ProjectData {
	const ends = toWireEnds(connection);
	if (!ends || !canConnectStates(project, connection)) return project;
	return { ...project, stateWires: [...project.stateWires, createWire(ends, { points })] };
}

/** Rows of the truth table of the states that lead to `stateIndex`. */
export function predecessorIndices(
	project: Pick<ProjectData, 'stateNodes' | 'stateWires'>,
	stateIndex: number,
): number[] {
	const node = project.stateNodes.find((n) => n.data.index === stateIndex);
	if (!node) return [];
	const indexById = new Map(project.stateNodes.map((n) => [n.id, n.data.index]));
	return project.stateWires
		.filter((wire) => wire.target === node.id)
		.map((wire) => indexById.get(wire.source))
		.filter((index): index is number => index !== undefined);
}
