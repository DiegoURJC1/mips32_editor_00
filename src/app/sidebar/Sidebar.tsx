import { useRef, type DragEvent } from 'react';
import { useReactFlow, type XYPosition } from '@xyflow/react';
import { DownloadIcon, UploadIcon } from '@/components/icons/uiIcons';
import { PanelTab } from '@/components/panel-tab/PanelTab';
import { Button } from '@/components/ui/Button';
import { useProjectFile } from '@/app/useProjectFile';
import type { Diagram } from '@/flow/diagram';
import { PALETTE_MIME_TYPE } from '@/flow/palette';
import { useLabels } from '@/i18n/labels';
import { useSettingsStore } from '@/store/settingsStore';
import { useUiStore } from '@/store/uiStore';
import type { PaletteItem } from '../paletteItems';
import { AlignTools } from './AlignTools';
import { CanvasSettings } from './CanvasSettings';
import { DatapathChecks, ProblemSummary, StateChecks } from './CheckTools';
import { useDatapathProblems, useStateProblems } from './problems';
import { SidebarSection } from './SidebarSection';
import { ViewTools } from './ViewTools';
import './sidebar.css';

interface SidebarProps {
	diagram: Diagram;
	items: PaletteItem[];
	onAdd: (item: string, position: XYPosition) => void;
}

/** Soft hyphens let long names break inside a palette cell; names read aloud or in tooltips go without them. */
const withoutSoftHyphens = (text: string) => text.replace(/\u00AD/g, '');

function Palette({ items, onAdd }: Omit<SidebarProps, 'diagram'>) {
	const { t, message } = useLabels();
	const { screenToFlowPosition } = useReactFlow();
	const gridSize = useSettingsStore((state) => state.gridSize);
	const locked = useSettingsStore((state) => state.canvasLocked);
	const closeFloatingSidebar = useUiStore((state) => state.closeFloatingSidebar);
	const clicks = useRef(0);

	const onDragStart = (event: DragEvent, item: string) => {
		event.dataTransfer.setData(PALETTE_MIME_TYPE, item);
		event.dataTransfer.effectAllowed = 'copy';
	};

	/** Clicking an item adds it near the center of the canvas, shifting a bit each time. */
	const addAtCenter = (item: string) => {
		const canvas = document.querySelector('.flow-canvas')?.getBoundingClientRect();
		if (!canvas) return;
		const shift = (clicks.current++ % 5) * 2 * gridSize;
		const { x, y } = screenToFlowPosition({ x: canvas.left + canvas.width / 2, y: canvas.top + canvas.height / 2 });
		const snap = (value: number) => Math.round(value / gridSize) * gridSize;
		onAdd(item, { x: snap(x) + shift, y: snap(y) + shift });
		closeFloatingSidebar();
	};

	return (
		<>
			<p className="sidebar__hint">{t(locked ? 'canvas.unlockHint' : 'sidebar.componentsHint')}</p>
			<ul className="palette">
				{items.map(({ id, label, icon: ItemIcon }) => (
					<li key={id}>
						<button
							type="button"
							className="palette__item"
							draggable={!locked}
							disabled={locked}
							onDragStart={(event) => onDragStart(event, id)}
							onClick={() => addAtCenter(id)}
							aria-label={t('sidebar.addComponent', { name: withoutSoftHyphens(message(label)) })}
							title={t('sidebar.addComponent', { name: withoutSoftHyphens(message(label)) })}
							data-palette-item={id}
						>
							<ItemIcon size={32} strokePx={1.75} className="palette__icon" />
							<span className="palette__label">{message(label)}</span>
						</button>
					</li>
				))}
			</ul>
		</>
	);
}

function DatapathCheckSection() {
	const { t } = useLabels();
	const problems = useDatapathProblems();
	return (
		<SidebarSection id="check" title={t('sidebar.check')} badge={<ProblemSummary problems={problems} />}>
			<DatapathChecks problems={problems} />
		</SidebarSection>
	);
}

function StateCheckSection() {
	const { t } = useLabels();
	const problems = useStateProblems();
	return (
		<SidebarSection id="check" title={t('sidebar.check')} badge={<ProblemSummary problems={problems} />}>
			<StateChecks problems={problems} />
		</SidebarSection>
	);
}

/** Id of the side panel, named by the button that shows and hides it. */
export const SIDEBAR_ID = 'sidebar';

/** Component palette, canvas settings, view and checking tools, and project actions. */
export function Sidebar({ diagram, items, onAdd }: SidebarProps) {
	const { t } = useLabels();
	const openDialog = useUiStore((state) => state.openDialog);
	const open = useUiStore((state) => state.sidebarOpen);
	const toggle = useUiStore((state) => state.toggleSidebar);
	const { exportProject, importProject } = useProjectFile();

	return (
		<>
			<PanelTab
				side="start"
				open={open}
				onToggle={toggle}
				controls={SIDEBAR_ID}
				label={t(open ? 'canvas.hideSidebar' : 'canvas.showSidebar')}
			/>
			<aside
				id={SIDEBAR_ID}
				className={open ? 'sidebar' : 'sidebar sidebar--closed'}
				aria-label={t('sidebar.label')}
				inert={!open}
			>
				<SidebarSection id="components" title={t('sidebar.components')}>
					<Palette items={items} onAdd={onAdd} />
				</SidebarSection>
				<SidebarSection id="canvas" title={t('sidebar.canvas')}>
					<CanvasSettings diagram={diagram} />
				</SidebarSection>
				<SidebarSection id="view" title={t('sidebar.view')}>
					<ViewTools diagram={diagram} />
				</SidebarSection>
				{diagram === 'datapath' ? <DatapathCheckSection /> : <StateCheckSection />}
				<SidebarSection id="align" title={t('sidebar.align')}>
					<AlignTools diagram={diagram} />
				</SidebarSection>
				<SidebarSection id="project" title={t('sidebar.project')} className="sidebar__section--project">
					<p className="sidebar__hint">{t('sidebar.projectHint')}</p>
					<div className="sidebar__row">
						<Button icon={<DownloadIcon />} onClick={exportProject}>
							{t('sidebar.exportProject')}
						</Button>
						<Button icon={<UploadIcon />} onClick={() => void importProject()}>
							{t('sidebar.importProject')}
						</Button>
					</div>
					<Button variant="danger" onClick={() => openDialog('resetProject')}>
						{t('sidebar.resetProject')}
					</Button>
				</SidebarSection>
			</aside>
		</>
	);
}
