import AlignBottomSvg from '@/assets/icons/ui/align-bottom.svg?react';
import AlignCenterSvg from '@/assets/icons/ui/align-center.svg?react';
import AlignLeftSvg from '@/assets/icons/ui/align-left.svg?react';
import AlignMiddleSvg from '@/assets/icons/ui/align-middle.svg?react';
import AlignRightSvg from '@/assets/icons/ui/align-right.svg?react';
import AlignTopSvg from '@/assets/icons/ui/align-top.svg?react';
import CheckSvg from '@/assets/icons/ui/check.svg?react';
import ChevronDownSvg from '@/assets/icons/ui/chevron-down.svg?react';
import ChevronRightSvg from '@/assets/icons/ui/chevron-right.svg?react';
import CloseSvg from '@/assets/icons/ui/close.svg?react';
import DistributeHorizontalSvg from '@/assets/icons/ui/distribute-horizontal.svg?react';
import DistributeVerticalSvg from '@/assets/icons/ui/distribute-vertical.svg?react';
import DownloadSvg from '@/assets/icons/ui/download.svg?react';
import FileDownSvg from '@/assets/icons/ui/file-down.svg?react';
import FileTextSvg from '@/assets/icons/ui/file-text.svg?react';
import FitSelectionSvg from '@/assets/icons/ui/fit-selection.svg?react';
import FitViewSvg from '@/assets/icons/ui/fit-view.svg?react';
import FlipSvg from '@/assets/icons/ui/flip.svg?react';
import GlobeSvg from '@/assets/icons/ui/globe.svg?react';
import HelpSvg from '@/assets/icons/ui/help.svg?react';
import HighlightSvg from '@/assets/icons/ui/highlight.svg?react';
import ImageDownSvg from '@/assets/icons/ui/image-down.svg?react';
import InfoSvg from '@/assets/icons/ui/info.svg?react';
import LockSvg from '@/assets/icons/ui/lock.svg?react';
import MinusSvg from '@/assets/icons/ui/minus.svg?react';
import OkSvg from '@/assets/icons/ui/ok.svg?react';
import PanelLeftSvg from '@/assets/icons/ui/panel-left.svg?react';
import PanelRightSvg from '@/assets/icons/ui/panel-right.svg?react';
import PlusSvg from '@/assets/icons/ui/plus.svg?react';
import RedoSvg from '@/assets/icons/ui/redo.svg?react';
import ResetSvg from '@/assets/icons/ui/reset.svg?react';
import RotateRightSvg from '@/assets/icons/ui/rotate-right.svg?react';
import SearchSvg from '@/assets/icons/ui/search.svg?react';
import TableSvg from '@/assets/icons/ui/table.svg?react';
import ThemeDarkSvg from '@/assets/icons/ui/theme-dark.svg?react';
import ThemeLightSvg from '@/assets/icons/ui/theme-light.svg?react';
import ThemeSystemSvg from '@/assets/icons/ui/theme-system.svg?react';
import TrashSvg from '@/assets/icons/ui/trash.svg?react';
import UndoSvg from '@/assets/icons/ui/undo.svg?react';
import UnlockSvg from '@/assets/icons/ui/unlock.svg?react';
import UploadSvg from '@/assets/icons/ui/upload.svg?react';
import WarningSvg from '@/assets/icons/ui/warning.svg?react';
import ZoomInSvg from '@/assets/icons/ui/zoom-in.svg?react';
import ZoomOutSvg from '@/assets/icons/ui/zoom-out.svg?react';
import MachineTranslationSvg from '@/assets/icons/ui/machine-translation.svg?react';
import type { SVGProps } from 'react';
import { svgIcon, type SvgComponent } from './Icon';

/**
 * Icon of the interface, from an SVG file in `src/assets/icons/ui`. Most are drawn after Lucide
 * (ISC license, see LICENSE-lucide.txt there) with its 2px lines; buttons and menus size them with CSS.
 */
function uiIcon(Svg: SvgComponent) {
	return function UiIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
		return (
			<Svg
				width={24}
				height={24}
				aria-hidden="true"
				focusable="false"
				className={className ? `icon ${className}` : 'icon'}
				{...props}
			/>
		);
	};
}

export const AlignBottomIcon = uiIcon(AlignBottomSvg);
export const AlignCenterIcon = uiIcon(AlignCenterSvg);
export const AlignLeftIcon = uiIcon(AlignLeftSvg);
export const AlignMiddleIcon = uiIcon(AlignMiddleSvg);
export const AlignRightIcon = uiIcon(AlignRightSvg);
export const AlignTopIcon = uiIcon(AlignTopSvg);
export const CheckIcon = uiIcon(CheckSvg);
export const ChevronDownIcon = uiIcon(ChevronDownSvg);
export const ChevronRightIcon = uiIcon(ChevronRightSvg);
export const CloseIcon = uiIcon(CloseSvg);
export const DistributeHorizontalIcon = uiIcon(DistributeHorizontalSvg);
export const DistributeVerticalIcon = uiIcon(DistributeVerticalSvg);
export const DownloadIcon = uiIcon(DownloadSvg);
export const FileDownIcon = uiIcon(FileDownSvg);
export const FileTextIcon = uiIcon(FileTextSvg);
/** Fit the selection in view. */
export const FitSelectionIcon = uiIcon(FitSelectionSvg);
/** Fit the whole diagram in view. */
export const FitViewIcon = uiIcon(FitViewSvg);
/** Mirror a component around its vertical axis. */
export const FlipIcon = uiIcon(FlipSvg);
export const GlobeIcon = uiIcon(GlobeSvg);
export const HelpIcon = uiIcon(HelpSvg);
/** Highlight what a state does. */
export const HighlightIcon = uiIcon(HighlightSvg);
export const ImageDownIcon = uiIcon(ImageDownSvg);
export const InfoIcon = uiIcon(InfoSvg);
export const LockIcon = uiIcon(LockSvg);
export const MinusIcon = uiIcon(MinusSvg);
/** No problems found. */
export const OkIcon = uiIcon(OkSvg);
/** Show or hide the side panel; its arrow (`icon__panel-arrow`) turns to say which. */
export const PanelLeftIcon = uiIcon(PanelLeftSvg);
/** Show or hide the inspector. */
export const PanelRightIcon = uiIcon(PanelRightSvg);
export const PlusIcon = uiIcon(PlusSvg);
export const RedoIcon = uiIcon(RedoSvg);
/** Reset to the defaults. */
export const ResetIcon = uiIcon(ResetSvg);
/** Turn a component a quarter to the right. */
export const RotateRightIcon = uiIcon(RotateRightSvg);
export const SearchIcon = uiIcon(SearchSvg);
export const TableIcon = uiIcon(TableSvg);
/** Dark theme. */
export const ThemeDarkIcon = uiIcon(ThemeDarkSvg);
/** Light theme. */
export const ThemeLightIcon = uiIcon(ThemeLightSvg);
/** Theme that follows the system. */
export const ThemeSystemIcon = uiIcon(ThemeSystemSvg);
export const TrashIcon = uiIcon(TrashSvg);
export const UndoIcon = uiIcon(UndoSvg);
export const UnlockIcon = uiIcon(UnlockSvg);
export const UploadIcon = uiIcon(UploadSvg);
/** A problem to fix. */
export const WarningIcon = uiIcon(WarningSvg);
export const ZoomInIcon = uiIcon(ZoomInSvg);
export const ZoomOutIcon = uiIcon(ZoomOutSvg);

/** A robot: marks texts translated automatically. */
export const MachineTranslationIcon = svgIcon(MachineTranslationSvg);
