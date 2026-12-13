import { fileURLToPath } from 'node:url';
import { defineConfig } from '@playwright/test';
import { GUIDE_LANGUAGES } from '../guide/languages';
import type { DocsOptions } from './guide.docs';

const PORT = 4174;
export const DOCS_BASE_URL = `http://localhost:${PORT}/mips32_editor_00/`;

/**
 * Generates the documentation (see docs/README.md): for every language, the screenshots of
 * `docs/screenshots/<language>/` and then `public/user-guide-<language>.pdf`. It runs on a fresh
 * production build in a clean browser profile, so every run gives the same result.
 *
 *   npm run docs                       every language
 *   npm run docs -- --project=es-ES    one language
 *   npm run docs:guide                 only reprint the PDFs, with the current screenshots
 */
export default defineConfig<DocsOptions>({
	testDir: '.',
	testMatch: '*.docs.ts',
	workers: 1,
	reporter: 'list',
	timeout: 180_000,
	use: { baseURL: DOCS_BASE_URL, browserName: 'chromium' },
	projects: GUIDE_LANGUAGES.map((language) => ({ name: language, use: { language } })),
	webServer: {
		command: `npm run build && npx vite preview --port ${PORT} --strictPort`,
		cwd: fileURLToPath(new URL('../..', import.meta.url)),
		url: DOCS_BASE_URL,
		reuseExistingServer: true,
		timeout: 180_000,
	},
});
