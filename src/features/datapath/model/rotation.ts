import { type PortSide, type PortSpec } from '@/domain/ports';
import type { Size } from '@/domain/controlUnitLayout';

/** Clockwise quarter turns of a component, in degrees. */
export const ROTATIONS = [0, 90, 180, 270] as const;
export type Rotation = (typeof ROTATIONS)[number];

export function isRotation(value: unknown): value is Rotation {
	return (ROTATIONS as readonly unknown[]).includes(value);
}

/** The next quarter turn to the right. */
export function nextRotation(rotation: Rotation = 0): Rotation {
	return ROTATIONS[(ROTATIONS.indexOf(rotation) + 1) % ROTATIONS.length]!;
}

/** Whether a rotation lays the component on its side, swapping its width and height. */
export function isSideways(rotation: Rotation = 0): boolean {
	return rotation === 90 || rotation === 270;
}

export function rotateSize(size: Size, rotation: Rotation = 0): Size {
	return isSideways(rotation) ? { width: size.height, height: size.width } : size;
}

/** Side a port faces after a quarter turn to the right. */
const TURN_RIGHT: Record<PortSide, PortSide> = { left: 'top', top: 'right', right: 'bottom', bottom: 'left' };

/** Center of a port relative to the top-left corner of a component of the given size. */
function portCenter({ side, offset }: PortSpec, { width, height }: Size): [x: number, y: number] {
	switch (side) {
		case 'left':
			return [0, offset?.top ?? height / 2];
		case 'right':
			return [width, offset?.top ?? height / 2];
		case 'top':
			return [offset?.left ?? width / 2, 0];
		case 'bottom':
			return [offset?.left ?? width / 2, height];
	}
}

/** A port after turning its component a quarter to the right, around the component's center. */
function turnRight(port: PortSpec, size: Size): PortSpec {
	const [x, y] = portCenter(port, size);
	// In the turned component, of size height × width, the point (x, y) moves to (height − y, x).
	const side = TURN_RIGHT[port.side];
	const center = { x: size.height - y, y: x };
	const offset = side === 'left' || side === 'right' ? { top: center.y } : { left: center.x };
	return { ...port, side, offset };
}

/**
 * Ports of a component turned by `rotation`, given its ports and size before turning. Each port
 * keeps its place on the outline, so wires stay attached to the same point of the drawing.
 */
export function rotatePorts(ports: readonly PortSpec[], size: Size, rotation: Rotation = 0): PortSpec[] {
	let current = [...ports];
	let currentSize = size;
	for (let turn = 0; turn < ROTATIONS.indexOf(rotation); turn++) {
		current = current.map((port) => turnRight(port, currentSize));
		currentSize = rotateSize(currentSize, 90);
	}
	return current;
}
