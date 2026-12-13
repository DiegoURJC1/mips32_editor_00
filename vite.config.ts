import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import { defineConfig } from 'vitest/config';

// The app is published on GitHub Pages under /mips32_editor_00/.
export const BASE_PATH = '/mips32_editor_00/';

export default defineConfig({
	base: BASE_PATH,
	plugins: [
		react(),
		// Vector graphics live in .svg files; `import Icon from './icon.svg?react'` makes a component of one.
		svgr({ svgrOptions: { dimensions: false } }),
	],
	resolve: {
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url)),
		},
	},
	build: {
		rolldownOptions: {
			output: {
				// Libraries change less often than the editor, so browsers keep them cached between releases.
				codeSplitting: {
					groups: [
						{ name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
						{ name: 'react-flow', test: /node_modules[\\/](@xyflow|d3-[\w-]+|classcat)[\\/]/ },
						{ name: 'vendor', test: /node_modules[\\/]/ },
					],
				},
			},
		},
	},
	test: {
		environment: 'jsdom',
		globals: false,
		setupFiles: ['./src/test/setup.ts'],
		include: ['src/**/*.test.{ts,tsx}'],
		css: false,
		coverage: {
			provider: 'v8',
			include: ['src/**/*.{ts,tsx}'],
			exclude: ['src/**/*.test.{ts,tsx}', 'src/test/**', 'src/main.tsx'],
		},
	},
});
