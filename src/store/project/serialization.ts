import { isValidBitWidth } from '@/domain/bits';
import { isBitValue, type SignalValues, type TruthTable } from '@/domain/truthTable';
import type { ControlSignal } from '@/domain/controlSignals';
import { BLOCKS } from '@/features/datapath/model/blocks';
import { isRotation } from '@/features/datapath/model/rotation';
import { isGateKind, type DatapathNode } from '@/features/datapath/model/types';
import type { StateNode } from '@/features/state-diagram/model/types';
import type { WireEdge } from '@/flow/wire/types';
import { migrateProject } from './migrations';
import { OLDEST_PROJECT_VERSION, PROJECT_FORMAT, PROJECT_VERSION, type ProjectData, type ProjectFile } from './types';

/** Keeps only the persistent properties of a node (drops selection, measurements, ...). */
function cleanNode<
	N extends { id: string; type?: string; position: { x: number; y: number }; data: unknown; deletable?: boolean },
>(node: N): N {
	const { id, type, position, data, deletable } = node;
	return {
		id,
		type,
		position: { x: position.x, y: position.y },
		data,
		...(deletable === false ? { deletable } : {}),
	} as N;
}

function cleanWire(wire: WireEdge): WireEdge {
	const { id, type, source, sourceHandle, target, targetHandle, data } = wire;
	return {
		id,
		type,
		source,
		sourceHandle,
		target,
		targetHandle,
		data: {
			points: (data?.points ?? [])
				.filter((p) => p.active !== false)
				.map(({ id: pointId, x, y }) => ({ id: pointId, x, y, active: true })),
			...(data?.bits !== undefined ? { bits: data.bits } : {}),
		},
	};
}

/** Returns a copy of the project without any transient UI state. */
export function sanitizeProject(project: ProjectData): ProjectData {
	return {
		datapathNodes: project.datapathNodes.map(cleanNode),
		datapathWires: project.datapathWires.map(cleanWire),
		stateNodes: project.stateNodes.map(cleanNode),
		stateWires: project.stateWires.map(cleanWire),
		signals: project.signals.map((s) => ({ ...s })),
		table: {
			rows: project.table.rows.map((r) => ({ ...r })),
			reference: project.table.reference.map((r) => ({ ...r })),
		},
	};
}

export function serializeProject(project: ProjectData): string {
	const file: ProjectFile = { format: PROJECT_FORMAT, version: PROJECT_VERSION, project: sanitizeProject(project) };
	return JSON.stringify(file, null, '\t');
}

// --- Validation ------------------------------------------------------------------------

const isObject = (value: unknown): value is Record<string, unknown> =>
	typeof value === 'object' && value !== null && !Array.isArray(value);
const isString = (value: unknown): value is string => typeof value === 'string';
const isFiniteNumber = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value);
const isPosition = (value: unknown) => isObject(value) && isFiniteNumber(value.x) && isFiniteNumber(value.y);

function isDatapathNode(value: unknown): value is DatapathNode {
	if (!isObject(value) || !isString(value.id) || !isPosition(value.position) || !isObject(value.data)) return false;
	const data = value.data;
	if (data.rotation !== undefined && !isRotation(data.rotation)) return false;
	switch (value.type) {
		case 'block':
			return isString(data.block) && data.block in BLOCKS;
		case 'alu':
		case 'controlUnit':
			return true;
		case 'mux':
			return Number.isInteger(data.inputCount) && (data.inputCount as number) >= 2;
		case 'gate':
			return isGateKind(data.gate) && typeof data.flipped === 'boolean';
		case 'constant':
			return isFiniteNumber(data.value) && isValidBitWidth(data.bits);
		default:
			return false;
	}
}

function isStateNode(value: unknown): value is StateNode {
	return (
		isObject(value) &&
		isString(value.id) &&
		value.type === 'state' &&
		isPosition(value.position) &&
		isObject(value.data) &&
		Number.isInteger(value.data.index)
	);
}

function isWire(value: unknown): value is WireEdge {
	if (!isObject(value) || !isString(value.id) || !isString(value.source) || !isString(value.target)) return false;
	if (value.type !== 'wire' || !isObject(value.data) || !Array.isArray(value.data.points)) return false;
	return value.data.points.every((p) => isObject(p) && isString(p.id) && isFiniteNumber(p.x) && isFiniteNumber(p.y));
}

function isSignal(value: unknown): value is ControlSignal {
	return (
		isObject(value) &&
		isString(value.id) &&
		isValidBitWidth(value.bits) &&
		(value.side === 'left' || value.side === 'right') &&
		typeof value.builtIn === 'boolean' &&
		(value.name === undefined || isString(value.name))
	);
}

function isSignalValues(value: unknown): value is SignalValues {
	return isObject(value) && Object.values(value).every((bits) => Array.isArray(bits) && bits.every(isBitValue));
}

function isTable(value: unknown): value is TruthTable {
	return (
		isObject(value) &&
		Array.isArray(value.rows) &&
		value.rows.every(isSignalValues) &&
		Array.isArray(value.reference) &&
		value.reference.every(isSignalValues)
	);
}

export function isProjectData(value: unknown): value is ProjectData {
	if (!isObject(value)) return false;
	const { datapathNodes, datapathWires, stateNodes, stateWires, signals, table } = value;
	if (!Array.isArray(datapathNodes) || !datapathNodes.every(isDatapathNode)) return false;
	if (!Array.isArray(stateNodes) || !stateNodes.every(isStateNode)) return false;
	if (!Array.isArray(datapathWires) || !datapathWires.every(isWire)) return false;
	if (!Array.isArray(stateWires) || !stateWires.every(isWire)) return false;
	if (!Array.isArray(signals) || !signals.every(isSignal)) return false;
	if (!isTable(table) || table.rows.length !== stateNodes.length) return false;
	// State indices must be exactly 0..n-1 so they match the table rows.
	const indices = stateNodes.map((node) => node.data.index).sort((a, b) => a - b);
	return indices.every((index, i) => index === i);
}

/** Parses an exported project file, returning null if it is not valid. */
export function parseProjectFile(json: string): ProjectData | null {
	try {
		const file: unknown = JSON.parse(json);
		if (!isObject(file) || file.format !== PROJECT_FORMAT) return null;
		const { version } = file;
		if (typeof version !== 'number' || version < OLDEST_PROJECT_VERSION || version > PROJECT_VERSION) return null;
		return isProjectData(file.project) ? migrateProject(sanitizeProject(file.project)) : null;
	} catch {
		return null;
	}
}
