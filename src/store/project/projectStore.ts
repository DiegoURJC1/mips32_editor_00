import type { Connection, EdgeChange, NodeChange, XYPosition } from '@xyflow/react';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { BitValue } from '@/domain/truthTable';
import type { DatapathPaletteItem } from '@/features/datapath/model/factory';
import type { ConstantNodeData, DatapathNode } from '@/features/datapath/model/types';
import type { StateNode } from '@/features/state-diagram/model/types';
import type { WireList } from '@/flow/diagram';
import type { Rect } from '@/flow/wire/bendSelection';
import type { WireEdge } from '@/flow/wire/types';
import { classifyFlowChanges, createHistory, EMPTY_HISTORY, type HistoryStacks, type RecordOptions } from './history';
import { createInitialProject } from './initialProject';
import { isProjectData, sanitizeProject } from './serialization';
import { migrateProject } from './migrations';
import * as transforms from './transforms';
import { PROJECT_VERSION, type ProjectData } from './types';

export interface ProjectActions {
	onDatapathNodesChange: (changes: NodeChange<DatapathNode>[]) => void;
	onDatapathWiresChange: (changes: EdgeChange<WireEdge>[]) => void;
	connectDatapath: (connection: Connection, points?: readonly XYPosition[]) => void;
	addDatapathNode: (item: DatapathPaletteItem, position: XYPosition) => string;
	setMuxInputCount: (muxId: string, count: number) => void;
	updateConstant: (nodeId: string, patch: Partial<ConstantNodeData>) => void;
	toggleGateOrientation: (nodeId: string) => void;
	rotateNode: (nodeId: string) => void;
	setWriteEnable: (nodeId: string, enabled: boolean) => void;
	setWireBits: (wireId: string, bits: number) => void;

	addCustomSignal: (name: string, bits: number) => string;
	renameSignal: (signalId: string, name: string) => void;
	resizeSignal: (signalId: string, bits: number) => void;
	removeSignal: (signalId: string) => void;
	setTableCell: (rowIndex: number, signalId: string, bitIndex: number, value: BitValue) => void;

	onStateNodesChange: (changes: NodeChange<StateNode>[]) => void;
	onStateWiresChange: (changes: EdgeChange<WireEdge>[]) => void;
	connectStates: (connection: Connection, points?: readonly XYPosition[]) => void;
	addState: (position: XYPosition) => string;

	/** Selects the bends inside a selection box (flow coordinates), or clears them with null. */
	selectBends: (list: WireList, rect: Rect | null) => void;
	toggleBend: (list: WireList, wireId: string, pointId: string) => void;

	loadProject: (project: ProjectData) => void;
	resetProject: () => void;

	undo: () => void;
	redo: () => void;
	/** Changes between these calls (a drag) are undone as one step. */
	beginGesture: () => void;
	endGesture: () => void;
}

export type ProjectStore = ProjectData & HistoryStacks & ProjectActions;

export const PROJECT_STORAGE_KEY = 'mips32-editor:project';

/** Picks the data fields of the store (without actions). */
export function selectProjectData(state: ProjectStore): ProjectData {
	const { datapathNodes, datapathWires, stateNodes, stateWires, signals, table } = state;
	return { datapathNodes, datapathWires, stateNodes, stateWires, signals, table };
}

