import { test, expect } from '@playwright/test';

test('story with headline and seven hobby chips; mosaic of running, hiking and cooking', async ({ page }) => {
  await page.goto('/');
  const b = page.locator('#beyond');
  await expect(b.locator('[data-beyond-headline]')).toContainText('Family first');
  await expect(b).toContainText(/family man/i);
  await expect(b.locator('[data-hobby-chip]')).toHaveCount(7);
  await expect(b.locator('[data-hobby-grid] [data-hobby]')).toHaveCount(3);
  await expect(b.locator('[data-hobby="running"] img')).toHaveAttribute('alt', /.+/);
  await expect(b.locator('[data-hobby="hiking"] img')).toHaveCount(0);
  await expect(b.locator('[data-hobby="hiking"]')).toContainText('Hiking');
});

test('desktop: mosaic sits right of the story, running is the tall tile', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop layout');
  await page.goto('/');
  const story = (await page.locator('#beyond [data-beyond-story]').boundingBox())!;
  const grid = (await page.locator('#beyond [data-hobby-grid]').boundingBox())!;
  const run = (await page.locator('#beyond [data-hobby="running"]').boundingBox())!;
  const hike = (await page.locator('#beyond [data-hobby="hiking"]').boundingBox())!;
  expect(grid.x).toBeGreaterThan(story.x + story.width - 1);
  expect(run.height).toBeGreaterThan(hike.height * 1.8);
});

test('mobile: mosaic below the story, no horizontal scroll', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile layout');
  await page.goto('/');
  const story = (await page.locator('#beyond [data-beyond-story]').boundingBox())!;
  const grid = (await page.locator('#beyond [data-hobby-grid]').boundingBox())!;
  expect(grid.y).toBeGreaterThanOrEqual(story.y + story.height);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('captions: white on a scrim over photos, heading colour on placeholder tiles (light mode)', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('theme', 'light'));
  await page.goto('/');
  const photo = page.locator('#beyond [data-hobby="running"]');
  expect(await photo.locator('[data-caption]').evaluate((el) => getComputedStyle(el).color)).toBe('rgb(255, 255, 255)');
  await expect(photo.locator('[data-scrim]')).toHaveCount(1);
  const plain = page.locator('#beyond [data-hobby="hiking"]');
  await expect(plain.locator('[data-scrim]')).toHaveCount(0);
  expect(await plain.locator('[data-caption]').evaluate((el) => getComputedStyle(el).color)).toBe('rgb(17, 19, 24)');
});

test('running placeholder image carries no text of its own', async () => {
  const { readFileSync } = await import('node:fs');
  expect(readFileSync('src/assets/hobbies/running-placeholder.svg', 'utf8')).not.toMatch(/<text/);
});

test('hobby icons are Lucide icons, one per sport', async ({ page }) => {
  await page.goto('/');
  const b = page.locator('#beyond');
  const expected = {
    running: 'person-running',
    swimming: 'person-swimming',
    cycling: 'person-cycling',
    'nordic-walking': 'person-walking-stick',
    hiking: 'mountain-snow',
    cooking: 'chef-hat',
    learning: 'book-open',
  };
  for (const [id, icon] of Object.entries(expected)) {
    await expect(b.locator(`[data-hobby-chip="${id}"] svg.lucide-${icon}`)).toHaveCount(1);
  }
  await expect(b.locator('[data-hobby="hiking"] svg.lucide-mountain-snow')).toHaveAttribute('aria-hidden', 'true');
  await expect(b.locator('[data-hobby-chip="nordic-walking"]')).toContainText('Nordic walking');
});
