import { test, expect } from '@playwright/test';

test('EN home renders', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('main')).toBeVisible();
});

test('SK home renders', async ({ page }) => {
  await page.goto('/sk/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'sk');
  await expect(page.locator('main')).toBeVisible();
});

test('no horizontal scroll', async ({ page }) => {
  await page.goto('/');
  const [sw, cw] = await page.evaluate(() => [
    document.documentElement.scrollWidth,
    document.documentElement.clientWidth,
  ]);
  expect(sw).toBeLessThanOrEqual(cw);
});
