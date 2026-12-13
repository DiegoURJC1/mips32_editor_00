import { createWire, wireId } from '@/flow/wire/factory';
import type { BlockKind, DatapathNode, WireEdge } from './types';
import { CONTROL_UNIT_ID } from './types';

type Point = [x: number, y: number];

const block = (id: string, kind: BlockKind, x: number, y: number): DatapathNode => ({
	id,
	type: 'block',
	position: { x, y },
	deletable: false,
	data: { block: kind },
});

const mux = (id: string, x: number, y: number, inputCount = 2): DatapathNode => ({
	id,
	type: 'mux',
	position: { x, y },
	data: { inputCount },
});

/** Components of the reference multicycle datapath (Patterson & Hennessy). */
export function createInitialDatapathNodes(): DatapathNode[] {
	return [
		{ id: 'and', type: 'gate', position: { x: 750, y: 450 }, data: { gate: 'and', flipped: true } },
		{ id: 'or', type: 'gate', position: { x: 640, y: 460 }, data: { gate: 'or', flipped: true } },
		block('pc', 'pc', 400, 800),
		block('memory', 'memory', 630, 810),
		block('instructionRegister', 'instructionRegister', 800, 770),
		block('memoryDataRegister', 'memoryDataRegister', 800, 1150),
		block('registerFile', 'registerFile', 1170, 810),
		block('signExtend', 'signExtend', 1210, 1200),
		block('shiftLeft2', 'shiftLeft2', 1400, 1200),
		block('jumpShiftLeft2', 'jumpShiftLeft2', 1750, 600),
		block('registerA', 'registerA', 1400, 850),
		block('registerB', 'registerB', 1400, 930),
		block('aluControl', 'aluControl', 1600, 1200),
		{ id: 'alu', type: 'alu', position: { x: 1700, y: 900 }, deletable: false, data: {} },
		block('aluOut', 'aluOut', 1900, 990),
		{ id: CONTROL_UNIT_ID, type: 'controlUnit', position: { x: 1000, y: 500 }, deletable: false, data: {} },
		{ id: 'four', type: 'constant', position: { x: 1450, y: 1010 }, data: { value: 4, bits: 32 } },
		mux('mux1', 500, 800),
		mux('mux2', 1050, 920),
		mux('mux3', 1050, 1070),
		mux('mux4', 1550, 800),
		mux('mux5', 1550, 950, 4),
		mux('mux6', 2050, 500, 3),
	];
}

function wire(
	source: string,
	sourceHandle: string,
	target: string,
	targetHandle: string,
	bits: number,
	points: Point[] = [],
): WireEdge {
	const ends = { source, sourceHandle, target, targetHandle };
	const id = wireId(ends);
	return createWire(ends, {
		bits,
		points: points.map(([x, y]) => ({ x, y })),
		pointId: (index) => `${id}#${index}`,
	});
}

/**
 * Ports of the control unit are evenly spaced on its ellipse, so most are off the grid: each
 * of its wires first goes to the nearest grid point outside it, and runs on the grid from there.
 */
