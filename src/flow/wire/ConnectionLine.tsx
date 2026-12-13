import { useEffect, useState } from 'react';
import type { ConnectionLineComponentProps } from '@xyflow/react';
import { useConnectionDraft } from './connectionDraftStore';
import { portCenter } from '../ports/geometry';
import { distance, polylinePath } from './path';

/** Minimum distance between bends added while holding Space. */
const BEND_SPACING = 25;

/**
 * Line drawn while connecting two ports. Holding Space adds a bend wherever the pointer
 * moves, so wires can be routed while they are drawn.
 */
export function ConnectionLine({
	fromX,
	fromY,
	fromPosition,
	toX,
	toY,
	toPosition,
	toHandle,
	connectionStatus,
}: ConnectionLineComponentProps) {
	// Wires start and end at the centers of the ports, as drawn wires do.
	const from = portCenter(fromX, fromY, fromPosition);
	const to = toHandle ? portCenter(toX, toY, toPosition) : { x: toX, y: toY };
	const { points, setPoints } = useConnectionDraft();
	const [addingBends, setAddingBends] = useState(false);

	useEffect(() => {
		const onKey = (pressed: boolean) => (event: KeyboardEvent) => {
			if (event.key !== ' ') return;
			event.preventDefault();
			setAddingBends(pressed);
		};
		const onKeyDown = onKey(true);
		const onKeyUp = onKey(false);
		setPoints([]);
		window.addEventListener('keydown', onKeyDown);
		window.addEventListener('keyup', onKeyUp);
		return () => {
			window.removeEventListener('keydown', onKeyDown);
			window.removeEventListener('keyup', onKeyUp);
		};
	}, [setPoints]);

	const last = points.at(-1) ?? from;
	const shouldAddBend = addingBends && distance(last, to) > BEND_SPACING;

	useEffect(() => {
		if (shouldAddBend) setPoints([...points, { x: to.x, y: to.y }]);
	}, [shouldAddBend, points, setPoints, to.x, to.y]);

	return (
		<g>
			<path
				className={`wire-connection-line ${connectionStatus === 'invalid' ? 'wire-connection-line--invalid' : ''}`}
				fill="none"
				d={polylinePath([from, ...points, to])}
			/>
		</g>
	);
}
