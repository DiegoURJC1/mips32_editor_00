import type { ReactNode } from 'react';
import { Panel, useReactFlow, useStore } from '@xyflow/react';
import { useTranslation } from 'react-i18next';
import { FitViewIcon, ImageDownIcon, LockIcon, ZoomInIcon, ZoomOutIcon } from '@/components/icons/uiIcons';
import { useSettingsStore } from '@/store/settingsStore';

const ZOOM_DURATION = 200;

function ToolbarButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
	return (
		<button type="button" className="canvas-toolbar__button" title={label} aria-label={label} onClick={onClick}>
			{children}
		</button>
	);
}

interface CanvasToolbarProps {
	onFitView: () => void;
	onExportImage: () => void;
}

/** Zoom, fit and export buttons over the top right corner of a canvas, and the lock notice. */
export function CanvasToolbar({ onFitView, onExportImage }: CanvasToolbarProps) {
	const { t } = useTranslation();
	const { zoomIn, zoomOut, zoomTo } = useReactFlow();
	const zoom = useStore((state) => state.transform[2]);
	const locked = useSettingsStore((state) => state.canvasLocked);
	const setLocked = useSettingsStore((state) => state.setCanvasLocked);
	const percent = Math.round(zoom * 100);

	return (
		<>
			<Panel position="top-right">
				<div className="canvas-toolbar" role="toolbar" aria-label={t('canvas.controls')}>
					<ToolbarButton
						label={t('canvas.zoomOut')}
						onClick={() => void zoomOut({ duration: ZOOM_DURATION })}
					>
						<ZoomOutIcon />
					</ToolbarButton>
					<button
						type="button"
						className="canvas-toolbar__button canvas-toolbar__zoom mono"
						title={t('canvas.zoomReset')}
						aria-label={`${t('canvas.zoomLevel', { percent })}. ${t('canvas.zoomReset')}`}
						onClick={() => void zoomTo(1, { duration: ZOOM_DURATION })}
					>
						{percent} %
					</button>
					<ToolbarButton label={t('canvas.zoomIn')} onClick={() => void zoomIn({ duration: ZOOM_DURATION })}>
						<ZoomInIcon />
					</ToolbarButton>
					<span className="canvas-toolbar__separator" aria-hidden="true" />
					<ToolbarButton label={t('canvas.fitView')} onClick={onFitView}>
						<FitViewIcon />
					</ToolbarButton>
					<ToolbarButton label={t('canvas.exportImage')} onClick={onExportImage}>
						<ImageDownIcon />
					</ToolbarButton>
				</div>
			</Panel>
			{locked && (
				<Panel position="top-left">
					<button
						type="button"
						className="canvas-lock"
						title={t('canvas.unlockHint')}
						onClick={() => setLocked(false)}
					>
						<LockIcon />
						{t('canvas.locked')}
					</button>
				</Panel>
			)}
		</>
	);
}
