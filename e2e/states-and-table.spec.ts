import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { inspector, openApp, openView } from './helpers';

test.beforeEach(async ({ page }) => {
	await openApp(page);
});

test('a new state gets its own row in the truth table', async ({ page }) => {
	await openView(page, 'State diagram');
	await page.getByRole('button', { name: 'Add State' }).click();
	await expect(page.locator('.react-flow__node-state')).toHaveCount(11);
	await expect(inspector(page).getByRole('heading', { name: 'State 10' })).toBeVisible();

	await inspector(page).getByRole('button', { name: 'Edit in truth table' }).click();
	await expect(page.getByRole('textbox', { name: 'PCWrite, bit 0, state 10' })).toBeFocused();
	await page.keyboard.type('10');
	await expect(page.getByRole('textbox', { name: 'PCWriteCond, bit 0, state 10' })).toHaveValue('0');

	await openView(page, 'State diagram');
	await expect(page.locator('.react-flow__node-state').last()).toContainText('PCWrite = 1');
});

test('reference values are locked', async ({ page }) => {
	await openView(page, 'Truth table');
	const cell = page.getByRole('textbox', { name: 'PCWrite, bit 0, state 0' });
	await cell.click();
	await page.keyboard.type('0');
	await expect(cell).toHaveValue('1');
});

test('the truth table can be exported as CSV', async ({ page }) => {
	await openView(page, 'Truth table');
	const downloadPromise = page.waitForEvent('download');
	await page.getByRole('button', { name: 'Export CSV' }).click();
	const download = await downloadPromise;
	expect(download.suggestedFilename()).toBe('mips32-truth-table.csv');
	const csv = await readFile((await download.path())!, 'utf8');
	const lines = csv.split('\n');
	expect(lines[0]).toMatch(/^State,PCWrite,PCWriteCond,IorD,/);
	expect(lines).toHaveLength(11);
});

test('work is kept after reloading', async ({ page }) => {
	await openView(page, 'State diagram');
	await page.getByRole('button', { name: 'Add State' }).click();
	await page.reload();
	await openView(page, 'State diagram');
	await expect(page.locator('.react-flow__node-state')).toHaveCount(11);
});

test('projects can be exported, reset and imported', async ({ page }) => {
	await openView(page, 'State diagram');
	await page.getByRole('button', { name: 'Add State' }).click();
	const states = page.locator('.react-flow__node-state');
	await expect(states).toHaveCount(11);

	const downloadPromise = page.waitForEvent('download');
	await page.getByRole('button', { name: 'Export', exact: true }).click();
	const download = await downloadPromise;
	expect(download.suggestedFilename()).toBe('mips32-project.json');
	const file = (await download.path())!;

	await page.getByRole('button', { name: 'Reset project' }).click();
	await page.getByRole('dialog').getByRole('button', { name: 'Reset project' }).click();
	await expect(states).toHaveCount(10);

	const chooserPromise = page.waitForEvent('filechooser');
	await page.getByRole('button', { name: 'Import' }).click();
	await (await chooserPromise).setFiles(file);
	await expect(states).toHaveCount(11);
	await expect(page.getByRole('status').filter({ hasText: 'Project imported.' })).toBeVisible();
});
