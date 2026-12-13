import type { Node } from '@xyflow/react';
import type { Rotation } from './rotation';

export type { WireData, WireEdge, WirePoint } from '@/flow/wire/types';

/** Kinds of fixed-shape components (registers, memories, ...) drawn by `BlockNode`. */
export type BlockKind =
	| 'pc'
	| 'memory'
	| 'instructionRegister'
	| 'memoryDataRegister'
	| 'registerFile'
	| 'signExtend'
	| 'shiftLeft2'
	| 'jumpShiftLeft2'
	| 'registerA'
	| 'registerB'
	| 'aluControl'
	| 'aluOut';

/** Logic gates, in palette order. NOT has one input; the others have two. */
export const GATE_KINDS = ['and', 'or', 'not', 'nand', 'nor', 'xor', 'xnor'] as const;
export type GateKind = (typeof GATE_KINDS)[number];

export function isGateKind(value: unknown): value is GateKind {
	return (GATE_KINDS as readonly unknown[]).includes(value);
}

export type BlockNodeData = {
	block: BlockKind;
	/** Adds a write enable control input (only for blocks that support it). */
	writeEnable?: boolean;
};
/**
 * Components of the types the user can add can be turned to the right in quarter turns (`rotation`, 0 when absent).
 * The ports and the drawing turn together, around the center of the component.
 */
type Rotatable = { rotation?: Rotation };
export type MuxNodeData = { inputCount: number } & Rotatable;
/** `flipped` gates have their inputs on the right and their output on the left, before turning. */
export type GateNodeData = { gate: GateKind; flipped: boolean } & Rotatable;
export type ConstantNodeData = { value: number; bits: number } & Rotatable;
export type EmptyNodeData = Record<string, never>;

export type BlockNode = Node<BlockNodeData, 'block'>;
export type AluNode = Node<EmptyNodeData, 'alu'>;
export type ControlUnitNode = Node<EmptyNodeData, 'controlUnit'>;
export type MuxNode = Node<MuxNodeData, 'mux'>;
export type GateNode = Node<GateNodeData, 'gate'>;
export type ConstantNode = Node<ConstantNodeData, 'constant'>;

export type DatapathNode = BlockNode | AluNode | ControlUnitNode | MuxNode | GateNode | ConstantNode;
/** Components that can be turned: those of the types in the palette, reference multiplexers included. */
export type RotatableNode = MuxNode | GateNode | ConstantNode;

export function isRotatable(node: DatapathNode): node is RotatableNode {
	return node.type === 'mux' || node.type === 'gate' || node.type === 'constant';
}
export type DatapathNodeType = DatapathNode['type'];

export const CONTROL_UNIT_ID = 'control';

export const MUX_MIN_INPUTS = 2;
export const MUX_MAX_INPUTS = 16;
