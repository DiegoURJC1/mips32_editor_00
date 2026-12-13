import type { NodeTypes } from '@xyflow/react';
import { StateNodeView } from './StateNodeView';

/** React Flow node registry of the state diagram. */
export const stateNodeTypes: NodeTypes = { state: StateNodeView };
