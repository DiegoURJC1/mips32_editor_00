import { useMemo, type ReactNode } from 'react';
import { analyzeBitWidths } from '@/domain/bitWidthAnalysis';
import type { WireEdge } from '@/flow/wire/types';
import { useProjectStore } from '@/store/project/projectStore';
import { useUiStore } from '@/store/uiStore';
import { toWireLike } from '@/store/project/transforms';
import { createPortContext, resolveAllPorts } from './model/ports';
import { stateActivity } from './model/stateActivity';
import type { DatapathNode } from './model/types';
import { DatapathModelContext, type DatapathModel } from './datapathModelContext';

/**
 * Returns a selector that keeps returning the previous array while only positions,
 * selection or measurements change, so the model is not recomputed while dragging.
 */
function createStableSelector<T>(
	select: (state: ReturnType<typeof useProjectStore.getState>) => T[],
	same: (a: T, b: T) => boolean,
) {
	let previous: T[] | undefined;
	return (state: ReturnType<typeof useProjectStore.getState>) => {
		const next = select(state);
		if (previous && previous.length === next.length && previous.every((item, i) => same(item, next[i]!)))
			return previous;
		previous = next;
		return next;
	};
}

const sameNode = (a: DatapathNode, b: DatapathNode) => a.id === b.id && a.type === b.type && a.data === b.data;
const sameWire = (a: WireEdge, b: WireEdge) =>
	a.id === b.id &&
	a.source === b.source &&
	a.sourceHandle === b.sourceHandle &&
	a.target === b.target &&
	a.targetHandle === b.targetHandle &&
	a.data?.bits === b.data?.bits;

/** Computes the ports of every datapath node and validates bus widths (once per structural change). */
export function DatapathModelProvider({ children }: { children: ReactNode }) {
	const selectNodes = useMemo(() => createStableSelector((s) => s.datapathNodes, sameNode), []);
	const selectWires = useMemo(() => createStableSelector((s) => s.datapathWires, sameWire), []);
	const nodes = useProjectStore(selectNodes);
	const wires = useProjectStore(selectWires);
	const signals = useProjectStore((s) => s.signals);
	const highlightedState = useUiStore((s) => s.highlightedState);
	const highlightedRow = useProjectStore((s) =>
		highlightedState === null ? undefined : s.table.rows[highlightedState],
	);

	const model = useMemo<DatapathModel>(() => {
		const wireLikes = wires.map(toWireLike);
		const ports = resolveAllPorts(nodes, createPortContext(signals, wireLikes));
		const report = analyzeBitWidths(ports, wireLikes);
		const activity = highlightedRow ? stateActivity(signals, highlightedRow, wireLikes) : null;
		return {
			ports,
			report,
			activity,
			wireStatus: (wireId) => {
				const status = report.wires.get(wireId);
				const used = activity?.wires.get(wireId);
				return status && used ? { ...status, activity: used } : status;
			},
		};
	}, [nodes, wires, signals, highlightedRow]);

	return <DatapathModelContext.Provider value={model}>{children}</DatapathModelContext.Provider>;
}
