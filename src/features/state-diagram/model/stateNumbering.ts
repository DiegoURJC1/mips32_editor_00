import type { StateNode } from './types';

/**
 * After deleting states, renumbers the remaining ones so that indices stay contiguous
 * (and keep matching the rows of the truth table). Returns the same array when nothing
 * changes.
 */
export function renumberStates(nodes: readonly StateNode[], removedIndices: ReadonlySet<number>): StateNode[] {
	if (removedIndices.size === 0) return [...nodes];
	const removed = [...removedIndices].sort((a, b) => a - b);
	return nodes.map((node) => {
		const shift = removed.filter((index) => index < node.data.index).length;
		return shift === 0 ? node : { ...node, data: { ...node.data, index: node.data.index - shift } };
	});
}

/** Index of the next state to create. */
export function nextStateIndex(nodes: readonly StateNode[]): number {
	return nodes.length;
}
