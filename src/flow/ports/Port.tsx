import { memo, type CSSProperties } from 'react';
import { Handle, Position, useNodeConnections } from '@xyflow/react';
import type { PortReport } from '@/domain/bitWidthAnalysis';
import type { PortSide, PortSpec } from '@/domain/ports';
import { useLabels } from '@/i18n/labels';

const POSITIONS: Record<PortSide, Position> = {
	top: Position.Top,
	right: Position.Right,
	bottom: Position.Bottom,
	left: Position.Left,
};

type LabelDirection = 'east' | 'west' | 'south' | 'north';

/** Labels go inside the node, or outside when `labelOutside` is set. */
function labelDirection(side: PortSide, outside = false): LabelDirection {
	const inside: Record<PortSide, LabelDirection> = { left: 'east', right: 'west', top: 'south', bottom: 'north' };
	const flip: Record<LabelDirection, LabelDirection> = { east: 'west', west: 'east', south: 'north', north: 'south' };
	return outside ? flip[inside[side]] : inside[side];
}

/** How React Flow centers a handle on each side (see its `.react-flow__handle-*` styles). */
const SIDE_SHIFT: Record<PortSide, { x: string; y: string }> = {
	top: { x: '-50%', y: '-50%' },
	right: { x: '50%', y: '-50%' },
	bottom: { x: '-50%', y: '50%' },
	left: { x: '-50%', y: '-50%' },
};

/**
 * Places the center of the port at its offset. React Flow anchors a handle by the edge that faces
 * outwards, so an offset along the other axis (e.g. `top` on the bottom side) would move its
 * center by half its size; the transform is set here so the offset always names the center.
 */
function offsetStyle({ offset, side }: PortSpec): CSSProperties | undefined {
	if (!offset) return undefined;
	const { top, left } = offset;
	const x = left !== undefined ? '-50%' : SIDE_SHIFT[side].x;
	const y = top !== undefined ? '-50%' : SIDE_SHIFT[side].y;
	return {
		...(top !== undefined && { top, bottom: 'auto' }),
		...(left !== undefined && { left, right: 'auto' }),
		transform: `translate(${x}, ${y})`,
	};
}

interface PortProps {
	port: PortSpec;
	report?: PortReport;
	/** Show the bus width next to the label. */
	showBits?: boolean;
	/** Value the port has in the highlighted state, shown instead of its width. */
	value?: string;
}

/** A connection point of a node, with its label, bus width and validation status. */
export const Port = memo(function Port({ port, report, showBits = true, value }: PortProps) {
	const { t, label } = useLabels();
	const connections = useNodeConnections({ handleType: port.direction, handleId: port.id });
	const connectable = port.maxConnections === undefined || connections.length < port.maxConnections;
	const text = label(port.label);
	// A bare bus width is drawn outside, next to the wire, so it never covers the component's own label.
	const busOnly = !text;
	const outside = port.labelOutside === true || busOnly;
	const name = label(port.name ?? port.label).replace(/\n/g, ' ');
	const status = report?.status;
	const invalid = status === 'mismatch' || status === 'unconnected';
	// A wire's width is already shown at its source; inputs only repeat it when something is wrong.
	const bits = showBits && port.bits !== null && !(busOnly && port.direction === 'target' && status === 'ok');

	const widthText = port.bits !== null ? ` (${t('common.bitCount', { count: port.bits })})` : '';
	const statusText = invalid
		? `\n${t(`inspector.portStatus.${status}`, { received: report?.received ?? 0, expected: report?.expected ?? 0 })}`
		: '';

	const className = [
		'port',
		port.kind === 'control' && 'port--control',
		status === 'mismatch' && 'port--mismatch',
		status === 'unconnected' && 'port--unconnected',
		value !== undefined && 'port--valued',
	]
		.filter(Boolean)
		.join(' ');

	return (
		<Handle
			id={port.id}
			type={port.direction}
			position={POSITIONS[port.side]}
			isConnectable={connectable}
			className={className}
			style={offsetStyle(port)}
			title={`${name}${widthText}${statusText}`}
			data-port={port.id}
			data-status={status}
		>
			{(text || bits || value !== undefined) && (
				<span
					className={[
						'port__label',
						`port__label--${labelDirection(port.side, outside)}`,
						outside && 'port__label--outside',
						busOnly && 'port__label--bus',
					]
						.filter(Boolean)
						.join(' ')}
				>
					{text && <span className="port__name">{text}</span>}
					{value !== undefined ? (
						<span className="port__value">= {value}</span>
					) : (
						bits && <span className="port__bits">[{port.bits}]</span>
					)}
				</span>
			)}
		</Handle>
	);
});
