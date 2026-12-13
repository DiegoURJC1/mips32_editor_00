import type { TFunction } from 'i18next';
import { translate } from '@/i18n/labels';
import { BLOCKS } from './blocks';
import type { DatapathNode } from './types';

/**
 * Human readable name of a datapath node. Components that can appear several times
 * (multiplexers, gates and constants) are numbered in creation order.
 */
export function datapathNodeName(t: TFunction, node: DatapathNode, nodes: readonly DatapathNode[]): string {
	const ordinal = (same: (other: DatapathNode) => boolean) =>
		nodes.filter(same).findIndex((n) => n.id === node.id) + 1;
	switch (node.type) {
		case 'block':
			return translate(t, BLOCKS[node.data.block].label);
		case 'alu':
			return t('nodes.alu');
		case 'controlUnit':
			return t('nodes.controlUnit');
		case 'mux':
			return `${t('nodes.mux')} ${ordinal((n) => n.type === 'mux')}`;
		case 'gate': {
			const gate = node.data.gate;
			return `${t(`nodes.${gate}`)} ${ordinal((n) => n.type === 'gate' && n.data.gate === gate)}`;
		}
		case 'constant':
			return `${t('nodes.constant')} ${node.data.value}`;
	}
}