/** Wires of the reference datapath, with the bits each one carries. */
export function createInitialDatapathWires(): WireEdge[] {
	return [
		wire('control', 'PCWriteCond', 'and', 'in-1', 1, [
			[1030, 510],
			[1030, 500],
		]),
		wire('control', 'PCWrite', 'or', 'in-1', 1, [
			[1000, 540],
			[730, 540],
			[730, 510],
		]),
		wire('control', 'IorD', 'mux1', 'select', 1, [
			[990, 570],
			[530, 570],
		]),
		wire('control', 'MemRead', 'memory', 'memRead', 1, [[660, 610]]),
		wire('control', 'MemWrite', 'memory', 'memWrite', 1, [
			[990, 650],
			[720, 650],
		]),
		wire('control', 'MemtoReg', 'mux3', 'select', 1, [
			[1000, 680],
			[780, 680],
			[780, 1050],
			[1080, 1050],
		]),
		wire('control', 'IRWrite', 'instructionRegister', 'write', 1, [
			[1030, 710],
			[860, 710],
		]),
		wire('control', 'PCSource', 'mux6', 'select', 2, [
			[1130, 510],
			[1130, 490],
			[2080, 490],
		]),
		wire('control', 'ALUOp', 'aluControl', 'aluOp', 2, [
			[1160, 550],
			[1690, 550],
			[1690, 1320],
			[1640, 1320],
		]),
		wire('control', 'ALUSrcB', 'mux5', 'select', 2, [
			[1170, 590],
			[1630, 590],
			[1630, 940],
			[1580, 940],
		]),
		wire('control', 'ALUSrcA', 'mux4', 'select', 1, [
			[1170, 630],
			[1580, 630],
		]),
		wire('control', 'RegWrite', 'registerFile', 'write', 1, [
			[1160, 670],
			[1250, 670],
		]),
		wire('control', 'RegDst', 'mux2', 'select', 1, [
			[1130, 710],
			[1130, 840],
			[1080, 840],
		]),
		wire('and', 'out', 'or', 'in-0', 1),
		wire('or', 'out', 'pc', 'write', 1, [[420, 500]]),
		wire('pc', 'out', 'mux1', 'in-0', 32),
		wire('pc', 'out', 'mux4', 'in-0', 32, [
			[470, 840],
			[470, 750],
			[1520, 750],
			[1520, 840],
		]),
		// PC[31-28] and the 28-bit shifted jump field are concatenated into input 2 of mux6.
		wire('pc', 'out', 'mux6', 'in-2', 4, [
			[470, 840],
			[470, 750],
			[1520, 750],
			[2030, 750],
			[2030, 620],
		]),
		wire('mux1', 'out', 'memory', 'address', 32),
		wire('memory', 'data', 'instructionRegister', 'in', 32),
		wire('memory', 'data', 'memoryDataRegister', 'in', 32, [
			[770, 900],
			[770, 1190],
		]),
		wire('instructionRegister', 'op', 'control', 'op', 6, [[1080, 800]]),
		wire('instructionRegister', 'rs', 'registerFile', 'readRegister1', 5),
		// The 26-bit jump field is the concatenation of rs, rt and the immediate.
		wire('instructionRegister', 'rs', 'jumpShiftLeft2', 'in', 5, [
			[1000, 850],
			[1000, 810],
			[1090, 810],
			[1090, 760],
			[1490, 760],
			[1490, 650],
		]),
		wire('instructionRegister', 'rt', 'jumpShiftLeft2', 'in', 5, [
			[1000, 910],
			[1000, 860],
			[1060, 860],
			[1060, 810],
			[1090, 810],
			[1090, 760],
			[1490, 760],
			[1490, 650],
		]),
		wire('instructionRegister', 'imm', 'jumpShiftLeft2', 'in', 16, [
			[980, 960],
			[980, 910],
			[980, 860],
			[1060, 860],
			[1060, 810],
			[1090, 810],
			[1090, 760],
			[1490, 760],
			[1490, 650],
		]),
		wire('jumpShiftLeft2', 'out', 'mux6', 'in-2', 28, [
			[2030, 650],
			[2030, 620],
		]),
		wire('instructionRegister', 'rt', 'registerFile', 'readRegister2', 5, [
			[1000, 910],
			[1000, 900],
		]),
		wire('instructionRegister', 'rt', 'mux2', 'in-0', 5, [
			[1000, 910],
			[1000, 960],
		]),
		// Instruction[15-11] (rd) and Instruction[5-0] (funct) are fields of the immediate.
		wire('instructionRegister', 'imm', 'mux2', 'in-1', 5, [
			[980, 960],
			[980, 1000],
		]),
		wire('instructionRegister', 'imm', 'signExtend', 'in', 16, [
			[980, 960],
			[980, 1250],
		]),
		wire('instructionRegister', 'imm', 'aluControl', 'funct', 6, [
			[980, 960],
			[980, 1310],
			[1570, 1310],
			[1570, 1250],
		]),
		wire('mux2', 'out', 'registerFile', 'writeRegister', 5, [
			[1120, 980],
			[1120, 940],
		]),
		wire('mux3', 'out', 'registerFile', 'writeData', 32, [
			[1140, 1130],
			[1140, 990],
		]),
		wire('registerFile', 'readData1', 'registerA', 'in', 32),
		wire('registerFile', 'readData2', 'registerB', 'in', 32),
		wire('registerB', 'out', 'memory', 'writeData', 32, [
			[1520, 960],
			[1520, 1330],
			[610, 1330],
			[610, 940],
		]),
		wire('signExtend', 'out', 'shiftLeft2', 'in', 32),
		wire('memoryDataRegister', 'out', 'mux3', 'in-1', 32, [
			[940, 1190],
			[940, 1150],
		]),
		wire('registerA', 'out', 'mux4', 'in-1', 32),
		wire('registerB', 'out', 'mux5', 'in-0', 32, [
			[1530, 960],
			[1530, 990],
		]),
		wire('signExtend', 'out', 'mux5', 'in-2', 32, [
			[1330, 1250],
			[1330, 1070],
		]),
		wire('shiftLeft2', 'out', 'mux5', 'in-3', 32, [
			[1500, 1250],
			[1500, 1110],
		]),
		wire('four', 'out', 'mux5', 'in-1', 32),
		wire('mux4', 'out', 'alu', 'a', 32, [
			[1650, 860],
			[1650, 950],
		]),
		wire('mux5', 'out', 'alu', 'b', 32, [
			[1650, 1050],
			[1650, 1010],
		]),
		wire('aluControl', 'out', 'alu', 'operation', 4, [[1770, 1250]]),
		wire('alu', 'zero', 'and', 'in-0', 1, [
			[1860, 950],
			[1860, 480],
		]),
		wire('alu', 'result', 'aluOut', 'in', 32),
		wire('alu', 'result', 'mux6', 'in-0', 32, [
			[1880, 1010],
			[1880, 540],
		]),
		wire('aluOut', 'out', 'mux6', 'in-1', 32, [
			[2000, 1010],
			[2000, 580],
		]),
		wire('aluOut', 'out', 'mux3', 'in-0', 32, [
			[2000, 1010],
			[2000, 1340],
			[1020, 1340],
			[1020, 1110],
		]),
		wire('aluOut', 'out', 'mux1', 'in-1', 32, [
			[2000, 1010],
			[2000, 1340],
			[470, 1340],
			[470, 880],
		]),
		wire('mux6', 'out', 'pc', 'in', 32, [
			[2130, 580],
			[2130, 460],
			[380, 460],
			[380, 840],
		]),
	];
}
