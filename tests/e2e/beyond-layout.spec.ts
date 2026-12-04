import { test, expect } from '@playwright/test';

test('story with headline and seven hobby chips; mosaic of hiking, cooking and running', async ({ page }) => {
  await page.goto('/');
  const b = page.locator('#beyond');
  await expect(b.locator('[data-beyond-headline]')).toContainText('Family first');
  await expect(b).toContainText(/family comes first/i);
  await expect(b.locator('[data-hobby-chip]')).toHaveCount(7);
  await expect(b.locator('[data-hobby-grid] [data-hobby]')).toHaveCount(3);
  await expect(b.locator('[data-hobby="hiking"] img')).toHaveAttribute('alt', /.+/);
  await expect(b.locator('[data-hobby="cooking"] img')).toHaveAttribute('alt', /.+/);
  await expect(b.locator('[data-hobby="running"] img')).toHaveCount(0);
  await expect(b.locator('[data-hobby="running"]')).toContainText('Running');
});

test('desktop: mosaic sits right of the story, hiking (portrait photo) is the tall tile', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop layout');
  await page.goto('/');
  const story = (await page.locator('#beyond [data-beyond-story]').boundingBox())!;
  const grid = (await page.locator('#beyond [data-hobby-grid]').boundingBox())!;
  const hike = (await page.locator('#beyond [data-hobby="hiking"]').boundingBox())!;
  const cook = (await page.locator('#beyond [data-hobby="cooking"]').boundingBox())!;
  expect(grid.x).toBeGreaterThan(story.x + story.width - 1);
  expect(hike.height).toBeGreaterThan(cook.height * 1.8);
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
  const photo = page.locator('#beyond [data-hobby="hiking"]');
  expect(await photo.locator('[data-caption]').evaluate((el) => getComputedStyle(el).color)).toBe('rgb(255, 255, 255)');
  await expect(photo.locator('[data-scrim]')).toHaveCount(1);
  const plain = page.locator('#beyond [data-hobby="running"]');
  await expect(plain.locator('[data-scrim]')).toHaveCount(0);
  expect(await plain.locator('[data-caption]').evaluate((el) => getComputedStyle(el).color)).toBe('rgb(17, 19, 24)');
});

test('the portrait hiking photo is shown upright (EXIF orientation applied)', async ({ page }) => {
  await page.goto('/');
  const img = page.locator('#beyond [data-hobby="hiking"] img');
  await img.scrollIntoViewIfNeeded();
  await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  const { w, h } = await img.evaluate((el: HTMLImageElement) => ({ w: el.naturalWidth, h: el.naturalHeight }));
  expect(h).toBeGreaterThan(w);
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
  await expect(b.locator('[data-hobby="running"] svg.lucide-person-running')).toHaveAttribute('aria-hidden', 'true');
  await expect(b.locator('[data-hobby-chip="nordic-walking"]')).toContainText('Nordic walking');
});
