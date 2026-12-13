import {
	useCallback,
	useMemo,
	useRef,
	type ComponentType,
	type DragEvent,
	type MouseEvent,
	type ReactNode,
} from 'react';
import {
	Background,
	BackgroundVariant,
	MiniMap,
	ReactFlow,
	useReactFlow,
	useStore,
	type AriaLabelConfig,
	type Connection,
	type EdgeTypes,
	type IsValidConnection,
	type MiniMapNodeProps,
	type Node,
	type NodeTypes,
	type OnEdgesChange,
	type OnNodesChange,
	type XYPosition,
} from '@xyflow/react';
import { useTranslation } from 'react-i18next';
import { useResolvedTheme } from '@/app/theme';
import { useProjectStore } from '@/store/project/projectStore';
import { useSettingsStore } from '@/store/settingsStore';
import { useUiStore } from '@/store/uiStore';
import { CanvasToolbar } from './CanvasToolbar';
import { DiagramContext, wireListOf, type Diagram } from './diagram';
import { exportFlowImage } from './exportImage';
import { InitialFitView } from './InitialFitView';
import { gridDotGap } from './ports/geometry';
import { useAltKey } from './useAltKey';
import { useFitDiagram } from './useFitDiagram';
import { PALETTE_MIME_TYPE } from './palette';
import { ConnectionLine } from './wire/ConnectionLine';
import { useConnectionDraft } from './wire/connectionDraftStore';
import type { WireEdge as WireEdgeType } from './wire/types';
import { WireEdge } from './wire/WireEdge';
import '@xyflow/react/dist/style.css';
import './flow.css';

const edgeTypes: EdgeTypes = { wire: WireEdge };
const DELETE_KEYS = ['Backspace', 'Delete'];
const FIT_VIEW_OPTIONS = { padding: 0.08 };
const DOT_SIZE = 1.4;
/** Grid lines are drawn further apart than dots before they start doubling their spacing. */
const LINE_MIN_SPACING = 14;
/** React Flow's MIT license allows hiding its link on the canvas; the README credits it instead. */
const PRO_OPTIONS = { hideAttribution: true };

interface FlowCanvasProps<N extends Node> {
	diagram: Diagram;
	label: string;
	imageFileName: string;
	nodes: N[];
	edges: WireEdgeType[];
	nodeTypes: NodeTypes;
	onNodesChange: OnNodesChange<N>;
	onEdgesChange: OnEdgesChange<WireEdgeType>;
	onConnect: (connection: Connection, points: XYPosition[]) => void;
	isValidConnection: IsValidConnection<WireEdgeType>;
	/** Adds a palette item dropped on the canvas (items of other diagrams are ignored). */
	onDropItem: (item: string, position: XYPosition) => void;
	/** Draws a node in the minimap with a shape close to the one it has on the canvas. */
	minimapNode: ComponentType<MiniMapNodeProps>;
	children?: ReactNode;
}

/** React Flow canvas shared by the datapath and the state diagram. */
const hasModifier = (event: MouseEvent) => event.ctrlKey || event.metaKey || event.shiftKey;

