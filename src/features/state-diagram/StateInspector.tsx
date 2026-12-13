import { HighlightIcon, TableIcon, TrashIcon } from '@/components/icons/uiIcons';
import { InspectorPanel, InspectorSection } from '@/components/inspector/InspectorPanel';
import { Button } from '@/components/ui/Button';
import { splitSelection, useSelectedIds, useSelectionActions } from '@/flow/useSelection';
import { useLabels } from '@/i18n/labels';
import { useProjectStore } from '@/store/project/projectStore';
import { useSettingsStore } from '@/store/settingsStore';
import { useUiStore } from '@/store/uiStore';
import { useStateOutputs } from './useStateOutputs';

function StateOutputs({ index }: { index: number }) {
	const { t, signal } = useLabels();
	const outputs = useStateOutputs(index);
	const showTableRow = useUiStore((state) => state.showTableRow);
	const showStateInDatapath = useUiStore((state) => state.showStateInDatapath);
	const incomplete = outputs.some((output) => !output.complete);
	return (
		<InspectorSection title={t('inspector.stateOutputs')} hint={t('inspector.stateOutputsHint')}>
			{outputs.length === 0 ? (
				<p className="data-list__empty">{t('inspector.noStateOutputs')}</p>
			) : (
				<ul className="state-outputs">
					{outputs.map(({ signal: s, value, complete }) => (
						<li key={s.id} className={complete ? undefined : 'state-outputs__item--incomplete'}>
							{signal(s)} = {value || '?'}
						</li>
					))}
				</ul>
			)}
			{incomplete && <p className="inspector__hint field__message--error">{t('inspector.incompleteOutputs')}</p>}
			<div className="inspector__actions">
				<Button icon={<TableIcon aria-hidden="true" />} onClick={() => showTableRow(index)}>
					{t('inspector.openInTable')}
				</Button>
				<Button icon={<HighlightIcon aria-hidden="true" />} onClick={() => showStateInDatapath(index)}>
					{t('inspector.showInDatapath')}
				</Button>
			</div>
		</InspectorSection>
	);
}

/** Properties of the selected state(s) or transition. */
export function StateInspector() {
	const { t } = useLabels();
	const selected = useSelectedIds((state) => ({ nodes: state.stateNodes, edges: state.stateWires }));
	const { nodeIds, edgeIds } = splitSelection(selected);
	const nodes = useProjectStore((state) => state.stateNodes);
	const wires = useProjectStore((state) => state.stateWires);
	const { clearSelection, deleteSelection } = useSelectionActions();
	// A locked canvas cannot lose anything, not even from here.
	const locked = useSettingsStore((state) => state.canvasLocked);
	const remove = () => deleteSelection(nodeIds, edgeIds);
	const indexOf = (id: string) => nodes.find((node) => node.id === id)?.data.index;

	if (selected.length === 0) return null;

	if (nodeIds.length === 1 && edgeIds.length === 0) {
		const node = nodes.find((n) => n.id === nodeIds[0]);
		if (!node) return null;
		const builtIn = node.deletable === false;
		return (
			<InspectorPanel
				title={t('nodes.state', { index: node.data.index })}
				subtitle={builtIn ? t('inspector.builtIn') : undefined}
				onClose={clearSelection}
				footer={
					<>
						<Button
							variant="danger"
							icon={<TrashIcon aria-hidden="true" />}
							disabled={builtIn || locked}
							onClick={remove}
						>
							{t('common.delete')}
						</Button>
						{builtIn && <p className="inspector__note">{t('inspector.builtInHint')}</p>}
					</>
				}
			>
				<StateOutputs index={node.data.index} />
			</InspectorPanel>
		);
	}

	if (nodeIds.length === 0 && edgeIds.length === 1) {
		const wire = wires.find((w) => w.id === edgeIds[0]);
		if (!wire) return null;
		return (
			<InspectorPanel
				title={t('inspector.wire')}
				onClose={clearSelection}
				footer={
					<Button variant="danger" icon={<TrashIcon aria-hidden="true" />} disabled={locked} onClick={remove}>
						{t('common.delete')}
					</Button>
				}
			>
				<InspectorSection title={t('inspector.properties')}>
					<dl className="wire-ends">
						<dt>{t('inspector.from')}</dt>
						<dd>{t('nodes.state', { index: indexOf(wire.source) ?? '?' })}</dd>
						<dt>{t('inspector.to')}</dt>
						<dd>{t('nodes.state', { index: indexOf(wire.target) ?? '?' })}</dd>
					</dl>
				</InspectorSection>
			</InspectorPanel>
		);
	}

	return (
		<InspectorPanel
			title={t('inspector.selection')}
			subtitle={t('inspector.selectionCount', { count: selected.length })}
			onClose={clearSelection}
			footer={
				<Button variant="danger" icon={<TrashIcon aria-hidden="true" />} disabled={locked} onClick={remove}>
					{t('inspector.deleteSelection')}
				</Button>
			}
		/>
	);
}
