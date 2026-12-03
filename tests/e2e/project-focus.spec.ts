import { expect, test } from '@playwright/test';

const visible = (page: import('@playwright/test').Page) => page.locator('#projects [data-project]:visible');

test('every project shows its focus badge', async ({ page }) => {
  await page.goto('/');
  const all = page.locator('#projects [data-project]');
  const n = await all.count();
  expect(n).toBe(16);
  await expect(page.locator('#projects [data-project] [data-focus-badge]')).toHaveCount(n);
});

test('there is no focus switch for now (badges only)', async ({ page }) => {
  await page.goto('/?focus=frontend#projects');
  await expect(page.locator('[data-focus-filter], [data-focus-bar]')).toHaveCount(0);
  await expect(page.locator('#projects [data-project]:visible')).toHaveCount(16);
});

test('Fullstack badge has a gradient border', async ({ page }) => {
  await page.goto('/');
  const bg = await page.locator('[data-focus-badge="fullstack"]').first().evaluate((el) => getComputedStyle(el).backgroundImage);
  expect(bg).toMatch(/linear-gradient/);
});
