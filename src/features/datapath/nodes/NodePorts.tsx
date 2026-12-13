import { portKey } from '@/domain/ports';
import { Port } from '@/flow/ports/Port';
import { useDatapathModel, useSyncPortLayout } from '../datapathModelContext';
import { CONTROL_UNIT_ID } from '../model/types';

/** Renders every port of a datapath node with its validation status. */
export function NodePorts({ nodeId }: { nodeId: string }) {
	const { ports, report, activity } = useDatapathModel();
	const nodePorts = ports.get(nodeId) ?? [];
	useSyncPortLayout(nodeId, nodePorts);
	return (
		<>
			{nodePorts.map((port) => (
				<Port
					key={port.id}
					port={port}
					report={report.ports.get(portKey(nodeId, port.id))}
					// Outputs of the control unit show their value in the highlighted state.
					value={nodeId === CONTROL_UNIT_ID ? activity?.values.get(port.id) : undefined}
				/>
			))}
		</>
	);
}
