import type { NodeTypes } from '@xyflow/react';
import {
	AluNodeView,
	BlockNodeView,
	ConstantNodeView,
	ControlUnitNodeView,
	GateNodeView,
	MuxNodeView,
} from './DatapathNodes';

/** React Flow node registry of the datapath. */
export const datapathNodeTypes: NodeTypes = {
	block: BlockNodeView,
	alu: AluNodeView,
	controlUnit: ControlUnitNodeView,
	mux: MuxNodeView,
	gate: GateNodeView,
	constant: ConstantNodeView,
};
