import { Fragment } from 'react';
import ArrowsSvg from '@/assets/icons/keys/arrows.svg?react';
import BackspaceSvg from '@/assets/icons/keys/backspace.svg?react';
import CommandSvg from '@/assets/icons/keys/command.svg?react';
import DeleteSvg from '@/assets/icons/keys/delete.svg?react';
import EnterSvg from '@/assets/icons/keys/enter.svg?react';
import EscapeSvg from '@/assets/icons/keys/escape.svg?react';
import MouseClickSvg from '@/assets/icons/keys/mouse-click.svg?react';
import MouseDragSvg from '@/assets/icons/keys/mouse-drag.svg?react';
import MouseRightClickSvg from '@/assets/icons/keys/mouse-right-click.svg?react';
import MouseWheelSvg from '@/assets/icons/keys/mouse-wheel.svg?react';
import ShiftSvg from '@/assets/icons/keys/shift.svg?react';
import SpaceSvg from '@/assets/icons/keys/space.svg?react';
import TabSvg from '@/assets/icons/keys/tab.svg?react';
import { svgIcon } from '@/components/icons/Icon';
import { useLabels } from '@/i18n/labels';
import { IS_MAC } from '@/utils/platform';
import { keyDefinition, type KeyIcon, type KeyId } from './keys';
import './keys.css';

const ICONS: Record<KeyIcon, ReturnType<typeof svgIcon>> = {
	arrows: svgIcon(ArrowsSvg),
	backspace: svgIcon(BackspaceSvg),
	command: svgIcon(CommandSvg),
	delete: svgIcon(DeleteSvg),
	enter: svgIcon(EnterSvg),
	escape: svgIcon(EscapeSvg),
	'mouse-click': svgIcon(MouseClickSvg),
	'mouse-drag': svgIcon(MouseDragSvg),
	'mouse-right-click': svgIcon(MouseRightClickSvg),
	'mouse-wheel': svgIcon(MouseWheelSvg),
	shift: svgIcon(ShiftSvg),
	space: svgIcon(SpaceSvg),
	tab: svgIcon(TabSvg),
};

/** A key drawn as a keycap, with its icon and name; mouse actions get a lighter outline. */
export function Keycap({ keyId }: { keyId: KeyId }) {
	const { message } = useLabels();
	const { icon, label, text, mouse } = keyDefinition(keyId, IS_MAC);
	const KeyIconComponent = icon ? ICONS[icon] : null;
	return (
		<kbd className={mouse ? 'keycap keycap--mouse' : 'keycap'}>
			{KeyIconComponent && <KeyIconComponent size={15} className="keycap__icon" />}
			{(label || text) && <span>{label ? message(label) : text}</span>}
		</kbd>
	);
}

/** Alternative key combinations, such as "Ctrl + Y or Ctrl + Shift + Z". */
export function KeyCombos({ combos, join = 'or' }: { combos: KeyId[][]; join?: 'or' | 'then' }) {
	const { t } = useLabels();
	return (
		<span className="key-combos">
			{combos.map((combo, index) => (
				<Fragment key={combo.join('+')}>
					{index > 0 && (
						<span
							className={
								join === 'or' && index < combos.length - 1
									? 'key-combos__join key-combos__join--comma'
									: 'key-combos__join'
							}
						>
							{join === 'then' ? t('keys.then') : index < combos.length - 1 ? ',' : t('keys.or')}
						</span>
					)}
					<span className="key-combos__combo">
						{combo.map((key, position) => (
							<Fragment key={key}>
								{position > 0 && <span className="key-combos__plus">+</span>}
								<Keycap keyId={key} />
							</Fragment>
						))}
					</span>
				</Fragment>
			))}
		</span>
	);
}
