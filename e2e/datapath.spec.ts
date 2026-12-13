import { expect, test } from '@playwright/test';
import { center, inspector, node, openApp, openView, port } from './helpers';

test.beforeEach(async ({ page }) => {
	await openApp(page);
});

test('adding inputs to a multiplexer widens its select signal', async ({ page }) => {
	await node(page, 'mux1').click();
	await expect(inspector(page).getByRole('heading', { name: 'Mux 1' })).toBeVisible();
	await inspector(page).getByRole('button', { name: 'Add input' }).click();
	await expect(inspector(page)).toContainText('Select signal: 2 bits');
	await expect(port(page, 'mux1', 'in-2')).toBeVisible();

	await openView(page, 'Truth table');
	await expect(page.getByRole('columnheader', { name: 'IorD' })).toHaveAttribute('colspan', '2');
});

test('custom control signals become truth table columns', async ({ page }) => {
	await node(page, 'control').click();
	const form = inspector(page).getByRole('form', { name: 'Add signal' });
	await form.getByRole('textbox', { name: 'Name' }).fill('ExtOp');
	await form.getByRole('textbox', { name: 'Width (bits)' }).fill('2');
	await form.getByRole('button', { name: 'Add signal' }).click();
	await expect(node(page, 'control')).toContainText('ExtOp');

	await openView(page, 'Truth table');
	await expect(page.getByRole('columnheader', { name: 'ExtOp' })).toHaveAttribute('colspan', '2');
});

test('components from the palette can be deleted, the reference ones cannot', async ({ page }) => {
	const nodes = page.locator('.react-flow__node');
	await page.getByRole('button', { name: 'Add Multiplexer' }).click();
	await expect(nodes).toHaveCount(24);
	await expect(inspector(page)).toBeVisible();
	await page.keyboard.press('Delete');
	await expect(nodes).toHaveCount(23);

	await node(page, 'alu').click();
	await page.keyboard.press('Delete');
	await expect(nodes).toHaveCount(23);
	await expect(inspector(page).getByRole('button', { name: 'Delete' })).toBeDisabled();
});

test('wires are drawn between ports, with bends while Space is held', async ({ page }) => {
	await page.getByRole('button', { name: 'Add NOT gate' }).click();
	const gate = page.locator('.react-flow__node.selected');
	const gateId = await gate.getAttribute('data-id');
	await page.getByRole('button', { name: 'Clear selection' }).click();

	const from = await center(port(page, 'and', 'out'));
	const to = await center(port(page, gateId!, 'in'));
	const bend = { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - 60 };

	await page.mouse.move(from.x, from.y);
	await page.mouse.down();
	await page.mouse.move(from.x, bend.y, { steps: 5 });
	await page.keyboard.down('Space');
	await page.mouse.move(bend.x, bend.y, { steps: 10 });
	await page.keyboard.up('Space');
	await page.mouse.move(to.x, to.y, { steps: 10 });
	await page.mouse.up();

	const wire = page.locator(`.react-flow__edge[data-id="and.out->${gateId}.in"]`);
	await expect(wire).toHaveCount(1);
	const path = await wire.locator('path.wire').first().getAttribute('d');
	expect(path?.match(/L/g)?.length ?? 0).toBeGreaterThan(1);
	await expect(port(page, gateId!, 'in')).toHaveAttribute('data-status', 'ok');
});

test('changes can be undone and redone from the top bar and the keyboard', async ({ page }) => {
	const nodes = page.locator('.react-flow__node');
	const undo = page.getByRole('button', { name: /^Undo/ });
	const redo = page.getByRole('button', { name: /^Redo/ });
	await expect(undo).toBeDisabled();

	await page.getByRole('button', { name: 'Add XOR gate' }).click();
	await expect(nodes).toHaveCount(24);
	await expect(undo).toHaveAccessibleName(/add element/);

	await undo.click();
	await expect(nodes).toHaveCount(23);
	await page.keyboard.press('Control+Shift+z');
	await expect(nodes).toHaveCount(24);

	await node(page, 'mux1').click();
	await inspector(page).getByRole('button', { name: 'Add input' }).click();
	await expect(port(page, 'mux1', 'in-2')).toBeVisible();
	await page.locator('.react-flow__pane').click({ position: { x: 5, y: 5 } });
	await page.keyboard.press('Control+z');
	await expect(port(page, 'mux1', 'in-2')).toHaveCount(0);
	await expect(redo).toBeEnabled();
});
