import { describe, expect, it } from 'vitest';
import { createInitialProject } from './initialProject';
import { isProjectData, parseProjectFile, sanitizeProject, serializeProject } from './serialization';
import { addDatapathNode, addState } from './transforms';
import { PROJECT_FORMAT, PROJECT_VERSION } from './types';
import type { WireEdge } from '@/flow/wire/types';

describe('project files', () => {
	it('survive a round trip', () => {
		const project = createInitialProject();
		expect(parseProjectFile(serializeProject(project))).toEqual(sanitizeProject(project));
	});

	it('are indented with tabs and tagged with their format', () => {
		const json = serializeProject(createInitialProject());
		expect(json).toContain('\n\t"format"');
		expect(JSON.parse(json)).toMatchObject({ format: PROJECT_FORMAT, version: PROJECT_VERSION });
	});

	it('drop transient UI state', () => {
		const project = createInitialProject();
		const [first, ...rest] = project.datapathNodes;
		const [wire, ...otherWires] = project.datapathWires;
		const dirty = {
			...project,
			datapathNodes: [{ ...first!, selected: true, measured: { width: 1, height: 1 }, dragging: true }, ...rest],
			datapathWires: [
				{
					...wire!,
					selected: true,
					data: { ...wire!.data!, points: [...wire!.data!.points, { id: 'mid', x: 0, y: 0, active: false }] },
				},
				...otherWires,
			],
		};
		const clean = sanitizeProject(dirty);
		expect(clean.datapathNodes[0]).not.toHaveProperty('selected');
		expect(clean.datapathNodes[0]).not.toHaveProperty('measured');
		expect(clean.datapathWires[0]).not.toHaveProperty('selected');
		expect(clean.datapathWires[0]?.data?.points).toEqual(wire!.data!.points);
	});

	it('reject other files', () => {
		expect(parseProjectFile('not json')).toBeNull();
		expect(parseProjectFile('{}')).toBeNull();
		expect(parseProjectFile(JSON.stringify({ format: PROJECT_FORMAT, version: 99, project: {} }))).toBeNull();
		expect(
			parseProjectFile(JSON.stringify({ format: PROJECT_FORMAT, version: PROJECT_VERSION, project: { a: 1 } })),
		).toBeNull();
	});
});

describe('isProjectData', () => {
	it('accepts every kind of logic gate', () => {
		let project = createInitialProject();
		for (const gate of ['nand', 'nor', 'xor', 'xnor'] as const) {
			project = addDatapathNode(project, gate, { x: 0, y: 0 }).project;
		}
		expect(isProjectData(project)).toBe(true);
		const unknown = {
			...project,
			datapathNodes: [
				...project.datapathNodes,
				{ id: 'g', type: 'gate', position: { x: 0, y: 0 }, data: { gate: 'nope', flipped: false } },
			],
		};
		expect(isProjectData(unknown)).toBe(false);
	});

	it('accepts the reference design and edited projects', () => {
		expect(isProjectData(createInitialProject())).toBe(true);
		expect(isProjectData(addState(createInitialProject(), { x: 0, y: 0 }).project)).toBe(true);
	});

	it('requires one table row per state', () => {
		const project = createInitialProject();
		expect(isProjectData({ ...project, table: { ...project.table, rows: project.table.rows.slice(1) } })).toBe(
			false,
		);
	});

	it('requires contiguous state numbers', () => {
		const project = createInitialProject();
		const stateNodes = project.stateNodes.map((node, i) => (i === 0 ? { ...node, data: { index: 42 } } : node));
		expect(isProjectData({ ...project, stateNodes })).toBe(false);
	});

	it('rejects invalid cells and widths', () => {
		const project = createInitialProject();
		const rows = [{ PCWrite: ['2'] }, ...project.table.rows.slice(1)];
		expect(isProjectData({ ...project, table: { ...project.table, rows } })).toBe(false);
		const signals = project.signals.map((s, i) => (i === 0 ? { ...s, bits: 0 } : s));
		expect(isProjectData({ ...project, signals })).toBe(false);
	});
});

describe('projects of version 1', () => {
	const PCWRITE = 'control.PCWrite->or.in-1';
	const v1Bends = [
		[990, 520],
		[730, 520],
		[730, 510],
	];
	const withBends = (wire: WireEdge, bends: number[][]): WireEdge => ({
		...wire,
		data: { ...wire.data, points: bends.map(([x, y], i) => ({ id: `p${i}`, x: x!, y: y! })) },
	});
	const v1File = (bends: number[][]) => {
		const project = createInitialProject();
		project.datapathWires = project.datapathWires.map((wire) =>
			wire.id === PCWRITE ? withBends(wire, bends) : wire,
		);
		return JSON.stringify({ format: PROJECT_FORMAT, version: 1, project });
	};
	const bendsOf = (json: string) =>
		parseProjectFile(json)
			?.datapathWires.find((wire) => wire.id === PCWRITE)
			?.data?.points?.map(({ x, y }) => [x, y]);

	it('get the reference wires redrawn as in the current design', () => {
		const current = createInitialProject().datapathWires.find((wire) => wire.id === PCWRITE);
		expect(bendsOf(v1File(v1Bends))).toEqual(current?.data?.points?.map(({ x, y }) => [x, y]));
		expect(bendsOf(v1File(v1Bends))).not.toEqual(v1Bends);
	});

	it('get reference states moved to their current place', () => {
		const project = createInitialProject();
		project.stateNodes = project.stateNodes.map((node) =>
			node.id === 'state-4' ? { ...node, position: { x: 40, y: 880 } } : node,
		);
		const parsed = parseProjectFile(JSON.stringify({ format: PROJECT_FORMAT, version: 1, project }));
		expect(parsed?.stateNodes.find((node) => node.id === 'state-4')?.position).toEqual({ x: 40, y: 800 });
	});

	it('keep the wires the user changed', () => {
		const edited = [
			[990, 520],
			[700, 520],
		];
		expect(bendsOf(v1File(edited))).toEqual(edited);
	});
});
