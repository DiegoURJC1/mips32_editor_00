import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { expect, type Browser, type Locator, type Page } from '@playwright/test';
import type { Language } from '../../src/i18n/types';
import type { GuideLanguage } from '../guide/languages';

/*
 * Screenshots of the app for the user guides and the READMEs. Every capture is saved as a lossless
 * PNG at three times the screen resolution in `docs/.cache/<language>/`, for the PDF, where text
 * stays sharp even when a figure is enlarged. The READMEs show smaller WebP copies of a few of them,
 * kept in `docs/screenshots/<language>/`. Elements are found by CSS class, not by their text, so the
 * same steps work in every language. Each capture is named after the files it produces.
 */

const VIEWPORT = { width: 1440, height: 900 };
/** Device pixels per CSS pixel of the screenshots. */
const SCALE = 3;
/** Device pixels per CSS pixel of the WebP copies of the READMEs, and their quality. */
const README_SCALE = 2;
const WEBP_QUALITY = 0.86;
const README_SHOTS = new Set(['datapath', 'datapath-dark', 'datapath-inspector', 'state-diagram', 'truth-table']);
/** Sections of the side panel, in order (see `src/app/sidebar/Sidebar.tsx`). */
const SECTIONS = { components: 0, canvas: 1, view: 2, check: 3, align: 4, project: 5 };
const ROOT = new URL('../../', import.meta.url);
/** Path under which the app page can load files of the project, such as fonts in node_modules. */
const FILES_PATH = '/__docs-files/';

/** Encodes a PNG as a smaller WebP with the browser's own encoder (Node has none). */
async function saveWebp(browser: Browser, png: Buffer, file: URL) {
	const page = await browser.newPage();
	const base64 = await page.evaluate(
		async ({ data, quality, scale }) => {
			const bytes = Uint8Array.from(atob(data), (char) => char.charCodeAt(0));
			const bitmap = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
			const canvas = new OffscreenCanvas(Math.round(bitmap.width * scale), Math.round(bitmap.height * scale));
			const context = canvas.getContext('2d')!;
			context.imageSmoothingQuality = 'high';
			context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
			const blob = await canvas.convertToBlob({ type: 'image/webp', quality });
			const buffer = new Uint8Array(await blob.arrayBuffer());
			let binary = '';
			for (const byte of buffer) binary += String.fromCharCode(byte);
			return btoa(binary);
		},
		{ data: png.toString('base64'), quality: WEBP_QUALITY, scale: README_SCALE / SCALE },
	);
	await page.close();
	await writeFile(file, Buffer.from(base64, 'base64'));
}

/**
 * Opens the app in a fresh browser profile, in the given language and color scheme, with motion
 * reduced and, for scripts Noto Sans does not cover, the font of the guide instead of a system one.
 */
async function openApp(browser: Browser, language: Language, guide: GuideLanguage, colorScheme: 'light' | 'dark') {
	const context = await browser.newContext({
		viewport: VIEWPORT,
		deviceScaleFactor: SCALE,
		colorScheme,
		reducedMotion: 'reduce',
		locale: language,
		timezoneId: 'Europe/Madrid',
	});
	await context.addInitScript((lang) => localStorage.setItem('mips32-editor:language', lang), language);
	if (guide.font) {
		const { family } = guide.font;
		await context.route(`**${FILES_PATH}**`, (route) => {
			const path = decodeURIComponent(new URL(route.request().url()).pathname.split(FILES_PATH)[1]!);
			return route.fulfill({ path: fileURLToPath(new URL(path, ROOT)) });
		});
		await context.addInitScript(
			({ href, family: fontFamily }) =>
				document.addEventListener('DOMContentLoaded', () => {
					const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href });
					const style = document.createElement('style');
					style.textContent = `:root { --font-sans: 'Noto Sans Variable', '${fontFamily}', sans-serif; }`;
					document.head.append(link, style);
				}),
			{ href: `${FILES_PATH}node_modules/${guide.font.stylesheet}`, family },
		);
	}
	const page = await context.newPage();
	await page.goto('./');
	await expect(page.locator('.react-flow__node').first()).toBeVisible();
	await settle(page);
	return page;
}

/** Waits for fonts, the initial fit and transitions, and moves the pointer out of the way. */
async function settle(page: Page) {
	await page.evaluate(() => document.fonts.ready);
	await page.mouse.move(VIEWPORT.width - 2, VIEWPORT.height - 2);
	await page.waitForTimeout(700);
}

const node = (page: Page, id: string) => page.locator(`.react-flow__node[data-id="${id}"]`);
const wire = (page: Page, id: string) => page.locator(`.react-flow__edge[data-id="${id}"]`);
const inspector = (page: Page) => page.locator('.inspector');

