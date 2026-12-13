import { memo } from 'react';
import { useInternalNode, type MiniMapNodeProps } from '@xyflow/react';
import { BLOCKS } from './model/blocks';
import type { DatapathNode } from './model/types';
import { AluShape, GATE_SHAPES } from './nodes/shapes';

/** Silhouette of a datapath component in the minimap, close to its shape on the canvas. */
export const DatapathMinimapNode = memo(function DatapathMinimapNode({
	id,
	x,
	y,
	width,
	height,
	selected,
}: MiniMapNodeProps) {
	// The node as the project stores it, so its type narrows its data.
	const node = useInternalNode<DatapathNode>(id)?.internals.userNode;
	if (!node) return null;
	const box = { x, y, width, height };
	const className = (...modifiers: string[]) =>
		[
			'minimap-node',
			...modifiers.map((modifier) => `minimap-node--${modifier}`),
			selected && 'minimap-node--selected',
		]
			.filter(Boolean)
			.join(' ');
	const ellipse = (modifier?: string) => (
		<ellipse
			className={className(...(modifier ? [modifier] : []))}
			cx={x + width / 2}
			cy={y + height / 2}
			rx={width / 2}
			ry={height / 2}
		/>
	);

	switch (node.type) {
		case 'alu':
			return <AluShape {...box} className={className('svg')} />;
		case 'gate': {
			const Shape = GATE_SHAPES[node.data.gate];
			// A flipped gate is mirrored around the vertical axis of its box, then turned around its center.
			const transform = [
				node.data.rotation && `rotate(${node.data.rotation} ${x + width / 2} ${y + height / 2})`,
				node.data.flipped && `matrix(-1 0 0 1 ${2 * x + width} 0)`,
			]
				.filter(Boolean)
				.join(' ');
			return (
				<g transform={transform || undefined}>
					<Shape {...box} className={className('svg')} />
				</g>
			);
		}
		case 'mux':
			return <rect {...box} rx={width / 2} className={className()} />;
		case 'constant':
			return <rect {...box} rx={4} className={className('constant')} />;
		case 'controlUnit':
			return ellipse('control');
		case 'block': {
			const definition = BLOCKS[node.data.block];
			if (definition.shape === 'ellipse') return ellipse(definition.control ? 'control' : undefined);
			return <rect {...box} rx={6} className={className(...(definition.control ? ['control'] : []))} />;
		}
		default:
			return <rect {...box} rx={6} className={className()} />;
	}
});
