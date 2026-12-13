import { useCallback } from 'react';
import { useReactFlow, type Edge, type Node } from '@xyflow/react';
import { useShallow } from 'zustand/react/shallow';
import { useProjectStore, type ProjectStore } from '@/store/project/projectStore';

/** Ids of the selected nodes and wires of one diagram (stable while dragging). */
export function useSelectedIds(select: (state: ProjectStore) => { nodes: Node[]; edges: Edge[] }) {
	return useProjectStore(
		useShallow((state) => {
			const { nodes, edges } = select(state);
			return [
				...nodes.filter((node) => node.selected).map((node) => `n:${node.id}`),
				...edges.filter((edge) => edge.selected).map((edge) => `e:${edge.id}`),
			];
		}),
	);
}

export function splitSelection(ids: readonly string[]) {
	return {
		nodeIds: ids.filter((id) => id.startsWith('n:')).map((id) => id.slice(2)),
		edgeIds: ids.filter((id) => id.startsWith('e:')).map((id) => id.slice(2)),
	};
}

/** Clears the selection and deletes elements through React Flow (so its rules apply). */
export function useSelectionActions() {
	const { setNodes, setEdges, deleteElements } = useReactFlow();
	const clearSelection = useCallback(() => {
		setNodes((nodes) => nodes.map((node) => (node.selected ? { ...node, selected: false } : node)));
		setEdges((edges) => edges.map((edge) => (edge.selected ? { ...edge, selected: false } : edge)));
	}, [setEdges, setNodes]);
	const deleteSelection = useCallback(
		(nodeIds: readonly string[], edgeIds: readonly string[]) =>
			void deleteElements({ nodes: nodeIds.map((id) => ({ id })), edges: edgeIds.map((id) => ({ id })) }),
		[deleteElements],
	);
	return { clearSelection, deleteSelection };
}
