import { memo } from 'react';
import type { MiniMapNodeProps } from '@xyflow/react';

/** A state in the minimap: its rounded box with the number badge on the top left corner. */
export const StateMinimapNode = memo(function StateMinimapNode({ x, y, width, height, selected }: MiniMapNodeProps) {
	const className = `minimap-node${selected ? ' minimap-node--selected' : ''}`;
	return (
		<g>
			<rect className={className} x={x} y={y} width={width} height={height} rx={Math.min(28, height / 2)} />
			<circle className="minimap-node minimap-node--badge" cx={x + 2} cy={y + 2} r={16} />
		</g>
	);
});
