import type { Node } from '@xyflow/react';

export type StateNodeData = {
	/** Number of the state; it is also its row in the truth table. */
	index: number;
};

export type StateNode = Node<StateNodeData, 'state'>;

export const STATE_NODE_WIDTH = 140;
/** Height of one line of outputs inside a state, in px (see state-node.css). */
export const STATE_LINE_HEIGHT = 15;
/** Space above and below the outputs, so the text does not touch the outline. */
const STATE_PADDING = 18;

/** Height of a state: enough for its outputs (at least one line), rounded up to the 10 px grid. */
export function stateNodeHeight(outputCount: number): number {
	return Math.ceil((2 * STATE_PADDING + Math.max(1, outputCount) * STATE_LINE_HEIGHT) / 10) * 10;
}
