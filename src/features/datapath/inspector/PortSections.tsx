import { useTranslation } from 'react-i18next';
import { BitsInput, InspectorSection } from '@/components/inspector/InspectorPanel';
import type { BitWidthReport } from '@/domain/bitWidthAnalysis';
import { portKey, type PortSpec } from '@/domain/ports';
import { useProjectStore } from '@/store/project/projectStore';
import { useDatapathModel } from '../datapathModelContext';
import { datapathNodeName } from '../model/names';
import { usePortName } from './usePortName';
import type { DatapathNode } from '../model/types';

function PortList({ nodeId, ports, report }: { nodeId: string; ports: PortSpec[]; report: BitWidthReport }) {
	const { t } = useTranslation();
	const portName = usePortName();
	if (ports.length === 0) return <p className="data-list__empty">{t('inspector.none')}</p>;
	return (
		<ul className="data-list">
			{ports.map((port) => {
				const status = report.ports.get(portKey(nodeId, port.id));
				const showStatus =
					status && status.status !== 'ok' && !(port.direction === 'source' && status.status === 'unknown');
				return (
					<li
						key={port.id}
						className={`data-list__item data-list__item--${status?.status ?? 'ok'} ${port.kind === 'control' ? 'data-list__item--control' : ''}`}
					>
						<span className="data-list__name">{portName(port)}</span>
						<span className="data-list__meta">
							{port.bits === null ? t('inspector.anyWidth') : t('common.bitCount', { count: port.bits })}
						</span>
						{showStatus && (
							<span className="data-list__status">
								{t(`inspector.portStatus.${status.status}`, {
									received: status.received,
									expected: status.expected ?? 0,
								})}
							</span>
						)}
					</li>
				);
			})}
		</ul>
	);
}

export function PortSections({ node }: { node: DatapathNode }) {
	const { t } = useTranslation();
	const { ports, report } = useDatapathModel();
	const nodePorts = ports.get(node.id) ?? [];
	return (
		<>
			<InspectorSection title={t('inspector.inputs')}>
				<PortList nodeId={node.id} ports={nodePorts.filter((p) => p.direction === 'target')} report={report} />
			</InspectorSection>
			<InspectorSection title={t('inspector.outputs')}>
				<PortList nodeId={node.id} ports={nodePorts.filter((p) => p.direction === 'source')} report={report} />
			</InspectorSection>
		</>
	);
}

/** Bits carried by each wire leaving the node (a wire can carry only part of a bus). */
export function OutgoingWires({ node }: { node: DatapathNode }) {
	const { t } = useTranslation();
	const portName = usePortName();
	const { ports } = useDatapathModel();
	const nodes = useProjectStore((state) => state.datapathNodes);
	const wires = useProjectStore((state) => state.datapathWires);
	const setWireBits = useProjectStore((state) => state.setWireBits);
	const outgoing = wires.filter((wire) => wire.source === node.id);
	const sourcePorts = ports.get(node.id) ?? [];

	return (
		<InspectorSection title={t('inspector.outgoingWires')}>
			{outgoing.length === 0 ? (
				<p className="data-list__empty">{t('inspector.noWires')}</p>
			) : (
				<ul className="data-list">
					{outgoing.map((wire) => {
						const sourcePort = sourcePorts.find((p) => p.id === wire.sourceHandle);
						const targetNode = nodes.find((n) => n.id === wire.target);
						const targetPort = ports.get(wire.target)?.find((p) => p.id === wire.targetHandle);
						const target = targetNode
							? `${datapathNodeName(t, targetNode, nodes)}: ${portName(targetPort, wire.targetHandle ?? '')}`
							: wire.target;
						return (
							<li key={wire.id} className="data-list__item">
								<span className="data-list__name">
									<strong>{portName(sourcePort, wire.sourceHandle ?? '')}</strong> → {target}
								</span>
								<BitsInput
									value={wire.data?.bits}
									max={sourcePort?.bits ?? undefined}
									label={t('inspector.wireBits', { target })}
									onCommit={(bits) => setWireBits(wire.id, bits)}
								/>
							</li>
						);
					})}
				</ul>
			)}
		</InspectorSection>
	);
}
