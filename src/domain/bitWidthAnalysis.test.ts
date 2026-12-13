import { describe, expect, it } from 'vitest';
import { analyzeBitWidths, incomingBits, type WireLike } from './bitWidthAnalysis';
import { port, portKey, type PortSpec } from './ports';

const ports = new Map<string, PortSpec[]>([
	['src', [port({ id: 'out', direction: 'source', side: 'right', bits: 8 })]],
	['ctl', [port({ id: 'sel', direction: 'source', side: 'right', bits: 1, kind: 'control' })]],
	[
		'dst',
		[
			port({ id: 'in', direction: 'target', side: 'left', bits: 8 }),
			port({ id: 'wide', direction: 'target', side: 'left', bits: 12 }),
			port({ id: 'any', direction: 'target', side: 'left', bits: null }),
			port({ id: 'free', direction: 'target', side: 'left', bits: 4 }),
		],
	],
]);

const wire = (id: string, source: string, target: string, targetHandle: string, bits: number): WireLike => ({
	id,
	source,
	sourceHandle: source === 'ctl' ? 'sel' : 'out',
	target,
	targetHandle,
	bits,
});

describe('incomingBits', () => {
	it('adds up the bits of every wire reaching a port', () => {
		const totals = incomingBits([wire('a', 'src', 'dst', 'wide', 8), wire('b', 'ctl', 'dst', 'wide', 4)]);
		expect(totals.get(portKey('dst', 'wide'))).toEqual({ bits: 12, count: 2 });
	});
});

describe('analyzeBitWidths', () => {
	const wires = [
		wire('ok', 'src', 'dst', 'in', 8),
		wire('concat-a', 'src', 'dst', 'wide', 8),
		wire('concat-b', 'ctl', 'dst', 'wide', 3),
		wire('any', 'ctl', 'dst', 'any', 1),
	];
	const report = analyzeBitWidths(ports, wires);

	it('classifies every input', () => {
		expect(report.ports.get(portKey('dst', 'in'))?.status).toBe('ok');
		expect(report.ports.get(portKey('dst', 'wide'))).toEqual({
			expected: 12,
			received: 11,
			connections: 2,
			status: 'mismatch',
		});
		expect(report.ports.get(portKey('dst', 'any'))?.status).toBe('unknown');
		expect(report.ports.get(portKey('dst', 'free'))?.status).toBe('unconnected');
	});

	it('flags the wires and sources that feed a mismatched input', () => {
		expect(report.wires.get('ok')).toEqual({ mismatch: false, control: false });
		expect(report.wires.get('concat-a')).toEqual({ mismatch: true, control: false });
		expect(report.wires.get('concat-b')).toEqual({ mismatch: true, control: true });
		expect(report.ports.get(portKey('src', 'out'))).toMatchObject({ status: 'mismatch', connections: 2 });
	});
});
