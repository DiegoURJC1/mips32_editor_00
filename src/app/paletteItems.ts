import type { ComponentType } from 'react';
import type { IconProps } from '@/components/icons/Icon';
import {
	AndGateIcon,
	ConstantIcon,
	MuxIcon,
	NandGateIcon,
	NorGateIcon,
	NotGateIcon,
	OrGateIcon,
	StateIcon,
	XnorGateIcon,
	XorGateIcon,
} from '@/components/icons/schematicIcons';
import type { MessageKey } from '@/i18n/types';

export interface PaletteItem {
	id: string;
	label: MessageKey;
	icon: ComponentType<IconProps>;
}

export const DATAPATH_PALETTE_ITEMS: PaletteItem[] = [
	{ id: 'mux', label: 'palette.mux', icon: MuxIcon },
	{ id: 'constant', label: 'palette.constant', icon: ConstantIcon },
	{ id: 'and', label: 'palette.and', icon: AndGateIcon },
	{ id: 'or', label: 'palette.or', icon: OrGateIcon },
	{ id: 'not', label: 'palette.not', icon: NotGateIcon },
	{ id: 'nand', label: 'palette.nand', icon: NandGateIcon },
	{ id: 'nor', label: 'palette.nor', icon: NorGateIcon },
	{ id: 'xor', label: 'palette.xor', icon: XorGateIcon },
	{ id: 'xnor', label: 'palette.xnor', icon: XnorGateIcon },
];

export const STATE_PALETTE_ITEMS: PaletteItem[] = [{ id: 'state', label: 'palette.state', icon: StateIcon }];
