import { describe, expect, it } from 'vitest';
import { classifyFlowChanges, createHistory, EMPTY_HISTORY, HISTORY_LIMIT, type HistoryStacks } from './history';
import { createInitialProject } from './initialProject';
import type { ProjectData } from './types';

/** Distinct project objects, compared by identity. */
const versions = Array.from({ length: HISTORY_LIMIT + 10 }, () => createInitialProject());
const version = (n: number): ProjectData => versions[n]!;

function clock() {
	let time = 0;
	return { now: () => time, advance: (ms: number) => (time += ms) };
}

describe('undo history', () => {
	it('records the project before each change and clears the redo stack', () => {
		const history = createHistory(clock().now);
		let stacks: HistoryStacks = EMPTY_HISTORY;
		stacks = history.record(stacks, version(0), { action: 'add' });
		stacks = history.record(stacks, version(1), { action: 'move' });
		expect(stacks.past.map((entry) => entry.action)).toEqual(['add', 'move']);

		const undone = history.undo(stacks, version(2))!;
		expect(undone.project).toBe(stacks.past[1]!.project);
		expect(undone.stacks.future[0]!.project).toBe(version(2));

		const redone = history.redo(undone.stacks, undone.project)!;
		expect(redone.project).toBe(version(2));
		expect(redone.stacks.past).toHaveLength(2);

		const changed = history.record(undone.stacks, undone.project, { action: 'edit' });
		expect(changed.future).toEqual([]);
	});

	it('returns null when there is nothing to undo or redo', () => {
		const history = createHistory();
		expect(history.undo(EMPTY_HISTORY, version(0))).toBeNull();
		expect(history.redo(EMPTY_HISTORY, version(0))).toBeNull();
	});

	it('merges quick changes with the same key into one step', () => {
		const time = clock();
		const history = createHistory(time.now);
		let stacks: HistoryStacks = EMPTY_HISTORY;
		stacks = history.record(stacks, version(0), { action: 'signals', key: 'rename:a' });
		time.advance(300);
		stacks = history.record(stacks, version(1), { action: 'signals', key: 'rename:a' });
		expect(stacks.past).toHaveLength(1);
		expect(stacks.past[0]!.project).toBe(version(0));

		time.advance(2000);
		stacks = history.record(stacks, version(2), { action: 'signals', key: 'rename:a' });
		stacks = history.record(stacks, version(3), { action: 'signals', key: 'rename:b' });
		expect(stacks.past).toHaveLength(3);
	});

	it('records a gesture as a single step', () => {
		const history = createHistory(clock().now);
		let stacks: HistoryStacks = EMPTY_HISTORY;
		history.beginGesture();
		for (let i = 0; i < 5; i++) stacks = history.record(stacks, version(i), { action: 'move' });
		history.endGesture();
		expect(stacks.past).toHaveLength(1);
		expect(stacks.past[0]!.project).toBe(version(0));
	});

	it(`keeps the last ${HISTORY_LIMIT} steps`, () => {
		const history = createHistory(clock().now);
		let stacks: HistoryStacks = EMPTY_HISTORY;
		for (let i = 0; i < HISTORY_LIMIT + 10; i++) stacks = history.record(stacks, version(i), { action: 'edit' });
		expect(stacks.past).toHaveLength(HISTORY_LIMIT);
		expect(stacks.past[0]!.project).toBe(version(10));
	});
});

describe('classifyFlowChanges', () => {
	it('ignores selection and measured sizes', () => {
		expect(classifyFlowChanges([{ type: 'select' }, { type: 'dimensions' }], 'nodes')).toBeNull();
	});

	it('names the change', () => {
		expect(classifyFlowChanges([{ type: 'select' }, { type: 'remove' }], 'nodes')).toBe('delete');
		expect(classifyFlowChanges([{ type: 'position' }], 'nodes')).toBe('move');
		expect(classifyFlowChanges([{ type: 'replace' }], 'edges')).toBe('bend');
	});
});
