import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';
import { i18n, initI18n } from '@/i18n';
import { useProjectStore } from '@/store/project/projectStore';
import { useSettingsStore } from '@/store/settingsStore';
import { useUiStore } from '@/store/uiStore';

// jsdom lacks a few browser APIs used by React Flow and the theme logic.
class ResizeObserverStub {
	observe() {}
	unobserve() {}
	disconnect() {}
}
globalThis.ResizeObserver ??= ResizeObserverStub as unknown as typeof ResizeObserver;

window.matchMedia ??= ((query: string) => ({
	matches: false,
	media: query,
	onchange: null,
	addEventListener: () => {},
	removeEventListener: () => {},
	addListener: () => {},
	removeListener: () => {},
	dispatchEvent: () => false,
})) as typeof window.matchMedia;

initI18n({ language: 'en-US' });

const initialProject = useProjectStore.getInitialState();
const initialSettings = useSettingsStore.getInitialState();
const initialUi = useUiStore.getInitialState();

// Every test starts from the reference project, default settings and English.
beforeEach(async () => {
	localStorage.clear();
	useProjectStore.setState(initialProject, true);
	// Forget the step being merged so the tests do not depend on each other.
	initialProject.endGesture();
	useSettingsStore.setState(initialSettings, true);
	useUiStore.setState(initialUi, true);
	await i18n.changeLanguage('en-US');
});

afterEach(() => cleanup());
