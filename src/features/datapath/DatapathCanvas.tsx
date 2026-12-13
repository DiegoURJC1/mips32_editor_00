import { useCallback, useMemo } from 'react';
import type { Connection, IsValidConnection, XYPosition } from '@xyflow/react';
import { useTranslation } from 'react-i18next';
import { FlowCanvas } from '@/flow/FlowCanvas';
import { WireAppearanceContext } from '@/flow/wire/wireAppearance';
import type { WireEdge } from '@/flow/wire/types';
import { selectProjectData, useProjectStore } from '@/store/project/projectStore';
import { canConnectDatapath } from '@/store/project/transforms';
import { useDatapathModel } from './datapathModelContext';
import type { DatapathNode } from './model/types';
import { DatapathMinimapNode } from './DatapathMinimapNode';
import { datapathNodeTypes } from './nodes/nodeTypes';
import { useAddDatapathItem } from './useAddDatapathItem';

const isValidConnection: IsValidConnection<WireEdge> = (connection) =>
	canConnectDatapath(selectProjectData(useProjectStore.getState()), {
		source: connection.source,
		target: connection.target,
		sourceHandle: connection.sourceHandle ?? null,
		targetHandle: connection.targetHandle ?? null,
	});

export function DatapathCanvas() {
	const { t } = useTranslation();
	const nodes = useProjectStore((state) => state.datapathNodes);
	const wires = useProjectStore((state) => state.datapathWires);
	const onNodesChange = useProjectStore((state) => state.onDatapathNodesChange);
	const onWiresChange = useProjectStore((state) => state.onDatapathWiresChange);
	const connect = useProjectStore((state) => state.connectDatapath);
	const addItem = useAddDatapathItem();
	const { wireStatus } = useDatapathModel();

	const onConnect = useCallback(
		(connection: Connection, points: XYPosition[]) => connect(connection, points),
		[connect],
	);
	const appearance = useMemo(() => ({ statusOf: wireStatus }), [wireStatus]);

	return (
		<WireAppearanceContext.Provider value={appearance}>
			<FlowCanvas<DatapathNode>
				diagram="datapath"
				label={t('canvas.label', { view: t('views.datapath') })}
				imageFileName="mips32-datapath.png"
				nodes={nodes}
				edges={wires}
				nodeTypes={datapathNodeTypes}
				onNodesChange={onNodesChange}
				onEdgesChange={onWiresChange}
				onConnect={onConnect}
				isValidConnection={isValidConnection}
				onDropItem={addItem}
				minimapNode={DatapathMinimapNode}
			/>
		</WireAppearanceContext.Provider>
	);
}
