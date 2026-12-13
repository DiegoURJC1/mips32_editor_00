import type { WireLike } from '@/domain/bitWidthAnalysis';
import type { ControlSignal } from '@/domain/controlSignals';
import { getSignalBits, type SignalValues } from '@/domain/truthTable';
import type { WireActivity } from '@/flow/wire/wireAppearance';
import { CONTROL_UNIT_ID } from './types';

/** What the datapath does in one state of the control unit. */
export interface StateActivity {
	/** Value of each control signal as the truth table gives it (`01`, `X`, `?` for undefined bits). */
	values: ReadonlyMap<string, string>;
	wires: ReadonlyMap<string, WireActivity>;
}

const isMuxSelect = (wire: WireLike) => wire.targetHandle === 'select';

/**
 * Works out which wires a state uses, from its row of the truth table:
 *
 * - A control wire is active when its signal does something: a one-bit enable set to 1, or a
 *   defined value of a select or a multi-bit signal (0 also picks an input). Signals at 0 that
 *   enable nothing and don't cares are idle.
 * - The wires into a multiplexer whose select comes from the control unit are active for the
 *   input it selects and idle for the others.
 */
export function stateActivity(
	signals: readonly ControlSignal[],
	row: SignalValues | undefined,
	wires: readonly WireLike[],
): StateActivity {
	const values = new Map(
		signals.map((signal) => [
			signal.id,
			getSignalBits(row, signal)
				.map((bit) => bit || '?')
				.join(''),
		]),
	);
	const numeric = (signalId: string | null | undefined) => {
		const value = signalId ? values.get(signalId) : undefined;
		return value !== undefined && /^[01]+$/.test(value) ? parseInt(value, 2) : null;
	};
	const bitsOf = (signalId: string | null | undefined) => signals.find((signal) => signal.id === signalId)?.bits ?? 1;

	const activity = new Map<string, WireActivity>();
	for (const wire of wires) {
		if (wire.source !== CONTROL_UNIT_ID) continue;
		const value = numeric(wire.sourceHandle);
		const meaningful = value !== null && (value > 0 || bitsOf(wire.sourceHandle) > 1 || isMuxSelect(wire));
		activity.set(wire.id, meaningful ? 'active' : 'idle');
	}
	for (const select of wires.filter((wire) => wire.source === CONTROL_UNIT_ID && isMuxSelect(wire))) {
		const chosen = numeric(select.sourceHandle);
		if (chosen === null) continue;
		for (const input of wires) {
			const match = input.target === select.target && /^in-(\d+)$/.exec(input.targetHandle ?? '');
			if (match) activity.set(input.id, Number(match[1]) === chosen ? 'active' : 'idle');
		}
	}
	return { values, wires: activity };
}
