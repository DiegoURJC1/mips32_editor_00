import { describe, expect, it } from 'vitest';
import { createInitialProject } from '@/store/project/initialProject';
import { toWireLike } from '@/store/project/transforms';
import { stateActivity } from './stateActivity';

describe('stateActivity', () => {
	const project = createInitialProject();
	const wires = project.datapathWires.map(toWireLike);
	const activityIn = (state: number) => stateActivity(project.signals, project.table.rows[state], wires);

	it('lights the fetch: memory read, IR write and PC + 4', () => {
		const { wires: activity, values } = activityIn(0);
		expect(values.get('ALUSrcB')).toBe('01');
		expect(activity.get('control.MemRead->memory.memRead')).toBe('active');
		expect(activity.get('control.IRWrite->instructionRegister.write')).toBe('active');
		expect(activity.get('control.MemWrite->memory.memWrite')).toBe('idle');
		// ALUSrcB = 01 picks the constant 4, not register B.
		expect(activity.get('four.out->mux5.in-1')).toBe('active');
		expect(activity.get('registerB.out->mux5.in-0')).toBe('idle');
	});

	it('leaves don’t cares idle and their multiplexers as they are', () => {
		const { wires: activity, values } = activityIn(1);
		expect(values.get('IorD')).toBe('X');
		expect(activity.get('control.IorD->mux1.select')).toBe('idle');
		expect(activity.has('pc.out->mux1.in-0')).toBe(false);
	});
});
