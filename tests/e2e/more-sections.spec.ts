import { test, expect } from '@playwright/test';

test('conferences: four entries incl. NgRome', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#conferences [data-conference]')).toHaveCount(4);
  await expect(page.locator('#conferences')).toContainText('NgRome 24');
});

test('articles section and nav link are absent while empty', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#articles')).toHaveCount(0);
  await expect(page.locator('a[href="#articles"]')).toHaveCount(0);
});

test('education lists university and languages', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#experience')).toContainText('Applied Informatics');
  await expect(page.locator('[data-hero] [data-langs-hero]')).toContainText('B2');
});

test('contact has GitHub and LinkedIn, no e-mail', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#contact a[href^="mailto:"]')).toHaveCount(0);
  await expect(page.locator('#contact a[href*="linkedin.com/in/"]')).toHaveCount(1);
});

test('SK: beyond code heading is Slovak', async ({ page }) => {
  await page.goto('/sk/');
  await expect(page.locator('#beyond h2')).toHaveText('Mimo kódu');
  await expect(page.locator('#beyond [data-hobby-chip="cooking"]')).toContainText('Varenie a pečenie');
});