/** Union of the boxes of several elements, with a margin, as a screenshot clip. */
async function around(locators: Locator[], margin = 24) {
	const boxes = await Promise.all(locators.map((locator) => locator.boundingBox()));
	const valid = boxes.filter((box) => box !== null);
	const left = Math.min(...valid.map((b) => b.x)) - margin;
	const top = Math.min(...valid.map((b) => b.y)) - margin;
	const right = Math.max(...valid.map((b) => b.x + b.width)) + margin;
	const bottom = Math.max(...valid.map((b) => b.y + b.height)) + margin;
	return { x: Math.max(0, left), y: Math.max(0, top), width: right - left, height: bottom - top };
}

/** Area covered by the nodes and wires of the visible diagram. */
async function diagramArea(page: Page, margin = 16) {
	const rect = await page.locator('.react-flow__node, .react-flow__edge-path').evaluateAll((elements) =>
		elements
			.map((element) => {
				const { left, top, right, bottom } = element.getBoundingClientRect();
				return { left, top, right, bottom };
			})
			.reduce((a, b) => ({
				left: Math.min(a.left, b.left),
				top: Math.min(a.top, b.top),
				right: Math.max(a.right, b.right),
				bottom: Math.max(a.bottom, b.bottom),
			})),
	);
	return {
		x: rect.left - margin,
		y: rect.top - margin,
		width: rect.right - rect.left + 2 * margin,
		height: rect.bottom - rect.top + 2 * margin,
	};
}

/** A side panel without the empty space below its last section. */
async function panelContent(panel: Locator) {
	const box = (await panel.boundingBox())!;
	const bottom = await panel
		.locator('section')
		.evaluateAll((sections) => Math.max(...sections.map((section) => section.getBoundingClientRect().bottom)));
	return { x: box.x, y: box.y, width: box.width, height: bottom - box.y + 4 };
}

/**
 * Numbered markers over the interface, placed on the elements the guide describes (its legend uses
 * the same numbers and order).
 */
async function addInterfaceMarkers(page: Page) {
	const box = async (selector: string, index = 0) => (await page.locator(selector).nth(index).boundingBox())!;
	const topbar = await box('.topbar');
	const sidebar = await box('.sidebar');
	const language = await box('.topbar__language');
	const actions = await box('.topbar__actions');
	const tabs = await box('.view-tabs');
	const history = await box('.topbar__history');
	const canvas = await box('.flow-canvas');
	const controls = await box('.canvas-toolbar');
	const minimap = await box('.react-flow__minimap');
	const panel = await box('.inspector');
	const headings = await Promise.all(Object.values(SECTIONS).map((index) => box('.sidebar__heading', index)));
	const barBottom = topbar.y + topbar.height;
	const points = [
		{ x: tabs.x + tabs.width / 2, y: barBottom },
		{ x: history.x + history.width / 2, y: barBottom },
		{ x: (language.x + actions.x + actions.width) / 2, y: barBottom },
		// On the edge of the panel, clear of the problem count of the Check section.
		...headings.map((heading) => ({ x: sidebar.x + sidebar.width, y: heading.y + heading.height / 2 })),
		{ x: canvas.x + 30, y: canvas.y + 30 },
		{ x: controls.x - 20, y: controls.y + controls.height / 2 },
		{ x: minimap.x, y: minimap.y },
		{ x: panel.x, y: panel.y + 32 },
	];
	await page.evaluate((list) => {
		list.forEach(({ x, y }, index) => {
			const marker = document.createElement('div');
			marker.className = 'docs-marker';
			marker.textContent = String(index + 1);
			marker.style.cssText = `position: fixed; z-index: 10000; left: ${x - 13}px; top: ${y - 13}px;
				width: 26px; height: 26px; border: 2px solid #fff; border-radius: 50%; background: #c66f00;
				color: #fff; font: 700 12px/22px 'Noto Sans Variable', sans-serif; text-align: center;
				box-shadow: 0 1px 4px rgb(20 33 61 / 0.35);`;
			document.body.append(marker);
		});
	}, points);
}

/** Folds or unfolds sections of the side panel. */
async function toggleSections(page: Page, sections: (keyof typeof SECTIONS)[]) {
	for (const section of sections) await page.locator('.sidebar__toggle').nth(SECTIONS[section]).click();
}

/** Picks an option of a select of the app (`src/components/ui/Select.tsx`) by its position. */
async function pickOption(page: Page, select: Locator, index: number) {
	await select.click();
	await page.getByRole('option').nth(index).click();
}

/**
 * Shows the selection at its real size, in the middle of the canvas, so that small crops are sharp: Fit
 * selection, then 100 %, both from the View section of the side panel.
 */
async function zoomToSelection(page: Page) {
	const buttons = page.locator('.sidebar__section').nth(SECTIONS.view).locator('.sidebar__content button');
	await buttons.nth(1).click();
	await buttons.nth(0).click();
	await settle(page);
}

async function selectWire(page: Page, id: string) {
	await wire(page, id).focus();
	await page.keyboard.press('Enter');
	await expect(inspector(page)).toBeVisible();
}

