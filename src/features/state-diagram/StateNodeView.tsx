import { memo } from 'react';
import type { NodeProps } from '@xyflow/react';
import { port } from '@/domain/ports';
import { Port } from '@/flow/ports/Port';
import { useLabels } from '@/i18n/labels';
import { STATE_NODE_WIDTH, stateNodeHeight, type StateNode } from './model/types';
import { useStateOutputs } from './useStateOutputs';
import './state-node.css';

const STATE_PORTS = [
	port({ id: 'in', direction: 'target', side: 'top', bits: null, name: { key: 'ports.input' } }),
	port({ id: 'out', direction: 'source', side: 'bottom', bits: null, name: { key: 'ports.output' } }),
];

/** A state of the Moore machine: its number and the outputs that change in it. */
export const StateNodeView = memo(function StateNodeView({ data }: NodeProps<StateNode>) {
	const { t, signal } = useLabels();
	const outputs = useStateOutputs(data.index);
	return (
		<div
			className="state-node schematic"
			style={{ width: STATE_NODE_WIDTH, height: stateNodeHeight(outputs.length) }}
		>
			<span className="state-node__number" aria-label={t('nodes.state', { index: data.index })}>
				{data.index}
			</span>
			{outputs.length > 0 ? (
				<ul className="state-node__outputs mono">
					{outputs.map(({ signal: s, value, complete }) => (
						<li key={s.id} className={complete ? undefined : 'state-node__output--incomplete'}>
							{signal(s)} = {value || '?'}
						</li>
					))}
				</ul>
			) : (
				<span className="state-node__empty">—</span>
			)}
			{STATE_PORTS.map((spec) => (
				<Port key={spec.id} port={spec} showBits={false} />
			))}
		</div>
	);
});
