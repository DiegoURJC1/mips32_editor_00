import { expect, type Locator, type Page } from '@playwright/test';

/** Opens the editor and waits until the datapath has been drawn. */
export async function openApp(page: Page) {
	await page.goto('./');
	await expect(page.locator('.react-flow__node').first()).toBeVisible();
}

export async function openView(page: Page, name: 'Datapath' | 'State diagram' | 'Truth table') {
	await page.getByRole('tab', { name }).click();
	await expect(page.getByRole('tab', { name })).toHaveAttribute('aria-selected', 'true');
}

export const node = (page: Page, id: string) => page.locator(`.react-flow__node[data-id="${id}"]`);

export const port = (page: Page, nodeId: string, portId: string) =>
	node(page, nodeId).locator(`[data-port="${portId}"]`);

export const inspector = (page: Page) => page.getByRole('complementary', { name: 'Inspector' });

/** Center of an element in page coordinates. */
export async function center(locator: Locator) {
	const box = await locator.boundingBox();
	if (!box) throw new Error('Element is not visible');
	return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}