export const useProjectStore = create<ProjectStore>()(
	persist(
		(set, get) => {
			const history = createHistory();

			/**
			 * Stores a new version of the project. With `record`, the previous version goes to the
			 * undo history; without it (selection, measured sizes) the history is left as it is.
			 */
			const commit = (current: ProjectData, next: ProjectData, record: RecordOptions | null) => {
				if (next === current) return;
				if (!record) return set(next);
				const { past, future } = get();
				set({ ...next, ...history.record({ past, future }, current, record) });
			};

			/** Runs a pure transform over the current project and stores the result. */
			const apply = (transform: (project: ProjectData) => ProjectData, record: RecordOptions | null) => {
				const current = selectProjectData(get());
				commit(current, transform(current), record);
			};

			/** History step for React Flow changes. Removals of nodes and their wires arrive in two calls. */
			const flowRecord = (changes: ReadonlyArray<NodeChange | EdgeChange>, kind: 'nodes' | 'edges') => {
				const action = classifyFlowChanges(changes, kind);
				if (!action) return null;
				if (action === 'delete') return { action, key: 'delete', window: 100 };
				const ids = changes.map((change) => ('id' in change ? change.id : '')).join(',');
				return { action, key: `${action}:${ids}` };
			};

			const restore = (step: ReturnType<typeof history.undo>) => {
				if (step) set({ ...step.project, ...step.stacks });
			};

			return {
				...createInitialProject(),
				...EMPTY_HISTORY,

				onDatapathNodesChange: (changes) =>
					apply((p) => transforms.applyDatapathNodeChanges(p, changes), flowRecord(changes, 'nodes')),
				onDatapathWiresChange: (changes) =>
					apply((p) => transforms.applyDatapathWireChanges(p, changes), flowRecord(changes, 'edges')),
				connectDatapath: (connection, points) =>
					apply((p) => transforms.connectDatapath(p, connection, points), { action: 'connect' }),
				addDatapathNode: (item, position) => {
					const current = selectProjectData(get());
					const { project, id } = transforms.addDatapathNode(current, item, position);
					commit(current, project, { action: 'add' });
					return id;
				},
				setMuxInputCount: (muxId, count) =>
					apply((p) => transforms.setMuxInputCount(p, muxId, count), { action: 'edit' }),
				updateConstant: (nodeId, patch) =>
					apply((p) => transforms.updateConstant(p, nodeId, patch), {
						action: 'edit',
						key: `constant:${nodeId}`,
					}),
				toggleGateOrientation: (nodeId) =>
					apply((p) => transforms.toggleGateOrientation(p, nodeId), { action: 'edit' }),
				rotateNode: (nodeId) => apply((p) => transforms.rotateNode(p, nodeId), { action: 'edit' }),
				setWriteEnable: (nodeId, enabled) =>
					apply((p) => transforms.setWriteEnable(p, nodeId, enabled), { action: 'edit' }),
				setWireBits: (wireId, bits) =>
					apply((p) => transforms.setWireBits(p, wireId, bits), {
						action: 'edit',
						key: `wire-bits:${wireId}`,
					}),

				addCustomSignal: (name, bits) => {
					const current = selectProjectData(get());
					const { project, signal } = transforms.addCustomSignal(current, name, bits);
					commit(current, project, { action: 'signals' });
					return signal.id;
				},
				renameSignal: (signalId, name) =>
					apply((p) => transforms.renameSignal(p, signalId, name), {
						action: 'signals',
						key: `rename:${signalId}`,
					}),
				resizeSignal: (signalId, bits) =>
					apply((p) => transforms.resizeSignal(p, signalId, bits), {
						action: 'signals',
						key: `resize:${signalId}`,
					}),
				removeSignal: (signalId) => apply((p) => transforms.removeSignal(p, signalId), { action: 'signals' }),
				setTableCell: (rowIndex, signalId, bitIndex, value) =>
					apply((p) => transforms.setTableCell(p, rowIndex, signalId, bitIndex, value), { action: 'table' }),

				onStateNodesChange: (changes) =>
					apply((p) => transforms.applyStateNodeChanges(p, changes), flowRecord(changes, 'nodes')),
				onStateWiresChange: (changes) =>
					apply((p) => transforms.applyStateWireChanges(p, changes), flowRecord(changes, 'edges')),
				connectStates: (connection, points) =>
					apply((p) => transforms.connectStates(p, connection, points), { action: 'connect' }),
				addState: (position) => {
					const current = selectProjectData(get());
					const { project, id } = transforms.addState(current, position);
					commit(current, project, { action: 'add' });
					return id;
				},

				selectBends: (list, rect) => apply((p) => transforms.selectBends(p, list, rect), null),
				toggleBend: (list, wireId, pointId) =>
					apply((p) => transforms.toggleBendSelection(p, list, wireId, pointId), null),

				loadProject: (project) => apply(() => sanitizeProject(project), { action: 'load' }),
				resetProject: () => apply(() => createInitialProject(), { action: 'reset' }),

				undo: () => restore(history.undo(get(), selectProjectData(get()))),
				redo: () => restore(history.redo(get(), selectProjectData(get()))),
				beginGesture: () => history.beginGesture(),
				endGesture: () => history.endGesture(),
			};
		},
		{
			name: PROJECT_STORAGE_KEY,
			version: PROJECT_VERSION,
			storage: createJSONStorage(() => localStorage),
			partialize: (state) => sanitizeProject(selectProjectData(state)),
			// Version 1 stored the same data; the layout is brought up to date when it is loaded.
			migrate: (persisted) => persisted,
			// Ignore stored data that does not match the current format.
			merge: (persisted, current) =>
				isProjectData(persisted) ? { ...current, ...migrateProject(persisted) } : current,
		},
	),
);
