import { test as base } from '@playwright/test';
import type { Language } from '../../src/i18n/types';
import { GUIDES } from '../guide/languages';
import { printGuide } from './print';
import { captureScreenshots } from './screenshots';

/** Language of the Playwright project running the tests (one project per language). */
export interface DocsOptions {
	language: Language;
}

const test = base.extend<DocsOptions>({ language: ['en-US', { option: true }] });

// The guide shows the screenshots taken just before.
test.describe.configure({ mode: 'serial' });

test('take the screenshots', async ({ browser, language }) => {
	await captureScreenshots(browser, language, GUIDES[language]);
});

test('print the user guide', async ({ page, language }) => {
	await printGuide(page, language, GUIDES[language]);
});
