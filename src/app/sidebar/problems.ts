import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { portKey } from '@/domain/ports';
import { getSignalBits } from '@/domain/truthTable';
import { useDatapathModel } from '@/features/datapath/datapathModelContext';
import { usePortName } from '@/features/datapath/inspector/usePortName';
import { datapathNodeName } from '@/features/datapath/model/names';
import { useLabels } from '@/i18n/labels';
import { useProjectStore } from '@/store/project/projectStore';

/** Something to fix in a diagram, and where it is. */
export interface Problem {
	id: string;
	message: string;
	nodeIds: string[];
}

/** Inputs of the datapath without a wire or with wires of the wrong width. */
export function useDatapathProblems(): Problem[] {
	const { t } = useLabels();
	const portName = usePortName();
	const { ports, report } = useDatapathModel();
	const nodes = useProjectStore((state) => state.datapathNodes);
	return useMemo(
		() =>
			nodes.flatMap((node) =>
				(ports.get(node.id) ?? []).flatMap((port) => {
					const status = report.ports.get(portKey(node.id, port.id));
					if (status?.status !== 'unconnected' && status?.status !== 'mismatch') return [];
					return [
						{
							id: `${node.id}.${port.id}`,
							message: t(`sidebar.problems.${status.status}`, {
								node: datapathNodeName(t, node, nodes),
								port: portName(port, port.id),
								received: status.received,
								expected: status.expected ?? 0,
							}),
							nodeIds: [node.id],
						},
					];
				}),
			),
		// portName is rebuilt on every render; it only depends on the language, like t.
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[nodes, ports, report, t],
	);
}

/** States with undefined outputs, without a way out, or that the machine never reaches. */
export function useStateProblems(): Problem[] {
	const { t } = useLabels();
	const { stateNodes, stateWires, signals, table } = useProjectStore(
		useShallow((state) => ({
			stateNodes: state.stateNodes,
			stateWires: state.stateWires,
			signals: state.signals,
			table: state.table,
		})),
	);
	return useMemo(() => {
		const start = stateNodes.find((node) => node.data.index === 0);
		const reached = new Set(start ? [start.id] : []);
		const queue = [...reached];
		while (queue.length > 0) {
			const id = queue.shift()!;
			for (const wire of stateWires) {
				if (wire.source === id && !reached.has(wire.target)) {
					reached.add(wire.target);
					queue.push(wire.target);
				}
			}
		}
		const sorted = [...stateNodes].sort((a, b) => a.data.index - b.data.index);
		return sorted.flatMap(({ id, data: { index } }) => {
			const problems: Problem[] = [];
			const row = table.rows[index];
			if (signals.some((signal) => getSignalBits(row, signal).includes(''))) {
				problems.push({
					id: `${id}:incomplete`,
					message: t('sidebar.problems.incomplete', { index }),
					nodeIds: [id],
				});
			}
			if (!stateWires.some((wire) => wire.source === id)) {
				problems.push({ id: `${id}:noExit`, message: t('sidebar.problems.noExit', { index }), nodeIds: [id] });
			}
			if (!reached.has(id)) {
				problems.push({
					id: `${id}:unreachable`,
					message: t('sidebar.problems.unreachable', { index }),
					nodeIds: [id],
				});
			}
			return problems;
		});
	}, [signals, stateNodes, stateWires, t, table]);
}
