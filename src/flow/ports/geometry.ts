import { Position, type XYPosition } from '@xyflow/react';

/** Width and height of a port in px; `.port.react-flow__handle` in flow.css draws it this size. */
export const PORT_SIZE = 9;

/**
 * Center of a port from the point where React Flow attaches wires, which is the outer edge of the
 * handle. Ports are centered on grid points, so wires end there and their last segments can be
 * straight lines along the grid.
 */
export function portCenter(x: number, y: number, position: Position): XYPosition {
	const half = PORT_SIZE / 2;
	switch (position) {
		case Position.Left:
			return { x: x + half, y };
		case Position.Right:
			return { x: x - half, y };
		case Position.Top:
			return { x, y: y + half };
		case Position.Bottom:
			return { x, y: y - half };
	}
}

/** Smallest multiple of the grid step, by powers of two, whose dots stay `minSpacing` px apart on screen. */
export function gridDotGap(gridSize: number, zoom: number, minSpacing = 8): number {
	let gap = gridSize;
	while (gap * zoom < minSpacing) gap *= 2;
	return gap;
}
