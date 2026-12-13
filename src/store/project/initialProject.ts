import { createDefaultSignals } from '@/domain/controlSignals';
import { createInitialDatapathNodes, createInitialDatapathWires } from '@/features/datapath/model/initialDatapath';
import {
	createInitialStateNodes,
	createInitialStateWires,
	createInitialTruthTable,
} from '@/features/state-diagram/model/initialStateDiagram';
import type { ProjectData } from './types';

/** The reference multicycle MIPS design the editor starts from. */
export function createInitialProject(): ProjectData {
	return {
		datapathNodes: createInitialDatapathNodes(),
		datapathWires: createInitialDatapathWires(),
		stateNodes: createInitialStateNodes(),
		stateWires: createInitialStateWires(),
		signals: createDefaultSignals(),
		table: createInitialTruthTable(),
	};
}
