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

test('beyond code: family text and five hobbies, only running has a photo', async ({ page }) => {
  await page.goto('/');
  const beyond = page.locator('#beyond');
  await expect(beyond).toContainText(/family/i);
  await expect(beyond.locator('[data-hobby]')).toHaveCount(5);
  await expect(beyond.locator('[data-hobby="running"] img')).toHaveCount(1);
  await expect(beyond.locator('[data-hobby="running"] img')).toHaveAttribute('alt', /.+/);
  await expect(beyond.locator('[data-hobby="hiking"] img')).toHaveCount(0);
});

test('education lists university and languages', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#experience')).toContainText('Applied Informatics');
  await expect(page.locator('#about')).toContainText('B2');
});

test('contact has a mailto link', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#contact a[href^="mailto:"]')).toHaveCount(1);
});

test('SK: beyond code heading is Slovak', async ({ page }) => {
  await page.goto('/sk/');
  await expect(page.locator('#beyond h2')).toHaveText('Mimo kódu');
  await expect(page.locator('#beyond [data-hobby="cooking"]')).toContainText('Varenie a pečenie');
});
