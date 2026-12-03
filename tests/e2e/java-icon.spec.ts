import { expect, test } from '@playwright/test';

const javaChipIcon = (page: import('@playwright/test').Page) =>
  page.locator('#projects [data-filter-bar] [data-tech="java"] img');

test('Java chip icon is rendered larger than the 14px box (tall, narrow logo)', async ({ page }) => {
  await page.goto('/');
  const box = (await javaChipIcon(page).boundingBox())!;
  expect(box.height).toBeGreaterThanOrEqual(18);
});

test('Java logo is brightened in dark mode only', async ({ page }) => {
  await page.goto('/');
  expect(await javaChipIcon(page).evaluate((el) => getComputedStyle(el).filter)).toMatch(/brightness/);
  await page.addInitScript(() => localStorage.setItem('theme', 'light'));
  await page.goto('/');
  expect(await javaChipIcon(page).evaluate((el) => getComputedStyle(el).filter)).toBe('none');
});

test('Testing group shows JUnit and Mockito', async ({ page }) => {
  await page.goto('/');
  const g = page.locator('#stack [data-skill-group]').filter({ hasText: /Testing/ });
  await expect(g).toContainText('JUnit');
  await expect(g).toContainText('Mockito');
});
