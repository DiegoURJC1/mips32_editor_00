import { fileURLToPath } from 'node:url';
import type { Page } from '@playwright/test';
import type { Language } from '../../src/i18n/types';
import type { GuideLanguage } from '../guide/languages';
import { escapeHtml } from '../guide/markup';
import { renderGuide } from '../guide/template';

/** The guide is served from this origin, so the page can read its own images and fonts. */
const ORIGIN = 'https://guide.local/';
const ROOT = new URL('../../', import.meta.url);

const footer = (title: string, fonts = '') => `
	<div style="width: 100%; padding: 0 24mm; display: flex; justify-content: space-between;
		font-family: 'Segoe UI', ${fonts ? `${fonts}, ` : ''}sans-serif;
		font-size: 7.5pt; color: #51608a;">
		<span>${escapeHtml(title)}</span>
		<span class="pageNumber"></span>
	</div>`;

/** Prints the user guide of a language to `public/user-guide-<language>.pdf`. */
export async function printGuide(page: Page, language: Language, guide: GuideLanguage) {
	const pagePath = `/docs/guide/${language}.html`;
	const html = renderGuide(language, guide);
	await page.route(`${ORIGIN}**`, (route) => {
		const { pathname } = new URL(route.request().url());
		if (pathname === pagePath) return route.fulfill({ body: html, contentType: 'text/html; charset=utf-8' });
		return route.fulfill({ path: fileURLToPath(new URL(decodeURIComponent(pathname.slice(1)), ROOT)) });
	});
	await page.goto(new URL(pagePath.slice(1), ORIGIN).href);
	await page.evaluate(() => document.fonts.ready);
	await page.waitForFunction(() => [...document.images].every((image) => image.complete));

	// The screenshots are lossless PNG at three times the screen resolution, and the PDF keeps them so.
	await page.pdf({
		path: fileURLToPath(new URL(`public/user-guide-${language}.pdf`, ROOT)),
		preferCSSPageSize: true,
		printBackground: true,
		displayHeaderFooter: true,
		headerTemplate: '<span></span>',
		footerTemplate: footer(guide.content.meta.title, guide.font?.system),
		outline: true,
		tagged: true,
	});
}
