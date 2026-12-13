import { describe, expect, it } from 'vitest';
import { useProjectStore } from './projectStore';

const store = () => useProjectStore.getState();
const nodeIds = () => store().datapathNodes.map((node) => node.id);

describe('project store history', () => {
	it('undoes and redoes added components', () => {
		const before = nodeIds();
		const id = store().addDatapathNode('xor', { x: 0, y: 0 });
		expect(nodeIds()).toContain(id);

		store().undo();
		expect(nodeIds()).toEqual(before);
		store().redo();
		expect(nodeIds()).toContain(id);
	});

	it('does not record selection changes', () => {
		store().onDatapathNodesChange([{ type: 'select', id: 'alu', selected: true }]);
		expect(store().past).toHaveLength(0);
	});

	it('undoes a whole drag in one step', () => {
		const start = store().datapathNodes.find((node) => node.id === 'alu')!.position;
		store().beginGesture();
		for (const x of [10, 20, 30]) {
			store().onDatapathNodesChange([{ type: 'position', id: 'alu', position: { x, y: 0 }, dragging: true }]);
		}
		store().endGesture();
		expect(store().past).toHaveLength(1);

		store().undo();
		expect(store().datapathNodes.find((node) => node.id === 'alu')!.position).toEqual(start);
	});

	it('undoes changes that span views, such as multiplexer inputs and table columns', () => {
		// IorD drives the select input of mux1; a third input widens it to 2 bits.
		const iorDBits = () => store().signals.find((signal) => signal.id === 'IorD')?.bits;
		store().setMuxInputCount('mux1', 3);
		expect(iorDBits()).toBe(2);
		store().undo();
		expect(iorDBits()).toBe(1);
	});

	it('can undo a project reset', () => {
		const id = store().addState({ x: 0, y: 0 });
		store().resetProject();
		expect(store().stateNodes.some((node) => node.id === id)).toBe(false);
		store().undo();
		expect(store().stateNodes.some((node) => node.id === id)).toBe(true);
	});
});
