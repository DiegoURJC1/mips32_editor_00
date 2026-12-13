import type { Size } from '@/domain/controlUnitLayout';
import { port, snap10, type PortSpec } from '@/domain/ports';
import type { MessageKey } from '@/i18n/types';
import type { BlockKind } from './types';

export type BlockShape = 'box' | 'ellipse';
export type LabelPlacement = 'center' | 'top' | 'bottom';

/** Everything needed to draw a block and to know its ports (Registry pattern). */
export interface BlockDefinition {
	label: MessageKey;
	size: Size;
	shape: BlockShape;
	labelPlacement: LabelPlacement;
	/** Drawn with the control color (the ALU control unit). */
	control?: boolean;
	/** Can get an optional write enable input (registers without one in the reference design). */
	supportsWriteEnable?: boolean;
	ports: (size: Size) => PortSpec[];
}

const input = (bits: number) =>
	port({ id: 'in', direction: 'target', side: 'left', bits, maxConnections: 1, name: { key: 'ports.input' } });
const output = (bits: number) =>
	port({ id: 'out', direction: 'source', side: 'right', bits, name: { key: 'ports.output' } });

/** Control input that enables writing a register. */
export const writeEnablePort = (name: MessageKey = 'ports.writeEnable') =>
	port({
		id: 'write',
		direction: 'target',
		side: 'top',
		bits: 1,
		kind: 'control',
		maxConnections: 1,
		name: { key: name },
	});

const passThrough = (bits: number) => () => [input(bits), output(bits)];

export const BLOCKS: Record<BlockKind, BlockDefinition> = {
	pc: {
		label: 'nodes.pc',
		size: { width: 40, height: 80 },
		shape: 'box',
		labelPlacement: 'center',
		ports: () => [input(32), writeEnablePort(), output(32)],
	},
	memory: {
		label: 'nodes.memory',
		size: { width: 120, height: 180 },
		shape: 'box',
		labelPlacement: 'bottom',
		ports: ({ width, height }) => [
			port({
				id: 'address',
				direction: 'target',
				side: 'left',
				bits: 32,
				maxConnections: 1,
				label: { key: 'ports.address' },
				offset: { top: snap10(height / 4) },
			}),
			port({
				id: 'writeData',
				direction: 'target',
				side: 'left',
				bits: 32,
				maxConnections: 1,
				label: { key: 'ports.writeData' },
				offset: { top: snap10((height * 3) / 4) - 10 },
			}),
			port({
				id: 'memRead',
				direction: 'target',
				side: 'top',
				bits: 1,
				kind: 'control',
				maxConnections: 1,
				name: { key: 'ports.memRead' },
				offset: { left: width / 4 },
			}),
			port({
				id: 'memWrite',
				direction: 'target',
				side: 'top',
				bits: 1,
				kind: 'control',
				maxConnections: 1,
				name: { key: 'ports.memWrite' },
				offset: { left: (width * 3) / 4 },
			}),
			port({ id: 'data', direction: 'source', side: 'right', bits: 32, label: { key: 'ports.memData' } }),
		],
	},
	instructionRegister: {
		label: 'nodes.instructionRegister',
		size: { width: 120, height: 260 },
		shape: 'box',
		labelPlacement: 'bottom',
		ports: ({ height }) => {
			const field = (id: string, bits: number, range: string, slot: number) =>
				port({
					id,
					direction: 'source',
					side: 'right',
					bits,
					label: { key: 'ports.instruction', values: { range } },
					offset: { top: snap10((height * slot) / 5) - 20 },
				});
			return [
				input(32),
				writeEnablePort(),
				field('op', 6, '31-26', 1),
				field('rs', 5, '25-21', 2),
				field('rt', 5, '20-16', 3),
				field('imm', 16, '15-0', 4),
			];
		},
	},
	memoryDataRegister: {
		label: 'nodes.memoryDataRegister',
		size: { width: 120, height: 80 },
		shape: 'box',
		labelPlacement: 'center',
		supportsWriteEnable: true,
		ports: passThrough(32),
	},
	registerFile: {
		label: 'nodes.registerFile',
		size: { width: 160, height: 220 },
		shape: 'box',
		labelPlacement: 'top',
		ports: ({ height }) => {
			const register = (id: string, bits: number, label: MessageKey, slot: number) =>
				port({
					id,
					direction: 'target',
					side: 'left',
					bits,
					maxConnections: 1,
					label: { key: label },
					offset: { top: snap10((height * slot) / 5) },
				});
			const data = (id: string, label: MessageKey, slot: number) =>
				port({
					id,
					direction: 'source',
					side: 'right',
					bits: 32,
					label: { key: label },
					offset: { top: snap10((height * slot) / 3) },
				});
			return [
				writeEnablePort(),
				register('readRegister1', 5, 'ports.readRegister1', 1),
				register('readRegister2', 5, 'ports.readRegister2', 2),
				register('writeRegister', 5, 'ports.writeRegister', 3),
				register('writeData', 32, 'ports.writeData', 4),
				data('readData1', 'ports.readData1', 1),
				data('readData2', 'ports.readData2', 2),
			];
		},
	},
	signExtend: {
		label: 'nodes.signExtend',
		size: { width: 80, height: 100 },
		shape: 'ellipse',
		labelPlacement: 'center',
		ports: () => [input(16), output(32)],
	},
	shiftLeft2: {
		label: 'nodes.shiftLeft2',
		size: { width: 80, height: 100 },
		shape: 'ellipse',
		labelPlacement: 'center',
		ports: passThrough(32),
	},
	jumpShiftLeft2: {
		label: 'nodes.shiftLeft2',
		size: { width: 80, height: 100 },
		shape: 'ellipse',
		labelPlacement: 'center',
		// The 26-bit jump field is built by concatenating several wires.
		ports: () => [{ ...input(26), maxConnections: undefined }, output(28)],
	},
	registerA: {
		label: 'nodes.registerA',
		size: { width: 60, height: 60 },
		shape: 'box',
		labelPlacement: 'center',
		supportsWriteEnable: true,
		ports: passThrough(32),
	},
	registerB: {
		label: 'nodes.registerB',
		size: { width: 60, height: 60 },
		shape: 'box',
		labelPlacement: 'center',
		supportsWriteEnable: true,
		ports: passThrough(32),
	},
	aluControl: {
		label: 'nodes.aluControl',
		size: { width: 80, height: 100 },
		shape: 'ellipse',
		labelPlacement: 'center',
		control: true,
		ports: () => [
			port({
				id: 'aluOp',
				direction: 'target',
				side: 'bottom',
				bits: 2,
				kind: 'control',
				maxConnections: 1,
				name: { key: 'ports.aluOp' },
			}),
			port({
				id: 'funct',
				direction: 'target',
				side: 'left',
				bits: 6,
				maxConnections: 1,
				name: { key: 'ports.funct' },
			}),
			port({
				id: 'out',
				direction: 'source',
				side: 'right',
				bits: 4,
				kind: 'control',
				name: { key: 'ports.aluOperation' },
			}),
		],
	},
	aluOut: {
		label: 'nodes.aluOut',
		size: { width: 80, height: 40 },
		shape: 'box',
		labelPlacement: 'center',
		supportsWriteEnable: true,
		ports: passThrough(32),
	},
};
