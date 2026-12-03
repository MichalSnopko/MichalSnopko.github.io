import { expect, test } from '@playwright/test';

test('events are grouped by year, newest first, each with a kind pill and place', async ({ page }) => {
  await page.goto('/');
  const years = page.locator('#conferences [data-conf-year]');
  await expect(years).toHaveCount(2);
  await expect(years.nth(0).locator('[data-year]')).toHaveText('2026');
  await expect(years.nth(1).locator('[data-year]')).toHaveText('2024');
  await expect(page.locator('#conferences [data-conference]')).toHaveCount(4);
  await expect(page.locator('#conferences [data-conference] [data-kind]')).toHaveCount(4);
  await expect(page.locator('#conferences [data-conference]', { hasText: 'JSDays 26' })).toContainText('Online');
  await expect(page.locator('#conferences [data-conference]', { hasText: 'AI workshop' })).toContainText('Prague');
});

test('Slovak kind labels and no horizontal scroll', async ({ page }) => {
  await page.goto('/sk/');
  await expect(page.locator('#conferences [data-kind="conference"]').first()).toHaveText('Konferencia');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
