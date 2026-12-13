import { signalsOnSide, type ControlSignal } from './controlSignals';
import { snapUp10 } from './ports';

export interface Size {
	width: number;
	height: number;
}

export interface PlacedSignal {
	signal: ControlSignal;
	top: number;
	left: number;
}

export const CONTROL_UNIT_WIDTH = 160;
const MIN_HEIGHT = 220;
const PORT_SPACING = 26;
/** The outline is drawn inside the box (see `.schematic`), so its center line is this far in. */
const OUTLINE_INSET = 1;
/** Samples of each half of the ellipse used to measure its length. */
const SAMPLES = 360;

/** The control unit grows vertically when it has many outputs on one side; its size stays on the grid. */
export function controlUnitSize(signals: readonly ControlSignal[]): Size {
	const perSide = Math.max(signalsOnSide(signals, 'left').length, signalsOnSide(signals, 'right').length);
	return { width: CONTROL_UNIT_WIDTH, height: Math.max(MIN_HEIGHT, snapUp10((perSide + 1) * PORT_SPACING)) };
}

/** The ellipse the ports sit on: the center line of the control unit's outline. */
export function controlUnitEllipse({ width, height }: Size) {
	return { cx: width / 2, cy: height / 2, rx: width / 2 - OUTLINE_INSET, ry: height / 2 - OUTLINE_INSET };
}

/** Point of the left half of the ellipse at angle `t`, from the top pole (0) to the bottom one (π). */
function leftPoint(size: Size, t: number) {
	const { cx, cy, rx, ry } = controlUnitEllipse(size);
	return { left: cx - rx * Math.sin(t), top: cy - ry * Math.cos(t) };
}

/**
 * Points that split the left half of the ellipse into `count + 1` arcs of the same length, so
 * neighbouring ports are the same distance apart and the poles stay free (the opcode enters
 * at the bottom one).
 */
function evenlySpaced(size: Size, count: number) {
	const lengths = [0];
	let previous = leftPoint(size, 0);
	for (let i = 1; i <= SAMPLES; i++) {
		const point = leftPoint(size, (Math.PI * i) / SAMPLES);
		lengths.push(lengths[i - 1]! + Math.hypot(point.left - previous.left, point.top - previous.top));
		previous = point;
	}
	const total = lengths[SAMPLES]!;
	return Array.from({ length: count }, (_, index) => {
		const target = (total * (index + 1)) / (count + 1);
		let i = 1;
		while (lengths[i]! < target) i++;
		const fraction = (target - lengths[i - 1]!) / (lengths[i]! - lengths[i - 1]!);
		return leftPoint(size, (Math.PI * (i - 1 + fraction)) / SAMPLES);
	});
}

/** Places the output ports on the left and right halves of the control unit's ellipse, evenly spaced. */
export function layoutControlSignals(signals: readonly ControlSignal[], size: Size): PlacedSignal[] {
	const place = (side: 'left' | 'right') => {
		const onSide = signalsOnSide(signals, side);
		return evenlySpaced(size, onSide.length).map(({ left, top }, index) => ({
			signal: onSide[index]!,
			top: Math.round(top * 100) / 100,
			left: Math.round((side === 'left' ? left : size.width - left) * 100) / 100,
		}));
	};
	return [...place('left'), ...place('right')];
}
