import type { ComponentType, SVGProps } from 'react';
import { useReactFlow, useStore, type NodeChange } from '@xyflow/react';
import {
	AlignBottomIcon,
	AlignCenterIcon,
	AlignLeftIcon,
	AlignMiddleIcon,
	AlignRightIcon,
	AlignTopIcon,
	DistributeHorizontalIcon,
	DistributeVerticalIcon,
} from '@/components/icons/uiIcons';
import type { Diagram } from '@/flow/diagram';
import { useLabels } from '@/i18n/labels';
import type { MessageKey } from '@/i18n/types';
import { useProjectStore } from '@/store/project/projectStore';
import { useSettingsStore } from '@/store/settingsStore';
import { alignBoxes, distributeBoxes, type AlignMode, type Box, type DistributeAxis } from './alignment';

type Action = { kind: 'align'; mode: AlignMode } | { kind: 'distribute'; axis: DistributeAxis };

const ACTIONS: ReadonlyArray<{ action: Action; label: MessageKey; icon: ComponentType<SVGProps<SVGSVGElement>> }> = [
	{ action: { kind: 'align', mode: 'left' }, label: 'sidebar.alignLeft', icon: AlignLeftIcon },
	{ action: { kind: 'align', mode: 'center' }, label: 'sidebar.alignCenter', icon: AlignCenterIcon },
	{ action: { kind: 'align', mode: 'right' }, label: 'sidebar.alignRight', icon: AlignRightIcon },
	{
		action: { kind: 'distribute', axis: 'horizontal' },
		label: 'sidebar.distributeHorizontal',
		icon: DistributeHorizontalIcon,
	},
	{ action: { kind: 'align', mode: 'top' }, label: 'sidebar.alignTop', icon: AlignTopIcon },
	{ action: { kind: 'align', mode: 'middle' }, label: 'sidebar.alignMiddle', icon: AlignMiddleIcon },
	{ action: { kind: 'align', mode: 'bottom' }, label: 'sidebar.alignBottom', icon: AlignBottomIcon },
	{
		action: { kind: 'distribute', axis: 'vertical' },
		label: 'sidebar.distributeVertical',
		icon: DistributeVerticalIcon,
	},
];

/** Lines up or spreads the selected components, keeping them on the grid. */
export function AlignTools({ diagram }: { diagram: Diagram }) {
	const { message, t } = useLabels();
	const { getNodes } = useReactFlow();
	const count = useStore((state) => state.nodes.filter((node) => node.selected).length);
	const gridSize = useSettingsStore((state) => state.gridSize);
	const snapToGrid = useSettingsStore((state) => state.snapToGrid);
	const locked = useSettingsStore((state) => state.canvasLocked);
	const onNodesChange = useProjectStore((state) =>
		diagram === 'datapath' ? state.onDatapathNodesChange : state.onStateNodesChange,
	) as (changes: NodeChange[]) => void;

	const run = (action: Action) => {
		const boxes: Box[] = getNodes()
			.filter((node) => node.selected)
			.map((node) => ({
				id: node.id,
				x: node.position.x,
				y: node.position.y,
				width: node.measured?.width ?? node.width ?? 0,
				height: node.measured?.height ?? node.height ?? 0,
			}));
		const grid = snapToGrid ? gridSize : 0;
		const positions =
			action.kind === 'align' ? alignBoxes(boxes, action.mode, grid) : distributeBoxes(boxes, action.axis, grid);
		const changes: NodeChange[] = boxes.flatMap((box) => {
			const position = positions.get(box.id);
			return position && (position.x !== box.x || position.y !== box.y)
				? [{ type: 'position', id: box.id, position }]
				: [];
		});
		if (changes.length > 0) onNodesChange(changes);
	};

	return (
		<>
			<div className="align-tools" role="group" aria-label={t('sidebar.align')}>
				{ACTIONS.map(({ action, label, icon: Icon }) => {
					const needed = action.kind === 'align' ? 2 : 3;
					return (
						<button
							key={label}
							type="button"
							className="icon-button align-tools__button"
							title={message(label)}
							aria-label={message(label)}
							disabled={locked || count < needed}
							onClick={() => run(action)}
						>
							<Icon />
						</button>
					);
				})}
			</div>
			{count < 3 && (
				<p className="sidebar__hint">{t(count < 2 ? 'sidebar.alignHint' : 'sidebar.distributeHint')}</p>
			)}
		</>
	);
}
