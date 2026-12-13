import { ReactFlowProvider } from '@xyflow/react';
import { DatapathCanvas } from '@/features/datapath/DatapathCanvas';
import { DatapathInspector } from '@/features/datapath/DatapathInspector';
import { DatapathModelProvider } from '@/features/datapath/DatapathModel';
import { useAddDatapathItem } from '@/features/datapath/useAddDatapathItem';
import { StateDiagramCanvas } from '@/features/state-diagram/StateDiagramCanvas';
import { StateInspector } from '@/features/state-diagram/StateInspector';
import { useAddStateItem } from '@/features/state-diagram/useAddStateItem';
import { TruthTableView } from '@/features/truth-table/TruthTableView';
import { useState } from 'react';
import { VIEW_ORDER, useUiStore, type View } from '@/store/uiStore';
import { Dialogs } from './Dialogs';
import { DATAPATH_PALETTE_ITEMS, STATE_PALETTE_ITEMS } from './paletteItems';
import { Sidebar } from './sidebar/Sidebar';
import { useDocumentTheme } from './theme';
import { useHistoryShortcuts } from './useHistoryShortcuts';
import { Toaster } from './Toaster';
import { TopBar } from './TopBar';
import { VIEW_PANEL_ID, viewTabId } from './views';
import './app.css';

function DatapathEditor() {
	const addItem = useAddDatapathItem();
	return (
		<ReactFlowProvider>
			<DatapathModelProvider>
				<div className="editor">
					<Sidebar diagram="datapath" items={DATAPATH_PALETTE_ITEMS} onAdd={addItem} />
					<DatapathCanvas />
					<DatapathInspector />
				</div>
			</DatapathModelProvider>
		</ReactFlowProvider>
	);
}

function StateDiagramEditor() {
	const addItem = useAddStateItem();
	return (
		<ReactFlowProvider>
			<div className="editor">
				<Sidebar diagram="states" items={STATE_PALETTE_ITEMS} onAdd={addItem} />
				<StateDiagramCanvas />
				<StateInspector />
			</div>
		</ReactFlowProvider>
	);
}

type Direction = 'none' | 'forward' | 'back';

/** Remembers the view shown and the direction of the last change, so the new view slides in from that side. */
function useViewChange(view: View): Direction {
	const [shown, setShown] = useState<{ view: View; direction: Direction }>({ view, direction: 'none' });
	if (shown.view !== view) {
		const forward = VIEW_ORDER.indexOf(view) > VIEW_ORDER.indexOf(shown.view);
		setShown({ view, direction: forward ? 'forward' : 'back' });
	}
	return shown.view === view ? shown.direction : 'none';
}

export function App() {
	useDocumentTheme();
	useHistoryShortcuts();
	const view = useUiStore((state) => state.view);
	const direction = useViewChange(view);
	return (
		<div className="app">
			<TopBar />
			<main id={VIEW_PANEL_ID} className="app__main" role="tabpanel" aria-labelledby={viewTabId(view)}>
				{/* Keyed by view, so each change mounts the new view and plays its entrance. */}
				<div key={view} className="app__view" data-direction={direction}>
					{view === 'datapath' && <DatapathEditor />}
					{view === 'states' && <StateDiagramEditor />}
					{view === 'table' && <TruthTableView />}
				</div>
			</main>
			<Dialogs />
			<Toaster />
		</div>
	);
}
