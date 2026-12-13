import type { TFunction } from 'i18next';
import { getSignalBits, formatBits } from '@/domain/truthTable';
import { datapathNodeName } from '@/features/datapath/model/names';
import { CONTROL_UNIT_ID } from '@/features/datapath/model/types';
import type { Diagram } from '@/flow/diagram';
import { signalName } from '@/i18n/labels';
import type { ProjectData } from '@/store/project/types';

/** Something the search of the side panel can find and show. */
export interface SearchEntry {
	id: string;
	label: string;
	nodeIds: string[];
	wireIds: string[];
}

/** Lower case without accents, so "senal" finds "Señal". */
export const normalize = (text: string) =>
	text
		.normalize('NFD')
		.replace(/\p{Diacritic}/gu, '')
		.toLowerCase();

/** Components and control signals of the datapath; states and their outputs in the state diagram. */
export function searchEntries(t: TFunction, project: ProjectData, diagram: Diagram): SearchEntry[] {
	if (diagram === 'datapath') {
		const nodes = project.datapathNodes;
		return [
			...nodes.map((node) => ({
				id: `node:${node.id}`,
				label: datapathNodeName(t, node, nodes),
				nodeIds: [node.id],
				wireIds: [],
			})),
			...project.signals.map((signal) => ({
				id: `signal:${signal.id}`,
				label: t('sidebar.searchSignal', { name: signalName(t, signal) }),
				nodeIds: [CONTROL_UNIT_ID],
				wireIds: project.datapathWires
					.filter((wire) => wire.source === CONTROL_UNIT_ID && wire.sourceHandle === signal.id)
					.map((wire) => wire.id),
			})),
		];
	}
	const states = [...project.stateNodes].sort((a, b) => a.data.index - b.data.index);
	return states.flatMap((state) => {
		const { index } = state.data;
		const row = project.table.rows[index];
		return [
			{ id: `state:${state.id}`, label: t('nodes.state', { index }), nodeIds: [state.id], wireIds: [] },
			...project.signals.flatMap((signal) => {
				const bits = getSignalBits(row, signal);
				if (bits.every((bit) => bit === 'X' || bit === '')) return [];
				return [
					{
						id: `output:${state.id}:${signal.id}`,
						label: t('sidebar.searchStateOutput', {
							index,
							output: `${signalName(t, signal)} = ${formatBits(bits)}`,
						}),
						nodeIds: [state.id],
						wireIds: [],
					},
				];
			}),
		];
	});
}

/** Entries whose label contains every word of the query. */
export function findEntries(entries: readonly SearchEntry[], query: string, limit = 8): SearchEntry[] {
	const words = normalize(query).split(/\s+/).filter(Boolean);
	if (words.length === 0) return [];
	return entries.filter((entry) => words.every((word) => normalize(entry.label).includes(word))).slice(0, limit);
}
