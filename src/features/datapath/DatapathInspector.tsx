import { TrashIcon } from '@/components/icons/uiIcons';
import { useTranslation } from 'react-i18next';
import { BitsInput, InspectorPanel, InspectorSection } from '@/components/inspector/InspectorPanel';
import { Button } from '@/components/ui/Button';
import { splitSelection, useSelectedIds, useSelectionActions } from '@/flow/useSelection';
import { useProjectStore } from '@/store/project/projectStore';
import { useSettingsStore } from '@/store/settingsStore';
import { useDatapathModel } from './datapathModelContext';
import { NodeProperties } from './inspector/NodeProperties';
import { OutgoingWires, PortSections } from './inspector/PortSections';
import { usePortName } from './inspector/usePortName';
import { datapathNodeName } from './model/names';

/** Deletes the selection; a locked canvas cannot lose anything, not even from here. */
function DeleteButton({ disabled, onClick, label }: { disabled?: boolean; onClick: () => void; label: string }) {
	const locked = useSettingsStore((state) => state.canvasLocked);
	return (
		<Button
			variant="danger"
			icon={<TrashIcon aria-hidden="true" />}
			disabled={disabled || locked}
			onClick={onClick}
		>
			{label}
		</Button>
	);
}

function NodeInspector({ nodeId, onClose, onDelete }: { nodeId: string; onClose: () => void; onDelete: () => void }) {
	const { t } = useTranslation();
	const nodes = useProjectStore((state) => state.datapathNodes);
	const node = nodes.find((n) => n.id === nodeId);
	if (!node) return null;
	const builtIn = node.deletable === false;
	return (
		<InspectorPanel
			title={datapathNodeName(t, node, nodes)}
			subtitle={builtIn ? t('inspector.builtIn') : undefined}
			onClose={onClose}
			footer={
				<>
					<DeleteButton disabled={builtIn} onClick={onDelete} label={t('common.delete')} />
					{builtIn && <p className="inspector__note">{t('inspector.builtInHint')}</p>}
				</>
			}
		>
			<NodeProperties node={node} />
			<PortSections node={node} />
			<OutgoingWires node={node} />
		</InspectorPanel>
	);
}

function WireInspector({ wireId, onClose, onDelete }: { wireId: string; onClose: () => void; onDelete: () => void }) {
	const { t } = useTranslation();
	const portName = usePortName();
	const { ports } = useDatapathModel();
	const nodes = useProjectStore((state) => state.datapathNodes);
	const wire = useProjectStore((state) => state.datapathWires.find((w) => w.id === wireId));
	const setWireBits = useProjectStore((state) => state.setWireBits);
	if (!wire) return null;
	const end = (nodeId: string, portId: string | null | undefined) => {
		const node = nodes.find((n) => n.id === nodeId);
		const port = ports.get(nodeId)?.find((p) => p.id === portId);
		return {
			node: node ? datapathNodeName(t, node, nodes) : nodeId,
			port: portName(port, portId ?? ''),
			bits: port?.bits,
		};
	};
	const from = end(wire.source, wire.sourceHandle);
	const to = end(wire.target, wire.targetHandle);
	return (
		<InspectorPanel
			title={t('inspector.wire')}
			onClose={onClose}
			footer={<DeleteButton onClick={onDelete} label={t('common.delete')} />}
		>
			<InspectorSection title={t('inspector.properties')}>
				<dl className="wire-ends">
					<dt>{t('inspector.from')}</dt>
					<dd>
						{from.node}: {from.port}
					</dd>
					<dt>{t('inspector.to')}</dt>
					<dd>
						{to.node}: {to.port}
					</dd>
				</dl>
				<div className="field field--inline">
					<span className="field__label">{t('inspector.width')}</span>
					<BitsInput
						value={wire.data?.bits}
						max={from.bits ?? undefined}
						label={t('inspector.wireBits', { target: `${to.node}: ${to.port}` })}
						onCommit={(bits) => setWireBits(wire.id, bits)}
					/>
				</div>
			</InspectorSection>
		</InspectorPanel>
	);
}

/** Properties of the selected datapath element(s). */
export function DatapathInspector() {
	const { t } = useTranslation();
	const selected = useSelectedIds((state) => ({ nodes: state.datapathNodes, edges: state.datapathWires }));
	const { clearSelection, deleteSelection } = useSelectionActions();
	const { nodeIds, edgeIds } = splitSelection(selected);
	const remove = () => deleteSelection(nodeIds, edgeIds);

	if (selected.length === 0) return null;
	if (nodeIds.length === 1 && edgeIds.length === 0) {
		return <NodeInspector key={nodeIds[0]} nodeId={nodeIds[0]!} onClose={clearSelection} onDelete={remove} />;
	}
	if (nodeIds.length === 0 && edgeIds.length === 1) {
		return <WireInspector key={edgeIds[0]} wireId={edgeIds[0]!} onClose={clearSelection} onDelete={remove} />;
	}
	return (
		<InspectorPanel
			title={t('inspector.selection')}
			subtitle={t('inspector.selectionCount', { count: selected.length })}
			onClose={clearSelection}
			footer={<DeleteButton onClick={remove} label={t('inspector.deleteSelection')} />}
		/>
	);
}
