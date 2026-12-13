import { describe, expect, it } from 'vitest';
import type { Connection } from '@xyflow/react';
import { getColumns } from '@/domain/truthTable';
import { createInitialProject } from './initialProject';
import * as transforms from './transforms';
import type { ProjectData } from './types';

const connection = (source: string, sourceHandle: string, target: string, targetHandle: string): Connection => ({
	source,
	sourceHandle,
	target,
	targetHandle,
});

const signalBits = (project: ProjectData, id: string) => project.signals.find((s) => s.id === id)?.bits;
const wiresInto = (project: ProjectData, target: string, handle: string) =>
	project.datapathWires.filter((w) => w.target === target && w.targetHandle === handle);

describe('datapath nodes', () => {
	it('never deletes components of the reference design', () => {
		const project = createInitialProject();
		const next = transforms.applyDatapathNodeChanges(project, [{ type: 'remove', id: 'alu' }]);
		expect(next).toBe(project);
	});

	it('selects the component it adds and nothing else', () => {
		const project = createInitialProject();
		const selected = { ...project, datapathNodes: project.datapathNodes.map((n) => ({ ...n, selected: true })) };
		const { project: next, id } = transforms.addDatapathNode(selected, 'mux', { x: 0, y: 0 });
		expect(next.datapathNodes.filter((n) => n.selected).map((n) => n.id)).toEqual([id]);
	});

	it('deletes added components together with their wires', () => {
		const { project, id } = transforms.addDatapathNode(createInitialProject(), 'not', { x: 0, y: 0 }, 'not-1');
		const connected = transforms.connectDatapath(project, connection('and', 'out', id, 'in'));
		expect(connected.datapathWires).toHaveLength(project.datapathWires.length + 1);
		const next = transforms.applyDatapathNodeChanges(connected, [{ type: 'remove', id }]);
		expect(next.datapathNodes.some((n) => n.id === id)).toBe(false);
		expect(next.datapathWires).toHaveLength(project.datapathWires.length);
	});
});

describe('connections', () => {
	const project = createInitialProject();

	it('only joins an output to an input', () => {
		expect(transforms.canConnectDatapath(project, connection('alu', 'result', 'aluOut', 'out'))).toBe(false);
		expect(transforms.canConnectDatapath(project, connection('alu', 'a', 'aluOut', 'in'))).toBe(false);
		expect(transforms.canConnectDatapath(project, connection('alu', 'alu', 'aluOut', 'in'))).toBe(false);
	});

	it('rejects duplicated wires and full inputs', () => {
		expect(transforms.canConnectDatapath(project, connection('alu', 'result', 'aluOut', 'in'))).toBe(false);
		expect(transforms.canConnectDatapath(project, connection('registerA', 'out', 'aluOut', 'in'))).toBe(false);
	});

	it('gives new wires the width of their source', () => {
		const { project: withMux, id } = transforms.addDatapathNode(project, 'mux', { x: 0, y: 0 }, 'mux-new');
		const next = transforms.connectDatapath(withMux, connection('alu', 'result', id, 'in-0'), [{ x: 5, y: 5 }]);
		const wire = next.datapathWires.at(-1);
		expect(wire?.data?.bits).toBe(32);
		expect(wire?.data?.points).toEqual([expect.objectContaining({ x: 5, y: 5, active: true })]);
	});

	it('sizes a control signal to the select input it drives', () => {
		const { project: withSignal, signal } = transforms.addCustomSignal(project, 'Sel', 1, 'signal-sel');
		const { project: withMux, id } = transforms.addDatapathNode(withSignal, 'mux', { x: 0, y: 0 }, 'mux-new');
		const wide = transforms.setMuxInputCount(withMux, id, 4);
		const next = transforms.connectDatapath(wide, connection('control', signal.id, id, 'select'));
		expect(signalBits(next, signal.id)).toBe(2);
		expect(next.table.rows.every((row) => !row[signal.id] || row[signal.id]?.length === 2)).toBe(true);
	});
});

