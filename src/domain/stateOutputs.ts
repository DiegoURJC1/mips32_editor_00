import type { ControlSignal } from './controlSignals';
import { formatBits, getSignalBits, type TruthTable } from './truthTable';

/** A control output shown inside a state of the Moore state diagram. */
export interface SignalAssignment {
	signal: ControlSignal;
	value: string;
	/** False when some bit has not been defined in the truth table yet. */
	complete: boolean;
}

/**
 * Outputs to display inside a state.
 *
 * The initial state and states without predecessors list every output that is not a
 * don't care. Any other state only lists the outputs that differ from at least one of its
 * predecessors, which keeps the diagram readable. Incomplete outputs are always listed so
 * that missing values are easy to spot.
 */
export function describeStateOutputs(
	table: TruthTable,
	signals: readonly ControlSignal[],
	stateIndex: number,
	predecessorIndices: readonly number[],
): SignalAssignment[] {
	const row = table.rows[stateIndex];
	if (!row) return [];
	const predecessors = predecessorIndices.map((index) => table.rows[index]).filter((r) => r !== undefined);
	const showAll = stateIndex === 0 || predecessors.length === 0;

	return signals.flatMap((signal) => {
		const bits = getSignalBits(row, signal);
		if (bits.every((bit) => bit === 'X')) return [];
		const value = formatBits(bits);
		const complete = bits.every((bit) => bit !== '');
		const changed = predecessors.some((other) => formatBits(getSignalBits(other, signal)) !== value);
		return showAll || !complete || changed ? [{ signal, value, complete }] : [];
	});
}
