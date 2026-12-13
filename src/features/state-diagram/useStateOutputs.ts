import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { describeStateOutputs, type SignalAssignment } from '@/domain/stateOutputs';
import { useProjectStore } from '@/store/project/projectStore';
import { predecessorIndices } from '@/store/project/transforms';

/** Outputs shown in a state, recomputed when the table, the signals or the transitions change. */
export function useStateOutputs(stateIndex: number): SignalAssignment[] {
	const { table, signals, stateNodes, stateWires } = useProjectStore(
		useShallow((state) => ({
			table: state.table,
			signals: state.signals,
			stateNodes: state.stateNodes,
			stateWires: state.stateWires,
		})),
	);
	// Positions change while dragging; only the indices of the predecessors matter.
	const predecessors = predecessorIndices({ stateNodes, stateWires }, stateIndex).join(',');
	return useMemo(
		() => describeStateOutputs(table, signals, stateIndex, predecessors ? predecessors.split(',').map(Number) : []),
		[table, signals, stateIndex, predecessors],
	);
}
