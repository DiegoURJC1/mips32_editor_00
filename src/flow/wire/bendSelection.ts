import type { XYPosition } from '@xyflow/react';
import type { WireEdge, WirePoint } from './types';

export interface Rect {
	x: number;
	y: number;
	width: number;
	height: number;
}

const contains = (rect: Rect, { x, y }: XYPosition) =>
	x >= rect.x && x <= rect.x + rect.width && y >= rect.y && y <= rect.y + rect.height;

function mapPoints(wire: WireEdge, update: (point: WirePoint) => WirePoint): WireEdge {
	const points = wire.data?.points ?? [];
	let changed = false;
	const next = points.map((point) => {
		const updated = update(point);
		changed ||= updated !== point;
		return updated;
	});
	return changed ? { ...wire, data: { ...wire.data, points: next } } : wire;
}

const setSelected = (point: WirePoint, selected: boolean): WirePoint =>
	!!point.selected === selected ? point : { ...point, selected: selected || undefined };

/** Returns `next` only if some wire changed, so the store can skip updates that change nothing. */
const keepIfSame = (wires: WireEdge[], next: WireEdge[]) => (next.every((wire, i) => wire === wires[i]) ? wires : next);

/** Deselects every bend. */
export function clearBendSelection(wires: WireEdge[]): WireEdge[] {
	return keepIfSame(
		wires,
		wires.map((wire) => mapPoints(wire, (point) => setSelected(point, false))),
	);
}

/**
 * Selects the bends inside a selection box, and the wires they belong to (React Flow only
 * selects the wires of the nodes in the box).
 */
export function selectBendsInside(wires: WireEdge[], rect: Rect): WireEdge[] {
	return keepIfSame(
		wires,
		wires.map((wire) => {
			const updated = mapPoints(wire, (point) =>
				setSelected(point, point.active !== false && contains(rect, point)),
			);
			const hasSelected = updated.data?.points.some((point) => point.selected);
			return hasSelected && !updated.selected ? { ...updated, selected: true } : updated;
		}),
	);
}

/** Adds a bend to the selection or takes it out (Ctrl, Cmd or Shift + click); its wire stays selected. */
export function toggleBend(wires: WireEdge[], wireId: string, pointId: string): WireEdge[] {
	return wires.map((wire) =>
		wire.id === wireId
			? {
					...mapPoints(wire, (point) => (point.id === pointId ? setSelected(point, !point.selected) : point)),
					selected: true,
				}
			: wire,
	);
}

/** Bends of a wire that is no longer selected are deselected too. */
export function withoutStaleBendSelection(wires: WireEdge[]): WireEdge[] {
	return keepIfSame(
		wires,
		wires.map((wire) => (wire.selected ? wire : mapPoints(wire, (point) => setSelected(point, false)))),
	);
}

/** Moves the selected bends of the selected wires. */
export function moveSelectedBends(wires: WireEdge[], dx: number, dy: number): WireEdge[] {
	if (dx === 0 && dy === 0) return wires;
	return keepIfSame(
		wires,
		wires.map((wire) =>
			wire.selected
				? mapPoints(wire, (point) => (point.selected ? { ...point, x: point.x + dx, y: point.y + dy } : point))
				: wire,
		),
	);
}

/**
 * Keeps the wires in shape when nodes move: a wire whose two ends moved the same distance
 * moves with them, bends and all, and the selected bends of the selected wires follow the
 * nodes dragged together with them.
 */
export function moveWiresWithNodes(
	wires: WireEdge[],
	before: ReadonlyArray<{ id: string; position: XYPosition }>,
	after: ReadonlyArray<{ id: string; position: XYPosition }>,
): WireEdge[] {
	const previous = new Map(before.map((node) => [node.id, node.position]));
	const deltas = new Map<string, XYPosition>();
	for (const node of after) {
		const old = previous.get(node.id);
		if (old && (old.x !== node.position.x || old.y !== node.position.y)) {
			deltas.set(node.id, { x: node.position.x - old.x, y: node.position.y - old.y });
		}
	}
	const [groupDelta] = deltas.values();
	if (!groupDelta) return wires;
	return keepIfSame(
		wires,
		wires.map((wire) => {
			const source = deltas.get(wire.source);
			const target = deltas.get(wire.target);
			const whole = source && target && source.x === target.x && source.y === target.y ? source : null;
			if (whole) return mapPoints(wire, (point) => ({ ...point, x: point.x + whole.x, y: point.y + whole.y }));
			if (!wire.selected) return wire;
			return mapPoints(wire, (point) =>
				point.selected ? { ...point, x: point.x + groupDelta.x, y: point.y + groupDelta.y } : point,
			);
		}),
	);
}
