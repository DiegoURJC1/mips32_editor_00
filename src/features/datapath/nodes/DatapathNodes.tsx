import { memo } from 'react';
import type { NodeProps } from '@xyflow/react';
import { useTranslation } from 'react-i18next';
import { controlUnitSize } from '@/domain/controlUnitLayout';
import { translate } from '@/i18n/labels';
import { useProjectStore } from '@/store/project/projectStore';
import { BLOCKS } from '../model/blocks';
import { ALU_SIZE, CONSTANT_SIZE, GATE_SIZE, muxSize } from '../model/ports';
import { isSideways, rotateSize, type Rotation } from '../model/rotation';
import type { AluNode, BlockNode, ConstantNode, ControlUnitNode, GateNode, MuxNode } from '../model/types';
import { NodePorts } from './NodePorts';
import { AluShape, GATE_SHAPES } from './shapes';
import './nodes.css';

export const BlockNodeView = memo(function BlockNodeView({ id, data }: NodeProps<BlockNode>) {
	const { t } = useTranslation();
	const definition = BLOCKS[data.block];
	const className = [
		'schematic',
		`schematic--${data.block}`,
		definition.shape === 'ellipse' && 'schematic--ellipse',
		definition.control && 'schematic--control',
		`schematic--label-${definition.labelPlacement}`,
	]
		.filter(Boolean)
		.join(' ');
	return (
		<div className={className} style={definition.size}>
			<span className="schematic__label">{translate(t, definition.label)}</span>
			<NodePorts nodeId={id} />
		</div>
	);
});

export const AluNodeView = memo(function AluNodeView({ id }: NodeProps<AluNode>) {
	const { t } = useTranslation();
	return (
		<div className="schematic-svg schematic-svg--alu" style={ALU_SIZE}>
			<AluShape aria-hidden="true" />
			<span className="schematic-svg__label">{t('nodes.alu')}</span>
			<NodePorts nodeId={id} />
		</div>
	);
});

export const ControlUnitNodeView = memo(function ControlUnitNodeView({ id }: NodeProps<ControlUnitNode>) {
	const { t } = useTranslation();
	const signals = useProjectStore((state) => state.signals);
	return (
		<div className="schematic schematic--ellipse schematic--control" style={controlUnitSize(signals)}>
			<span className="schematic__label">{t('nodes.controlUnit')}</span>
			<NodePorts nodeId={id} />
		</div>
	);
});

export const MuxNodeView = memo(function MuxNodeView({ id, data }: NodeProps<MuxNode>) {
	const { t } = useTranslation();
	const className = [
		'schematic schematic--pill schematic--mux',
		// On its side the label reads horizontally; standing, it moves off the middle input of an odd count.
		isSideways(data.rotation) ? 'schematic--mux-sideways' : data.inputCount % 2 && 'schematic--mux-odd',
	]
		.filter(Boolean)
		.join(' ');
	return (
		<div className={className} style={rotateSize(muxSize(data.inputCount), data.rotation)}>
			<span className="schematic__label">{t('nodes.mux')}</span>
			<NodePorts nodeId={id} />
		</div>
	);
});

/** Mirrors a flipped gate first, then turns it; the box is square, so it turns in place. */
function gateTransform(flipped: boolean, rotation: Rotation = 0) {
	const transforms = [rotation && `rotate(${rotation}deg)`, flipped && 'scaleX(-1)'].filter(Boolean);
	return transforms.length ? { transform: transforms.join(' ') } : undefined;
}

export const GateNodeView = memo(function GateNodeView({ id, data }: NodeProps<GateNode>) {
	const Shape = GATE_SHAPES[data.gate];
	return (
		<div className="schematic-svg" style={GATE_SIZE}>
			<Shape aria-hidden="true" style={gateTransform(data.flipped, data.rotation)} />
			<NodePorts nodeId={id} />
		</div>
	);
});

export const ConstantNodeView = memo(function ConstantNodeView({ id, data }: NodeProps<ConstantNode>) {
	return (
		<div className="schematic schematic--constant" style={CONSTANT_SIZE}>
			<span className="schematic__value mono">{data.value}</span>
			<NodePorts nodeId={id} />
		</div>
	);
});
