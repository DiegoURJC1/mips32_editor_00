import type { KeyId } from '@/components/keys/keys';
import type { MessageKey } from '@/i18n/types';

export interface Shortcut {
	/** Ways to do it; each one is a list of keys used together. */
	combos: KeyId[][];
	/** `or`: any of the combos (default); `then`: the combos one after the other. */
	join?: 'or' | 'then';
	description: MessageKey;
}

/** Keyboard and mouse shortcuts, listed in the Help dialog and in the user guides. */
export const SHORTCUTS: readonly Shortcut[] = [
	{ combos: [['mod', 'z']], description: 'shortcuts.undo' },
	{
		combos: [
			['mod', 'y'],
			['mod', 'shift', 'z'],
		],
		description: 'shortcuts.redo',
	},
	{ combos: [['delete'], ['backspace']], description: 'shortcuts.delete' },
	{ combos: [['space']], description: 'shortcuts.bend' },
	{ combos: [['rightClick']], description: 'shortcuts.removeBend' },
	{ combos: [['shift', 'drag']], description: 'shortcuts.boxSelect' },
	{ combos: [['mod', 'click']], description: 'shortcuts.addToSelection' },
	{ combos: [['alt', 'drag']], description: 'shortcuts.freePlacement' },
	{ combos: [['drag']], description: 'shortcuts.pan' },
	{ combos: [['wheel']], description: 'shortcuts.zoom' },
	{ combos: [['arrows']], description: 'shortcuts.arrows' },
	{ combos: [['tab'], ['enter']], join: 'then', description: 'shortcuts.keyboardSelect' },
	{ combos: [['zero'], ['one'], ['x']], description: 'shortcuts.cellValue' },
	{ combos: [['escape']], description: 'shortcuts.escape' },
];
