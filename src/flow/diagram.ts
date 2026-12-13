import { createContext, useContext } from 'react';

/** The two diagrams drawn on a canvas. */
export type Diagram = 'datapath' | 'states';

/** Field of the project that holds the wires of each diagram. */
export type WireList = 'datapathWires' | 'stateWires';

export const wireListOf = (diagram: Diagram): WireList => (diagram === 'datapath' ? 'datapathWires' : 'stateWires');

/** Diagram of the canvas around a component (set by FlowCanvas). */
export const DiagramContext = createContext<Diagram>('datapath');

export function useDiagram(): Diagram {
	return useContext(DiagramContext);
}
