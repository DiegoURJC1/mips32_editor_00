import { useRef, type ComponentType, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import type { IconProps } from '@/components/icons/Icon';
import { DatapathIcon, StateDiagramIcon, TruthTableIcon } from '@/components/icons/schematicIcons';
import {
	GlobeIcon,
	HelpIcon,
	InfoIcon,
	MachineTranslationIcon,
	RedoIcon,
	ThemeDarkIcon,
	ThemeLightIcon,
	ThemeSystemIcon,
	UndoIcon,
} from '@/components/icons/uiIcons';
import { IconButton } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { currentLanguage } from '@/i18n';
import { languageInfo, SUPPORTED_LANGUAGES, type Language } from '@/i18n/types';
import { useProjectStore } from '@/store/project/projectStore';
import { useSettingsStore } from '@/store/settingsStore';
import { useUiStore, type View } from '@/store/uiStore';
import { IS_MAC } from '@/utils/platform';
import { useFitTopBar } from './useFitTopBar';
import { VIEW_PANEL_ID, viewTabId } from './views';

const VIEWS: ReadonlyArray<{
	id: View;
	icon: ComponentType<IconProps>;
	label: 'views.datapath' | 'views.stateDiagram' | 'views.truthTable';
}> = [
	{ id: 'datapath', icon: DatapathIcon, label: 'views.datapath' },
	{ id: 'states', icon: StateDiagramIcon, label: 'views.stateDiagram' },
	{ id: 'table', icon: TruthTableIcon, label: 'views.truthTable' },
];

const THEME_ICONS = { system: ThemeSystemIcon, light: ThemeLightIcon, dark: ThemeDarkIcon } as const;

const MODIFIER = IS_MAC ? '⌘' : 'Ctrl+';

/** Undo and redo buttons, named after the change they revert. */
function HistoryButtons() {
	const { t } = useTranslation();
	const undo = useProjectStore((state) => state.undo);
	const redo = useProjectStore((state) => state.redo);
	const undoAction = useProjectStore((state) => state.past.at(-1)?.action);
	const redoAction = useProjectStore((state) => state.future.at(-1)?.action);
	const undoLabel = undoAction
		? t('history.undoAction', { action: t(`history.actions.${undoAction}`) })
		: t('history.undo');
	const redoLabel = redoAction
		? t('history.redoAction', { action: t(`history.actions.${redoAction}`) })
		: t('history.redo');
	return (
		<div className="topbar__history">
			<IconButton label={`${undoLabel} (${MODIFIER}Z)`} onClick={undo} disabled={!undoAction}>
				<UndoIcon aria-hidden="true" />
			</IconButton>
			<IconButton label={`${redoLabel} (${MODIFIER}Y)`} onClick={redo} disabled={!redoAction}>
				<RedoIcon aria-hidden="true" />
			</IconButton>
		</div>
	);
}

export function TopBar() {
	const { t, i18n } = useTranslation();
	const view = useUiStore((state) => state.view);
	const setView = useUiStore((state) => state.setView);
	const openDialog = useUiStore((state) => state.openDialog);
	const theme = useSettingsStore((state) => state.theme);
	const cycleTheme = useSettingsStore((state) => state.cycleTheme);
	const tabsRef = useRef<HTMLDivElement>(null);
	const barRef = useRef<HTMLElement>(null);
	useFitTopBar(barRef, [i18n.language]);
	const ThemeIcon = THEME_ICONS[theme];

	// Arrow keys move between tabs (WAI-ARIA tabs pattern).
	const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
		const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
		if (!step) return;
		event.preventDefault();
		const next = VIEWS[(index + step + VIEWS.length) % VIEWS.length]!;
		setView(next.id);
		tabsRef.current?.querySelector<HTMLButtonElement>(`#${viewTabId(next.id)}`)?.focus();
	};

	return (
		<header className="topbar" ref={barRef}>
			<div className="topbar__brand">
				<span className="topbar__logo" aria-hidden="true">
					<DatapathIcon size={20} strokePx={1.75} />
				</span>
				<div className="topbar__brand-text">
					<h1 className="topbar__title">{t('app.title')}</h1>
					<p className="topbar__subtitle">{t('app.subtitle')}</p>
				</div>
			</div>

			<div className="view-tabs" role="tablist" aria-label={t('views.label')} ref={tabsRef}>
				{VIEWS.map(({ id, icon: ViewIcon, label }, index) => (
					<button
						key={id}
						id={viewTabId(id)}
						type="button"
						role="tab"
						className="view-tabs__tab"
						aria-selected={view === id}
						aria-controls={VIEW_PANEL_ID}
						aria-label={t(label)}
						title={t(label)}
						tabIndex={view === id ? 0 : -1}
						onClick={() => setView(id)}
						onKeyDown={(event) => onTabKeyDown(event, index)}
					>
						<ViewIcon size={18} className="view-tabs__icon" />
						<span className="view-tabs__label">{t(label)}</span>
					</button>
				))}
			</div>

			<div className="topbar__actions">
				<HistoryButtons />
				<Select<Language>
					className="topbar__language"
					aria-label={t('topBar.language')}
					title={t('topBar.language')}
					icon={<GlobeIcon aria-hidden="true" />}
					value={currentLanguage()}
					onChange={(language) => void i18n.changeLanguage(language)}
					options={SUPPORTED_LANGUAGES.map((language) => {
						const { name, machineTranslated: machine } = languageInfo(language);
						return {
							value: language,
							label: name,
							badge: machine ? <MachineTranslationIcon /> : undefined,
							hint: machine ? t('topBar.machineTranslation') : undefined,
						};
					})}
				/>
				<IconButton label={t('topBar.theme', { theme: t(`themes.${theme}`) })} onClick={cycleTheme}>
					<ThemeIcon aria-hidden="true" />
				</IconButton>
				<IconButton label={t('topBar.help')} onClick={() => openDialog('help')}>
					<HelpIcon aria-hidden="true" />
				</IconButton>
				<IconButton label={t('topBar.about')} onClick={() => openDialog('about')}>
					<InfoIcon aria-hidden="true" />
				</IconButton>
			</div>
		</header>
	);
}
