import { ResetIcon } from '@/components/icons/uiIcons';
import { Button } from '@/components/ui/Button';
import { Field, Switch } from '@/components/ui/Field';
import { Select } from '@/components/ui/Select';
import type { Diagram } from '@/flow/diagram';
import { useLabels } from '@/i18n/labels';
import { GRID_SIZES, GRID_STYLES, PORT_NAME_MODES, useSettingsStore } from '@/store/settingsStore';

/** How the canvas looks and behaves: grid, snapping, labels, minimap and lock. */
export function CanvasSettings({ diagram }: { diagram: Diagram }) {
	const { t } = useLabels();
	const settings = useSettingsStore();
	return (
		<>
			<Field label={t('sidebar.gridStyle')} inline>
				{({ id }) => (
					<Select
						id={id}
						value={settings.gridStyle}
						onChange={settings.setGridStyle}
						options={GRID_STYLES.map((style) => ({
							value: style,
							label: t(`sidebar.gridStyles.${style}`),
						}))}
					/>
				)}
			</Field>
			<Field label={t('sidebar.gridSize')} inline>
				{({ id }) => (
					<Select<number>
						id={id}
						value={settings.gridSize}
						onChange={settings.setGridSize}
						options={GRID_SIZES.map((size) => ({ value: size, label: String(size) }))}
					/>
				)}
			</Field>
			<Switch
				label={t('sidebar.snapToGrid')}
				checked={settings.snapToGrid}
				onChange={settings.setSnapToGrid}
				hint={settings.snapToGrid ? t('sidebar.snapHint') : undefined}
			/>
			{diagram === 'datapath' && (
				<>
					<Switch
						label={t('sidebar.busWidths')}
						checked={settings.showBusWidths}
						onChange={settings.setShowBusWidths}
					/>
					<Field label={t('sidebar.portNames')} inline>
						{({ id }) => (
							<Select
								id={id}
								value={settings.portNames}
								onChange={settings.setPortNames}
								options={PORT_NAME_MODES.map((mode) => ({
									value: mode,
									label: t(`sidebar.portNameModes.${mode}`),
								}))}
							/>
						)}
					</Field>
				</>
			)}
			{/* Narrow screens never show the minimap (see app.css), so the switch would do nothing there. */}
			<div className="canvas-settings__minimap">
				<Switch
					label={t('sidebar.minimap')}
					checked={settings.showMinimap}
					onChange={settings.setShowMinimap}
				/>
			</div>
			<Switch
				label={t('sidebar.lockCanvas')}
				checked={settings.canvasLocked}
				onChange={settings.setCanvasLocked}
				hint={t('sidebar.lockHint')}
			/>
			<Button variant="ghost" size="sm" icon={<ResetIcon />} onClick={settings.resetCanvasSettings}>
				{t('sidebar.resetSettings')}
			</Button>
		</>
	);
}
