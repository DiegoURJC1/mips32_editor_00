import { useCallback } from 'react';
import type { Connection, IsValidConnection, XYPosition } from '@xyflow/react';
import { useTranslation } from 'react-i18next';
import { FlowCanvas } from '@/flow/FlowCanvas';
import { WireAppearanceContext, type WireAppearance } from '@/flow/wire/wireAppearance';
import { WireArrowMarker } from '@/flow/wire/WireArrowMarker';
import type { WireEdge } from '@/flow/wire/types';
import { selectProjectData, useProjectStore } from '@/store/project/projectStore';
import { canConnectStates } from '@/store/project/transforms';
import type { StateNode } from './model/types';
import { stateNodeTypes } from './nodeTypes';
import { StateMinimapNode } from './StateMinimapNode';
import { useAddStateItem } from './useAddStateItem';

const APPEARANCE: WireAppearance = { arrowHeads: true };

const isValidConnection: IsValidConnection<WireEdge> = (connection) =>
	canConnectStates(selectProjectData(useProjectStore.getState()), {
		source: connection.source,
		target: connection.target,
		sourceHandle: connection.sourceHandle ?? null,
		targetHandle: connection.targetHandle ?? null,
	});

export function StateDiagramCanvas() {
	const { t } = useTranslation();
	const nodes = useProjectStore((state) => state.stateNodes);
	const wires = useProjectStore((state) => state.stateWires);
	const onNodesChange = useProjectStore((state) => state.onStateNodesChange);
	const onWiresChange = useProjectStore((state) => state.onStateWiresChange);
	const connect = useProjectStore((state) => state.connectStates);
	const addItem = useAddStateItem();

	const onConnect = useCallback(
		(connection: Connection, points: XYPosition[]) => connect(connection, points),
		[connect],
	);

	return (
		<WireAppearanceContext.Provider value={APPEARANCE}>
			<WireArrowMarker />
			<FlowCanvas<StateNode>
				diagram="states"
				label={t('canvas.label', { view: t('views.stateDiagram') })}
				imageFileName="mips32-state-diagram.png"
				nodes={nodes}
				edges={wires}
				nodeTypes={stateNodeTypes}
				onNodesChange={onNodesChange}
				onEdgesChange={onWiresChange}
				onConnect={onConnect}
				isValidConnection={isValidConnection}
				onDropItem={addItem}
				minimapNode={StateMinimapNode}
			/>
		</WireAppearanceContext.Provider>
	);
}
