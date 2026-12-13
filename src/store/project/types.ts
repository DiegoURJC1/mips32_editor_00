import type { ControlSignal } from '@/domain/controlSignals';
import type { TruthTable } from '@/domain/truthTable';
import type { DatapathNode } from '@/features/datapath/model/types';
import type { StateNode } from '@/features/state-diagram/model/types';
import type { WireEdge } from '@/flow/wire/types';

/** Everything the user edits. It is saved in the browser and can be exported as JSON. */
export interface ProjectData {
	datapathNodes: DatapathNode[];
	datapathWires: WireEdge[];
	stateNodes: StateNode[];
	stateWires: WireEdge[];
	signals: ControlSignal[];
	/** One row per state (`table.rows[i]` holds the outputs of the state with index i). */
	table: TruthTable;
}

export const PROJECT_FORMAT = 'mips32-editor-project';
/** Version 2 put every port on the 10px grid (see migrations.ts). */
export const PROJECT_VERSION = 2;
/** Oldest version that can still be opened. */
export const OLDEST_PROJECT_VERSION = 1;

/** Envelope of exported project files. */
export interface ProjectFile {
	format: typeof PROJECT_FORMAT;
	version: typeof PROJECT_VERSION;
	project: ProjectData;
}
