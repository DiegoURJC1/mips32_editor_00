import { expect, test } from '@playwright/test';
import { openApp, openView } from './helpers';

test('opens the reference datapath without errors', async ({ page }) => {
	const errors: string[] = [];
	page.on('pageerror', (error) => errors.push(error.message));
	page.on('console', (message) => {
		if (message.type() === 'error') errors.push(message.text());
	});

	await openApp(page);
	await expect(page.locator('.react-flow__node')).toHaveCount(23);
	await expect(page.locator('.react-flow__edge')).toHaveCount(54);
	await expect(page.locator('[data-status="mismatch"], [data-status="unconnected"]')).toHaveCount(0);

	// The whole datapath fits in the canvas.
	const canvas = (await page.locator('.react-flow').boundingBox())!;
	for (const node of await page.locator('.react-flow__node').all()) {
		const box = (await node.boundingBox())!;
		expect(box.x).toBeGreaterThanOrEqual(canvas.x);
		expect(box.y).toBeGreaterThanOrEqual(canvas.y);
		expect(box.x + box.width).toBeLessThanOrEqual(canvas.x + canvas.width);
		expect(box.y + box.height).toBeLessThanOrEqual(canvas.y + canvas.height);
	}
	expect(errors).toEqual([]);
});

test('switches between the three views', async ({ page }) => {
	await openApp(page);
	await openView(page, 'State diagram');
	await expect(page.locator('.react-flow__node-state')).toHaveCount(10);
	await openView(page, 'Truth table');
	await expect(page.getByRole('table').locator('tbody tr')).toHaveCount(10);
	await openView(page, 'Datapath');
	await expect(page.locator('.react-flow__node')).toHaveCount(23);
});

test('remembers the language and the theme', async ({ page }) => {
	await openApp(page);
	await page.getByRole('combobox', { name: 'Language' }).click();
	await page.getByRole('option', { name: 'Español (España)' }).click();
	await expect(page.getByRole('tab', { name: 'Camino de datos' })).toBeVisible();

	const theme = page.getByRole('button', { name: /^Tema/ });
	await theme.click();
	await theme.click();
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

	await page.reload();
	await expect(page.getByRole('tab', { name: 'Diagrama de estados' })).toBeVisible();
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
	await expect(page.locator('html')).toHaveAttribute('lang', 'es-ES');
});

test('shows the help and about dialogs', async ({ page }) => {
	await openApp(page);
	await page.getByRole('button', { name: 'Help' }).click();
	await expect(page.getByRole('dialog', { name: 'Help' })).toBeVisible();
	await page.keyboard.press('Escape');
	await expect(page.getByRole('dialog')).toBeHidden();
	await page.getByRole('button', { name: 'About' }).click();
	await expect(page.getByRole('dialog', { name: 'About' })).toContainText('Universidad Rey Juan Carlos');
});