async function clearSelection(page: Page) {
	await page.keyboard.press('Escape');
	await page.locator('.react-flow__pane').click({ position: { x: 5, y: 5 } });
}

export async function captureScreenshots(browser: Browser, language: Language, guide: GuideLanguage) {
	const cache = new URL(`docs/.cache/${language}/`, ROOT);
	const readme = new URL(`docs/screenshots/${language}/`, ROOT);
	await mkdir(cache, { recursive: true });
	await mkdir(readme, { recursive: true });
	const save = async (name: string, png: Buffer) => {
		await writeFile(new URL(`${name}.png`, cache), png);
		if (README_SHOTS.has(name)) await saveWebp(browser, png, new URL(`${name}.webp`, readme));
	};

	const page = await openApp(browser, language, guide, 'light');

	// Datapath
	await save('datapath', await page.screenshot());
	await save('palette', await page.locator('.sidebar__section').first().screenshot());

	await node(page, 'mux6').click();
	await settle(page);
	await save('datapath-inspector', await page.screenshot());
	await save('mux-inspector', await page.screenshot({ clip: await panelContent(inspector(page)) }));
	// With the tools folded, the titles of every section of the side panel are in view.
	const tools: (keyof typeof SECTIONS)[] = ['canvas', 'view', 'check', 'align'];
	await toggleSections(page, tools);
	await settle(page);
	await addInterfaceMarkers(page);
	await save('interface-map', await page.screenshot());
	await page.evaluate(() => document.querySelectorAll('.docs-marker').forEach((marker) => marker.remove()));
	await toggleSections(page, tools);

	await node(page, 'control').click();
	const form = page.locator('.signal-form');
	await form.getByRole('textbox').first().fill(guide.content.samples.newSignal);
	await form.getByRole('button').click();
	await settle(page);
	const signalsSection = form.locator('xpath=ancestor::section[1]');
	await save('control-signals', await signalsSection.screenshot());

	const bent = 'registerB.out->mux5.in-0';
	await selectWire(page, bent);
	await zoomToSelection(page);
	await save('wire-bends', await page.screenshot({ clip: await around([wire(page, bent)], 64) }));

	await selectWire(page, 'signExtend.out->shiftLeft2.in');
	const width = inspector(page).getByRole('textbox').last();
	await width.fill('16');
	await width.press('Enter');
	await zoomToSelection(page);
	await clearSelection(page);
	await settle(page);
	await save(
		'width-error',
		await page.screenshot({ clip: await around([node(page, 'signExtend'), node(page, 'shiftLeft2')], 40) }),
	);

	// The history now holds several steps, so the undo button of the top bar is enabled.
	await save('topbar', await page.locator('.topbar').screenshot());
	await page.keyboard.press('Control+z');
	await page.keyboard.press('Control+z');
	// The project is back to the reference design; reloading also empties the history.
	await page.reload();
	await expect(page.locator('.react-flow__node').first()).toBeVisible();
	await settle(page);

	// Side panel tools
	const section = (name: keyof typeof SECTIONS) => page.locator('.sidebar__section').nth(SECTIONS[name]);
	await save('canvas-settings', await section('canvas').screenshot());
	// A new multiplexer, whose inputs are not connected yet.
	await page.locator('.palette__item').first().click();
	await clearSelection(page);
	await settle(page);
	await save('problems', await section('check').screenshot());
	await page.keyboard.press('Control+z');
	await expect(page.locator('.problem-badge--ok')).toBeVisible();
	const highlight = section('check').getByRole('combobox');
	await pickOption(page, highlight, 1);
	await settle(page);
	// Without the minimap, which would cover a corner of the diagram.
	const minimap = page.locator('.react-flow__minimap');
	await minimap.evaluate((el) => (el.style.visibility = 'hidden'));
	await save('state-highlight', await page.screenshot({ clip: await diagramArea(page) }));
	await minimap.evaluate((el) => (el.style.visibility = ''));
	await pickOption(page, highlight, 0);

	// State diagram
	await page.locator('#view-tab-states').click();
	await expect(page.locator('.react-flow__node').first()).toBeVisible();
	await settle(page);
	await save('state-diagram', await page.screenshot());
	await save('state-diagram-canvas', await page.screenshot({ clip: await diagramArea(page) }));
	await node(page, 'state-2').click();
	await settle(page);
	await save('state-inspector', await page.screenshot({ clip: await panelContent(inspector(page)) }));

	// Truth table
	await page.locator('#view-tab-table').click();
	await expect(page.locator('table')).toBeVisible();
	await settle(page);
	await save('truth-table', await page.screenshot());
	const table = page.locator('.truth-table-view__scroller');
	const box = (await table.boundingBox())!;
	await save('truth-table-detail', await page.screenshot({ clip: { ...box, height: Math.min(box.height, 330) } }));

	await page.context().close();

	// Dark theme
	const dark = await openApp(browser, language, guide, 'dark');
	await save('datapath-dark', await dark.screenshot());
	await dark.context().close();
}
