import type { MessageKey } from '@/i18n/types';

/*
 * Keys and mouse actions of the shortcuts, shared by the Help dialog and the user guides
 * (`docs/guide`), so both show them the same way. This module only holds data: the guides read
 * it outside the app bundle.
 */

/** Icons of `src/assets/icons/keys`, by file name. */
export type KeyIcon =
	| 'arrows'
	| 'backspace'
	| 'command'
	| 'delete'
	| 'enter'
	| 'escape'
	| 'mouse-click'
	| 'mouse-drag'
	| 'mouse-right-click'
	| 'mouse-wheel'
	| 'shift'
	| 'space'
	| 'tab';

export interface KeyDefinition {
	icon?: KeyIcon;
	/** Translated name printed on the key. */
	label?: MessageKey;
	/** Name printed on the key, the same in every language. */
	text?: string;
	/** A mouse action rather than a key. */
	mouse?: boolean;
}

export const KEYS = {
	ctrl: { text: 'Ctrl' },
	cmd: { icon: 'command', text: 'Cmd' },
	alt: { text: 'Alt' },
	option: { text: 'Option' },
	shift: { icon: 'shift', label: 'keys.shift' },
	space: { icon: 'space', label: 'keys.space' },
	delete: { icon: 'delete', label: 'keys.delete' },
	backspace: { icon: 'backspace', label: 'keys.backspace' },
	enter: { icon: 'enter', label: 'keys.enter' },
	tab: { icon: 'tab', label: 'keys.tab' },
	escape: { icon: 'escape', text: 'Esc' },
	arrows: { icon: 'arrows', label: 'keys.arrows' },
	z: { text: 'Z' },
	y: { text: 'Y' },
	x: { text: 'X' },
	zero: { text: '0' },
	one: { text: '1' },
	click: { icon: 'mouse-click', label: 'keys.click', mouse: true },
	rightClick: { icon: 'mouse-right-click', label: 'keys.rightClick', mouse: true },
	drag: { icon: 'mouse-drag', label: 'keys.drag', mouse: true },
	wheel: { icon: 'mouse-wheel', label: 'keys.wheel', mouse: true },
} as const satisfies Record<string, KeyDefinition>;

/** A key, or `mod`: Ctrl, or Cmd on a Mac. Alt is called Option on a Mac. */
export type KeyId = keyof typeof KEYS | 'mod';

export function keyDefinition(key: KeyId, mac: boolean): KeyDefinition {
	if (key === 'mod') return KEYS[mac ? 'cmd' : 'ctrl'];
	if (key === 'alt' && mac) return KEYS.option;
	return KEYS[key];
}
