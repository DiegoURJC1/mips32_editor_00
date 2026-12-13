import { describe, expect, it } from 'vitest';
import { describeStateOutputs } from '@/domain/stateOutputs';
import { createInitialProject } from '@/store/project/initialProject';
import { predecessorIndices } from '@/store/project/transforms';
import { STATE_NODE_WIDTH, stateNodeHeight } from './types';

describe('reference state diagram', () => {
	const project = createInitialProject();
	const box = (id: string) => {
		const node = project.stateNodes.find((state) => state.id === id)!;
		const index = node.data.index;
		const outputs = describeStateOutputs(project.table, project.signals, index, predecessorIndices(project, index));
		return { ...node.position, width: STATE_NODE_WIDTH, height: stateNodeHeight(outputs.length) };
	};

	it('keeps states and their ports on the 10px grid', () => {
		for (const { id } of project.stateNodes) {
			const { x, y, width, height } = box(id);
			expect([id, x % 10, y % 10, (x + width / 2) % 10, height % 10]).toEqual([id, 0, 0, 0, 0]);
		}
	});

	it('does not overlap states', () => {
		const boxes = project.stateNodes.map(({ id }) => box(id));
		boxes.forEach((a, i) =>
			boxes.slice(i + 1).forEach((b) => {
				const apart =
					a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y;
				expect(apart).toBe(true);
			}),
		);
	});

	it('leaves every state downwards before turning', () => {
		for (const wire of project.stateWires) {
			const first = wire.data?.points?.[0];
			if (!first) continue;
			const { x, y, width, height } = box(wire.source);
			expect(first.x).toBe(x + width / 2);
			expect(first.y).toBeGreaterThan(y + height);
		}
	});
});
