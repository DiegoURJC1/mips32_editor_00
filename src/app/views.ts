import type { View } from '@/store/uiStore';

/** Ids that tie each view tab to the panel it controls (WAI-ARIA tabs). */
export const viewTabId = (view: View) => `view-tab-${view}`;
export const VIEW_PANEL_ID = 'view-panel';
