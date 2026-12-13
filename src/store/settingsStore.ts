import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type ThemePreference = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

export const THEME_ORDER: readonly ThemePreference[] = ['system', 'light', 'dark'];

/** Snap grids that divide the 10px step of the components, so ports always lie on the grid. */
export const GRID_SIZES = [5, 10] as const;

/** How the grid is drawn on the canvas. */
export const GRID_STYLES = ['dots', 'lines', 'none'] as const;
export type GridStyle = (typeof GRID_STYLES)[number];

/** When the names of the ports of the datapath are shown. */
export const PORT_NAME_MODES = ['always', 'hover', 'hidden'] as const;
export type PortNameMode = (typeof PORT_NAME_MODES)[number];

/** Sections of the side panel that can be folded. */
export type SidebarSectionId = 'components' | 'canvas' | 'view' | 'check' | 'align' | 'project';

export interface Settings {
	theme: ThemePreference;
	/** Snap grid of the canvases, in pixels. */
	gridSize: number;
	/** Moving and drawing snap to the grid (holding Alt disables it for a moment). */
	snapToGrid: boolean;
	gridStyle: GridStyle;
	/** Bus widths such as `[32]` next to the ports. */
	showBusWidths: boolean;
	portNames: PortNameMode;
	showMinimap: boolean;
	/** Nothing on the canvases can be moved, connected, added or deleted. */
	canvasLocked: boolean;
	collapsedSections: SidebarSectionId[];
}

interface SettingsActions {
	setTheme: (theme: ThemePreference) => void;
	cycleTheme: () => void;
	setGridSize: (gridSize: number) => void;
	setSnapToGrid: (snap: boolean) => void;
	setGridStyle: (style: GridStyle) => void;
	setShowBusWidths: (show: boolean) => void;
	setPortNames: (mode: PortNameMode) => void;
	setShowMinimap: (show: boolean) => void;
	setCanvasLocked: (locked: boolean) => void;
	toggleSection: (section: SidebarSectionId) => void;
	resetCanvasSettings: () => void;
}

export const DEFAULT_SETTINGS: Settings = {
	theme: 'system',
	gridSize: 10,
	snapToGrid: true,
	gridStyle: 'dots',
	showBusWidths: true,
	portNames: 'always',
	showMinimap: true,
	canvasLocked: false,
	collapsedSections: [],
};

/** Settings that "Reset canvas settings" restores. */
const CANVAS_DEFAULTS = {
	gridSize: DEFAULT_SETTINGS.gridSize,
	snapToGrid: DEFAULT_SETTINGS.snapToGrid,
	gridStyle: DEFAULT_SETTINGS.gridStyle,
	showBusWidths: DEFAULT_SETTINGS.showBusWidths,
	portNames: DEFAULT_SETTINGS.portNames,
	showMinimap: DEFAULT_SETTINGS.showMinimap,
} satisfies Partial<Settings>;

const validGridSize = (size: number) =>
	(GRID_SIZES as readonly number[]).includes(size) ? size : DEFAULT_SETTINGS.gridSize;

export const useSettingsStore = create<Settings & SettingsActions>()(
	persist(
		(set, get) => ({
			...DEFAULT_SETTINGS,
			setTheme: (theme) => set({ theme }),
			cycleTheme: () => {
				const index = THEME_ORDER.indexOf(get().theme);
				set({ theme: THEME_ORDER[(index + 1) % THEME_ORDER.length] });
			},
			setGridSize: (gridSize) => set({ gridSize: validGridSize(gridSize) }),
			setSnapToGrid: (snapToGrid) => set({ snapToGrid }),
			setGridStyle: (gridStyle) => set({ gridStyle }),
			setShowBusWidths: (showBusWidths) => set({ showBusWidths }),
			setPortNames: (portNames) => set({ portNames }),
			setShowMinimap: (showMinimap) => set({ showMinimap }),
			setCanvasLocked: (canvasLocked) => set({ canvasLocked }),
			toggleSection: (section) => {
				const collapsed = get().collapsedSections;
				set({
					collapsedSections: collapsed.includes(section)
						? collapsed.filter((id) => id !== section)
						: [...collapsed, section],
				});
			},
			resetCanvasSettings: () => set(CANVAS_DEFAULTS),
		}),
		{
			name: 'mips32-editor:settings',
			version: 3,
			storage: createJSONStorage(() => localStorage),
			// Version 1 allowed grids of 20 and 40px, which no longer fit the ports; version 3 added
			// settings, which take their defaults (the stored ones are merged over them).
			migrate: (persisted) => {
				const settings = persisted as Partial<Settings>;
				return {
					...settings,
					gridSize: validGridSize(settings.gridSize ?? DEFAULT_SETTINGS.gridSize),
				} as Settings;
			},
			partialize: ({
				theme,
				gridSize,
				snapToGrid,
				gridStyle,
				showBusWidths,
				portNames,
				showMinimap,
				canvasLocked,
				collapsedSections,
			}) => ({
				theme,
				gridSize,
				snapToGrid,
				gridStyle,
				showBusWidths,
				portNames,
				showMinimap,
				canvasLocked,
				collapsedSections,
			}),
		},
	),
);
