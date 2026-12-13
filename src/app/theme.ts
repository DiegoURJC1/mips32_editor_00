import { useEffect, useSyncExternalStore } from 'react';
import { useSettingsStore, type ResolvedTheme } from '@/store/settingsStore';

const DARK_QUERY = '(prefers-color-scheme: dark)';

function subscribeToSystemTheme(onChange: () => void) {
	const query = window.matchMedia(DARK_QUERY);
	query.addEventListener('change', onChange);
	return () => query.removeEventListener('change', onChange);
}

const systemPrefersDark = () => window.matchMedia(DARK_QUERY).matches;

/** Theme actually in use, resolving the "system" preference. */
export function useResolvedTheme(): ResolvedTheme {
	const preference = useSettingsStore((state) => state.theme);
	const prefersDark = useSyncExternalStore(subscribeToSystemTheme, systemPrefersDark, () => false);
	if (preference === 'system') return prefersDark ? 'dark' : 'light';
	return preference;
}

/** Applies the resolved theme to the document so CSS tokens follow it. */
export function useDocumentTheme(): ResolvedTheme {
	const theme = useResolvedTheme();
	useEffect(() => {
		document.documentElement.dataset.theme = theme;
	}, [theme]);
	return theme;
}
