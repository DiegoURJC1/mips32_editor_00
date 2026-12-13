import { createContext, useContext } from 'react';

/**
 * What a wire does in the highlighted state: `active` (a control signal that is set, or the input a
 * multiplexer selects) or `idle` (a signal at zero or don't care, or an input that is not selected).
 */
export type WireActivity = 'active' | 'idle';

export interface WireStatus {
	control: boolean;
	mismatch: boolean;
	activity?: WireActivity;
}

export interface WireAppearance {
	/** Status of a wire, if the diagram analyses them (the datapath does). */
	statusOf?: (wireId: string) => WireStatus | undefined;
	/** Draw an arrow head at the end of every wire (state transitions). */
	arrowHeads?: boolean;
}

export const WireAppearanceContext = createContext<WireAppearance>({});

export function useWireAppearance(): WireAppearance {
	return useContext(WireAppearanceContext);
}

export const WIRE_ARROW_MARKER_ID = 'wire-arrow-head';
