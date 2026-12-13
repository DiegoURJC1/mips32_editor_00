import { useLayoutEffect, type RefObject } from 'react';

/**
 * Steps that make the top bar narrower, applied one after the other until its contents fit:
 * 1 hides the subtitle, 2 the name of the language, 3 the title (the logo stays), 4 the names of
 * the views (their icons stay), 5 brings everything closer together for phones and 6 hides the logo.
 * The texts depend on the language, so fixed breakpoints cannot tell when they fit.
 */
export const TOP_BAR_COMPACT_STEPS = 6;

/**
 * Keeps `data-compact` on the bar at the smallest step whose contents fit its width. The groups of
 * the bar do not shrink, so contents that do not fit always show up as horizontal overflow.
 * `deps` are values that change the width of the texts, such as the language.
 */
export function useFitTopBar(ref: RefObject<HTMLElement | null>, deps: readonly unknown[]) {
	useLayoutEffect(() => {
		const bar = ref.current;
		if (!bar) return;
		const fit = () => {
			for (let step = 0; step <= TOP_BAR_COMPACT_STEPS; step++) {
				bar.dataset.compact = String(step);
				if (bar.scrollWidth <= bar.clientWidth) return;
			}
		};
		fit();
		const observer = new ResizeObserver(fit);
		observer.observe(bar);
		// Web fonts may arrive after the first measurement and widen the texts.
		void document.fonts?.ready.then(fit);
		return () => observer.disconnect();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [ref, ...deps]);
}
