import { useCallback, useEffect, useMemo, useState } from 'react';
import { BaseEdge, useReactFlow, useStore, type EdgeProps, type Node, type XYPosition } from '@xyflow/react';
import { useTranslation } from 'react-i18next';
import { useProjectStore } from '@/store/project/projectStore';
import { useSettingsStore } from '@/store/settingsStore';
import { useDiagram, wireListOf } from '../diagram';
import { portCenter } from '../ports/geometry';
import { moveSelectedBends } from './bendSelection';
import { editablePoints, polylinePath, type EditablePoint } from './path';
import type { WireEdge as WireEdgeType, WirePoint } from './types';
import { WIRE_ARROW_MARKER_ID, useWireAppearance } from './wireAppearance';
import './wire.css';

const KEYBOARD_STEP = 5;

/**
 * A wire drawn as a polyline. When it (or one of its nodes) is selected its bends can be
 * dragged, new bends can be created from the midpoints of each segment and bends can be
 * removed with a right click or the Delete key. Ctrl, Cmd or Shift + click selects several
 * bends, which then move together (also with the nodes selected with them).
 */
export function WireEdge({
	id,
	source,
	target,
	sourceX,
	sourceY,
	targetX,
	targetY,
	sourcePosition,
	targetPosition,
	selected,
	data,
}: EdgeProps<WireEdgeType>) {
	const { t } = useTranslation();
	const { setEdges, screenToFlowPosition } = useReactFlow<Node, WireEdgeType>();
	const { statusOf, arrowHeads } = useWireAppearance();
	const gridSize = useSettingsStore((state) => state.gridSize);
	const snapToGrid = useSettingsStore((state) => state.snapToGrid);
	const locked = useSettingsStore((state) => state.canvasLocked);
	const toggleBend = useProjectStore((state) => state.toggleBend);
	const wireList = wireListOf(useDiagram());
	const beginGesture = useProjectStore((state) => state.beginGesture);
	const endGesture = useProjectStore((state) => state.endGesture);
	const status = statusOf?.(id);
	const bends = useMemo(() => data?.points ?? [], [data?.points]);
	const [draggingId, setDraggingId] = useState<string | null>(null);

	const showPoints = useStore(
		(store) => !!selected || !!store.nodeLookup.get(source)?.selected || !!store.nodeLookup.get(target)?.selected,
	);

	const updatePoints = useCallback(
		(update: (points: WirePoint[]) => WirePoint[]) =>
			setEdges((edges) =>
				edges.map((edge) =>
					edge.id === id
						? { ...edge, data: { ...edge.data, points: update(edge.data?.points ?? []) } }
						: edge,
				),
			),
		[id, setEdges],
	);

	/** Snaps to the grid unless snapping is off or Alt is held. */
	const snap = useCallback(
		({ x, y }: XYPosition, free: boolean): XYPosition =>
			!snapToGrid || free
				? { x: Math.round(x), y: Math.round(y) }
				: { x: Math.round(x / gridSize) * gridSize, y: Math.round(y / gridSize) * gridSize },
		[gridSize, snapToGrid],
	);

	/** Moves a bend; a selected bend takes every other selected bend along. */
	const movePoint = useCallback(
		(pointId: string, position: XYPosition) =>
			setEdges((edges) => {
				const point = edges.find((edge) => edge.id === id)?.data?.points?.find((p) => p.id === pointId);
				if (!point) return edges;
				if (point.selected) return moveSelectedBends(edges, position.x - point.x, position.y - point.y);
				return edges.map((edge) =>
					edge.id === id
						? {
								...edge,
								data: {
									...edge.data,
									points: (edge.data?.points ?? []).map((p) =>
										p.id === pointId ? { ...p, ...position } : p,
									),
								},
							}
						: edge,
				);
			}),
		[id, setEdges],
	);

	const removePoint = useCallback(
		(pointId: string) => updatePoints((points) => points.filter((p) => p.id !== pointId)),
		[updatePoints],
	);

	const startDrag = (point: EditablePoint) => {
		beginGesture();
		if (point.active) {
			setDraggingId(point.id);
			return;
		}
		const created: WirePoint = { id: crypto.randomUUID(), x: point.x, y: point.y, active: true };
		updatePoints((points) => [...points.slice(0, point.insertAt), created, ...points.slice(point.insertAt)]);
		setDraggingId(created.id);
	};

	useEffect(() => {
		if (!draggingId) return;
		const onMove = (event: PointerEvent) =>
			movePoint(draggingId, snap(screenToFlowPosition({ x: event.clientX, y: event.clientY }), event.altKey));
		const onUp = () => {
			setDraggingId(null);
			endGesture();
		};
		window.addEventListener('pointermove', onMove);
		window.addEventListener('pointerup', onUp, { once: true });
		return () => {
			window.removeEventListener('pointermove', onMove);
			window.removeEventListener('pointerup', onUp);
		};
	}, [draggingId, movePoint, screenToFlowPosition, snap, endGesture]);

	const sourcePoint = portCenter(sourceX, sourceY, sourcePosition);
	const targetPoint = portCenter(targetX, targetY, targetPosition);
	const path = polylinePath([sourcePoint, ...bends, targetPoint]);
	// Selecting a node reveals the bends of its wires; new bends can be inserted once the wire itself is selected.
	const points =
		showPoints && !locked
			? editablePoints(sourcePoint, bends, targetPoint).filter((point) => selected || point.active)
			: [];

	const className = [
		'wire',
		status?.control && 'wire--control',
		status?.mismatch && 'wire--mismatch',
		status?.activity && `wire--${status.activity}`,
		selected && 'wire--selected',
	]
		.filter(Boolean)
		.join(' ');

	return (
		<>
			<BaseEdge
				id={id}
				path={path}
				className={className}
				markerEnd={arrowHeads ? `url(#${WIRE_ARROW_MARKER_ID})` : undefined}
			/>
			{points.map((point) => (
				<circle
					key={point.id}
					className={`wire-point nodrag nopan ${point.active ? 'wire-point--active' : ''} ${
						selected && point.selected ? 'wire-point--selected' : ''
					} ${className}`}
					cx={point.x}
					cy={point.y}
					r={point.active ? 4.5 : 3.5}
					tabIndex={point.active ? 0 : -1}
					role={point.active ? 'button' : undefined}
					aria-label={point.active ? t('canvas.wireBend') : undefined}
					aria-pressed={point.active ? !!(selected && point.selected) : undefined}
					onPointerDown={(event) => {
						if (event.button !== 0) return;
						event.stopPropagation();
						// Ctrl, Cmd or Shift + click adds the bend to the selection, to move several at once.
						if (point.active && (event.ctrlKey || event.metaKey || event.shiftKey)) {
							toggleBend(wireList, id, point.id);
							return;
						}
						startDrag(point);
					}}
					onContextMenu={(event) => {
						event.preventDefault();
						if (point.active) removePoint(point.id);
					}}
					onKeyDown={(event) => {
						if (!point.active) return;
						const moves: Record<string, XYPosition> = {
							ArrowLeft: { x: point.x - KEYBOARD_STEP, y: point.y },
							ArrowRight: { x: point.x + KEYBOARD_STEP, y: point.y },
							ArrowUp: { x: point.x, y: point.y - KEYBOARD_STEP },
							ArrowDown: { x: point.x, y: point.y + KEYBOARD_STEP },
						};
						if (event.key === 'Delete' || event.key === 'Backspace') {
							event.stopPropagation();
							removePoint(point.id);
						} else if (moves[event.key]) {
							event.preventDefault();
							event.stopPropagation();
							movePoint(point.id, moves[event.key]!);
						}
					}}
				/>
			))}
		</>
	);
}