describe('multiplexers', () => {
	it('resizes the signal that drives the select input', () => {
		const project = createInitialProject();
		const next = transforms.setMuxInputCount(project, 'mux1', 3);
		expect(signalBits(next, 'IorD')).toBe(2);
		expect(wiresInto(next, 'mux1', 'select')[0]?.data?.bits).toBe(2);
		expect(getColumns(next.signals)).toHaveLength(getColumns(project.signals).length + 1);
		expect(next.table.rows[0]?.IorD).toEqual(['0', '0']);
	});

	it('removes the wires of inputs that disappear', () => {
		const project = createInitialProject();
		expect(wiresInto(project, 'mux5', 'in-3')).toHaveLength(1);
		const next = transforms.setMuxInputCount(project, 'mux5', 3);
		expect(wiresInto(next, 'mux5', 'in-3')).toHaveLength(0);
		expect(signalBits(next, 'ALUSrcB')).toBe(2);
	});

	it('clamps the number of inputs', () => {
		const project = createInitialProject();
		const node = (p: ProjectData) => p.datapathNodes.find((n) => n.id === 'mux1');
		expect(node(transforms.setMuxInputCount(project, 'mux1', 1))?.data).toEqual({ inputCount: 2 });
		expect(transforms.setMuxInputCount(project, 'mux1', 2)).toBe(project);
		expect(node(transforms.setMuxInputCount(project, 'mux1', 99))?.data).toEqual({ inputCount: 16 });
	});
});

describe('component properties', () => {
	it('updates constants and the width of their wires', () => {
		const project = createInitialProject();
		const next = transforms.updateConstant(project, 'four', { value: 8, bits: 16 });
		expect(next.datapathNodes.find((n) => n.id === 'four')?.data).toEqual({ value: 8, bits: 16 });
		expect(next.datapathWires.find((w) => w.source === 'four')?.data?.bits).toBe(16);
	});

	it('flips gates', () => {
		const project = createInitialProject();
		const flipped = (p: ProjectData) => p.datapathNodes.find((n) => n.id === 'and')?.data;
		const before = flipped(project);
		expect(flipped(transforms.toggleGateOrientation(project, 'and'))).toEqual({
			...before,
			flipped: !(before as { flipped: boolean }).flipped,
		});
	});

	it('turns multiplexers, gates and constants around their center', () => {
		const { project: added } = transforms.addDatapathNode(createInitialProject(), 'mux', { x: 100, y: 100 });
		const mux = added.datapathNodes.at(-1)!;
		const turned = transforms.rotateNode(added, mux.id);
		const after = turned.datapathNodes.at(-1)!;
		// 60 × 120 becomes 120 × 60 with the same center (130, 160).
		expect(after.data).toMatchObject({ rotation: 90 });
		expect(after.position).toEqual({ x: 70, y: 130 });
		let full = turned;
		for (let i = 0; i < 3; i++) full = transforms.rotateNode(full, mux.id);
		expect(full.datapathNodes.at(-1)).toMatchObject({ position: mux.position, data: { rotation: 0 } });
		// Only the types in the palette turn.
		expect(transforms.rotateNode(added, 'alu')).toBe(added);
	});

	it('keeps the rotation of a constant when its value changes', () => {
		const { project: added } = transforms.addDatapathNode(createInitialProject(), 'constant', { x: 0, y: 0 });
		const id = added.datapathNodes.at(-1)!.id;
		const changed = transforms.updateConstant(transforms.rotateNode(added, id), id, { value: 3 });
		expect(changed.datapathNodes.at(-1)!.data).toMatchObject({ value: 3, rotation: 90 });
	});

	it('removes the write enable wire when the input is disabled', () => {
		const project = createInitialProject();
		const enabled = transforms.setWriteEnable(project, 'registerA', true);
		const wired = transforms.connectDatapath(enabled, connection('and', 'out', 'registerA', 'write'));
		expect(wiresInto(wired, 'registerA', 'write')).toHaveLength(1);
		const disabled = transforms.setWriteEnable(wired, 'registerA', false);
		expect(wiresInto(disabled, 'registerA', 'write')).toHaveLength(0);
		expect(transforms.setWriteEnable(project, 'pc', true)).toBe(project);
	});

	it('limits a wire to the width of its source', () => {
		const project = createInitialProject();
		const wire = project.datapathWires.find((w) => w.source === 'alu' && w.target === 'aluOut')!;
		const narrowed = transforms.setWireBits(project, wire.id, 8);
		expect(narrowed.datapathWires.find((w) => w.id === wire.id)?.data?.bits).toBe(8);
		const widened = transforms.setWireBits(project, wire.id, 40);
		expect(widened).toBe(project);
	});
});

