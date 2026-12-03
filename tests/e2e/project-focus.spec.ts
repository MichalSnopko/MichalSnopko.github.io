import { expect, test } from '@playwright/test';

const visible = (page: import('@playwright/test').Page) => page.locator('#projects [data-project]:visible');

test('every project shows its focus badge', async ({ page }) => {
  await page.goto('/');
  const all = page.locator('#projects [data-project]');
  const n = await all.count();
  expect(n).toBe(16);
  await expect(page.locator('#projects [data-project] [data-focus-badge]')).toHaveCount(n);
});

test('Frontend switch shows only frontend projects and updates the URL', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-focus-filter="frontend"]').click();
  await expect(page).toHaveURL(/[?&]focus=frontend/);
  await expect(visible(page)).toHaveCount(8);
  for (const el of await visible(page).all()) await expect(el).toHaveAttribute('data-focus', 'frontend');
  await expect(page.locator('[data-focus-filter="frontend"]')).toHaveAttribute('aria-pressed', 'true');
});

test('focus and tech combine; empty result shows the message', async ({ page }) => {
  await page.goto('/?focus=frontend&tech=kafka#projects');
  await expect(visible(page)).toHaveCount(0);
  await expect(page.locator('#projects [data-empty]')).toBeVisible();
  await expect(page.locator('[data-focus-filter="frontend"]')).toHaveAttribute('aria-pressed', 'true');
});

test('the two All controls are independent', async ({ page }) => {
  await page.goto('/?focus=fullstack&tech=java#projects');
  await page.locator('[data-focus-filter="all"]').click();
  await expect(page).toHaveURL(/tech=java/);
  await expect(page).not.toHaveURL(/focus=/);
  await page.goto('/?focus=fullstack&tech=java#projects');
  await page.locator('[data-filter-all]').click();
  await expect(page).toHaveURL(/focus=fullstack/);
  await expect(page).not.toHaveURL(/tech=/);
  await expect(visible(page)).toHaveCount(7);
});

test('garbage focus shows everything with All pressed', async ({ page }) => {
  await page.goto('/?focus=xyz#projects');
  await expect(visible(page)).toHaveCount(16);
  await expect(page.locator('[data-focus-filter="all"]')).toHaveAttribute('aria-pressed', 'true');
});

test('Slovak labels and no horizontal scroll', async ({ page }) => {
  await page.goto('/sk/');
  await expect(page.locator('[data-focus-filter="frontend"]')).toHaveText('Frontend');
  await expect(page.locator('[data-focus-filter="all"]')).toHaveText('Všetky');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