export function FlowCanvas<N extends Node>({
	diagram,
	label,
	imageFileName,
	nodes,
	edges,
	nodeTypes,
	onNodesChange,
	onEdgesChange,
	onConnect,
	isValidConnection,
	onDropItem,
	minimapNode,
	children,
}: FlowCanvasProps<N>) {
	const { t } = useTranslation();
	const theme = useResolvedTheme();
	const gridSize = useSettingsStore((state) => state.gridSize);
	const snapToGrid = useSettingsStore((state) => state.snapToGrid);
	const gridStyle = useSettingsStore((state) => state.gridStyle);
	const showBusWidths = useSettingsStore((state) => state.showBusWidths);
	const portNames = useSettingsStore((state) => state.portNames);
	const showMinimap = useSettingsStore((state) => state.showMinimap);
	const locked = useSettingsStore((state) => state.canvasLocked);
	const altHeld = useAltKey();
	const zoom = useStore((state) => state.transform[2]);
	const gridGap = gridDotGap(gridSize, zoom, gridStyle === 'lines' ? LINE_MIN_SPACING : undefined);
	const selectBends = useProjectStore((state) => state.selectBends);
	const wireList = wireListOf(diagram);
	const selectionStart = useRef<{ x: number; y: number } | null>(null);
	const notify = useUiStore((state) => state.notify);
	const beginGesture = useProjectStore((state) => state.beginGesture);
	const endGesture = useProjectStore((state) => state.endGesture);
	const { screenToFlowPosition, getNodes, getEdges } = useReactFlow<N, WireEdgeType>();
	const containerRef = useRef<HTMLDivElement>(null);
	const fitDiagram = useFitDiagram(FIT_VIEW_OPTIONS);

	const ariaLabels = useMemo<Partial<AriaLabelConfig>>(
		() => ({
			'node.a11yDescription.default': t('canvas.nodeHelp'),
			'node.a11yDescription.keyboardDisabled': t('canvas.nodeHelp'),
			'node.a11yDescription.ariaLiveMessage': ({ x, y }) => t('canvas.nodeMoved', { x, y }),
			'edge.a11yDescription.default': t('canvas.edgeHelp'),
			'controls.ariaLabel': t('canvas.controls'),
			'controls.zoomIn.ariaLabel': t('canvas.zoomIn'),
			'controls.zoomOut.ariaLabel': t('canvas.zoomOut'),
			'minimap.ariaLabel': t('canvas.minimap'),
		}),
		[t],
	);

	const handleConnect = useCallback(
		(connection: Connection) => onConnect(connection, useConnectionDraft.getState().take()),
		[onConnect],
	);

	const handleDragOver = useCallback((event: DragEvent) => {
		if (!event.dataTransfer.types.includes(PALETTE_MIME_TYPE)) return;
		event.preventDefault();
		event.dataTransfer.dropEffect = 'copy';
	}, []);

	const handleDrop = useCallback(
		(event: DragEvent) => {
			const item = event.dataTransfer.getData(PALETTE_MIME_TYPE);
			if (!item || locked) return;
			event.preventDefault();
			const { x, y } = screenToFlowPosition({ x: event.clientX, y: event.clientY });
			onDropItem(item, { x: Math.round(x / gridSize) * gridSize, y: Math.round(y / gridSize) * gridSize });
		},
		[gridSize, locked, onDropItem, screenToFlowPosition],
	);

	const handleExport = useCallback(() => {
		if (!containerRef.current) return;
		exportFlowImage(containerRef.current, getNodes(), getEdges(), imageFileName).catch((error: unknown) => {
			console.error(error);
			notify(String(error), 'error');
		});
	}, [getEdges, getNodes, imageFileName, notify]);

	// A selection box also selects the bends inside it (see bendSelection.ts).
	const handleSelectionStart = useCallback(
		(event: MouseEvent) => {
			selectionStart.current = { x: event.clientX, y: event.clientY };
			selectBends(wireList, null);
		},
		[selectBends, wireList],
	);

	const handleSelectionEnd = useCallback(
		(event: MouseEvent) => {
			const start = selectionStart.current;
			selectionStart.current = null;
			if (!start) return;
			const a = screenToFlowPosition(start);
			const b = screenToFlowPosition({ x: event.clientX, y: event.clientY });
			const rect = {
				x: Math.min(a.x, b.x),
				y: Math.min(a.y, b.y),
				width: Math.abs(a.x - b.x),
				height: Math.abs(a.y - b.y),
			};
			if (rect.width > 0 || rect.height > 0) selectBends(wireList, rect);
		},
		[screenToFlowPosition, selectBends, wireList],
	);

	/** A plain click starts a new selection, so the bends selected before are left out. */
	const clearBends = useCallback(
		(event: MouseEvent) => {
			if (!hasModifier(event)) selectBends(wireList, null);
		},
		[selectBends, wireList],
	);

	const className = [
		'flow-canvas',
		!showBusWidths && 'flow-canvas--no-bus-widths',
		portNames !== 'always' && `flow-canvas--port-names-${portNames}`,
		locked && 'flow-canvas--locked',
	]
		.filter(Boolean)
		.join(' ');

	return (
		<DiagramContext.Provider value={diagram}>
			<div className={className} ref={containerRef}>
				<ReactFlow<N, WireEdgeType>
					aria-label={label}
					nodes={nodes}
					edges={edges}
					nodeTypes={nodeTypes}
					edgeTypes={edgeTypes}
					onNodesChange={onNodesChange}
					onEdgesChange={onEdgesChange}
					onNodeDragStart={beginGesture}
					onNodeDragStop={endGesture}
					onConnect={handleConnect}
					isValidConnection={isValidConnection}
					onDragOver={handleDragOver}
					onDrop={handleDrop}
					connectionLineComponent={ConnectionLine}
					colorMode={theme}
					onSelectionStart={handleSelectionStart}
					onSelectionEnd={handleSelectionEnd}
					onPaneClick={clearBends}
					onNodeClick={clearBends}
					onEdgeClick={clearBends}
					snapToGrid={snapToGrid && !altHeld}
					snapGrid={[gridSize, gridSize]}
					nodesDraggable={!locked}
					nodesConnectable={!locked}
					deleteKeyCode={locked ? null : DELETE_KEYS}
					zoomOnDoubleClick={false}
					minZoom={0.2}
					maxZoom={2.5}
					proOptions={PRO_OPTIONS}
					ariaLabelConfig={ariaLabels}
				>
					{/* Every dot or crossing is a point of the snap grid (the offsets put them on multiples of the gap). */}
					{gridStyle === 'dots' && (
						<Background
							variant={BackgroundVariant.Dots}
							gap={gridGap}
							size={DOT_SIZE}
							offset={(DOT_SIZE + gridGap) / 2}
						/>
					)}
					{gridStyle === 'lines' && (
						<Background variant={BackgroundVariant.Lines} gap={gridGap} lineWidth={0.6} />
					)}
					<CanvasToolbar onFitView={fitDiagram} onExportImage={handleExport} />
					{showMinimap && (
						<MiniMap<N> pannable zoomable nodeComponent={minimapNode} position="bottom-right" />
					)}
					<InitialFitView options={FIT_VIEW_OPTIONS} />
					{children}
				</ReactFlow>
			</div>
		</DiagramContext.Provider>
	);
}