describe('control signals', () => {
	it('adds a column per bit of a custom signal and removes it with its wires', () => {
		const project = createInitialProject();
		const { project: added, signal } = transforms.addCustomSignal(project, 'ExtOp', 2, 'signal-ext');
		expect(getColumns(added.signals)).toHaveLength(getColumns(project.signals).length + 2);

		const { project: withMux, id } = transforms.addDatapathNode(added, 'mux', { x: 0, y: 0 }, 'mux-new');
		const wired = transforms.connectDatapath(withMux, connection('control', signal.id, id, 'select'));
		const edited = transforms.setTableCell(wired, 0, signal.id, 0, '1');
		expect(edited.table.rows[0]?.[signal.id]).toEqual(['1']);

		const removed = transforms.removeSignal(edited, signal.id);
		expect(removed.signals).toEqual(project.signals);
		expect(removed.datapathWires.some((w) => w.sourceHandle === signal.id)).toBe(false);
		expect(removed.table.rows.some((row) => signal.id in row)).toBe(false);
	});

	it('renames only custom signals and ignores empty names', () => {
		const { project, signal } = transforms.addCustomSignal(createInitialProject(), 'Old', 1, 'signal-x');
		const renamed = transforms.renameSignal(project, signal.id, '  New ');
		expect(renamed.signals.find((s) => s.id === signal.id)?.name).toBe('New');
		expect(transforms.renameSignal(project, signal.id, '   ')).toBe(project);
		expect(transforms.renameSignal(project, 'ALUOp', 'Other').signals).toEqual(project.signals);
		expect(transforms.removeSignal(project, 'ALUOp')).toBe(project);
	});

	it('updates the wires of a signal when its width changes', () => {
		const project = createInitialProject();
		const next = transforms.resizeSignal(project, 'ALUOp', 3);
		expect(next.datapathWires.find((w) => w.sourceHandle === 'ALUOp')?.data?.bits).toBe(3);
		expect(transforms.resizeSignal(project, 'ALUOp', 2)).toBe(project);
	});

	it('does not overwrite the reference values', () => {
		const project = createInitialProject();
		expect(transforms.setTableCell(project, 0, 'PCWrite', 0, '0')).toBe(project);
	});
});

describe('state diagram', () => {
	it('adds a row to the truth table for every new state', () => {
		const project = createInitialProject();
		const { project: next, id } = transforms.addState(project, { x: 0, y: 0 }, 'state-new');
		expect(next.stateNodes.at(-1)).toMatchObject({ id, data: { index: 10 } });
		expect(next.table.rows).toHaveLength(11);
	});

	it('renumbers the states and the table when a state is deleted', () => {
		const base = createInitialProject();
		const { project: one } = transforms.addState(base, { x: 0, y: 0 }, 'state-a');
		const { project: two } = transforms.addState(one, { x: 0, y: 0 }, 'state-b');
		const marked = transforms.setTableCell(two, 11, 'PCWrite', 0, '1');
		const next = transforms.applyStateNodeChanges(marked, [{ type: 'remove', id: 'state-a' }]);
		expect(next.stateNodes.find((n) => n.id === 'state-b')?.data.index).toBe(10);
		expect(next.table.rows).toHaveLength(11);
		expect(next.table.rows[10]?.PCWrite).toEqual(['1']);
	});

	it('protects the reference states', () => {
		const project = createInitialProject();
		expect(transforms.applyStateNodeChanges(project, [{ type: 'remove', id: 'state-3' }])).toBe(project);
	});

	it('connects states once and tracks predecessors', () => {
		const { project } = transforms.addState(createInitialProject(), { x: 0, y: 0 }, 'state-new');
		const link = connection('state-9', 'out', 'state-new', 'in');
		const next = transforms.connectStates(project, link);
		expect(transforms.canConnectStates(next, link)).toBe(false);
		expect(transforms.connectStates(next, link)).toBe(next);
		expect(transforms.predecessorIndices(next, 10)).toEqual([9]);
		expect(transforms.predecessorIndices(next, 0).sort((a, b) => a - b)).toEqual([4, 5, 7, 8, 9]);
	});

	it('rejects a state connected to itself', () => {
		const project = createInitialProject();
		expect(transforms.canConnectStates(project, connection('state-1', 'out', 'state-1', 'in'))).toBe(false);
	});
});
