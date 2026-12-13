import { createContext, useContext, useEffect } from 'react';
import { useUpdateNodeInternals } from '@xyflow/react';
import type { BitWidthReport, PortReport } from '@/domain/bitWidthAnalysis';
import { portKey, type PortSpec } from '@/domain/ports';
import type { WireStatus } from '@/flow/wire/wireAppearance';
import type { StateActivity } from './model/stateActivity';

export interface DatapathModel {
	ports: ReadonlyMap<string, PortSpec[]>;
	report: BitWidthReport;
	/** What the highlighted state does, when one is highlighted. */
	activity: StateActivity | null;
	wireStatus: (wireId: string) => WireStatus | undefined;
}

export const DatapathModelContext = createContext<DatapathModel | null>(null);

export function useDatapathModel(): DatapathModel {
	const model = useContext(DatapathModelContext);
	if (!model) throw new Error('useDatapathModel must be used inside <DatapathModelProvider>');
	return model;
}

const NO_PORTS: PortSpec[] = [];

export function useNodePorts(nodeId: string): PortSpec[] {
	return useDatapathModel().ports.get(nodeId) ?? NO_PORTS;
}

export function usePortReport(nodeId: string, portId: string): PortReport | undefined {
	return useDatapathModel().report.ports.get(portKey(nodeId, portId));
}

/** Tells React Flow to re-measure a node's handles whenever its ports move. */
export function useSyncPortLayout(nodeId: string, ports: readonly PortSpec[]) {
	const updateNodeInternals = useUpdateNodeInternals();
	const signature = ports.map((p) => `${p.id}:${p.side}:${p.offset?.top ?? ''}:${p.offset?.left ?? ''}`).join('|');
	useEffect(() => {
		updateNodeInternals(nodeId);
	}, [nodeId, signature, updateNodeInternals]);
}
