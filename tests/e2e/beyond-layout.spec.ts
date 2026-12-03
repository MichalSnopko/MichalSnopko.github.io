import { test, expect } from '@playwright/test';

test('desktop: running card is a tall feature, other hobbies have room', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop layout');
  await page.goto('/');
  const run = await page.locator('#beyond [data-hobby="running"]').boundingBox();
  const hike = await page.locator('#beyond [data-hobby="hiking"]').boundingBox();
  expect(run!.height).toBeGreaterThan(hike!.height * 1.5);
  expect(hike!.width).toBeGreaterThanOrEqual(220);
});

test('mobile: running card spans the full width', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile layout');
  await page.goto('/');
  const grid = await page.locator('#beyond [data-hobby-grid]').boundingBox();
  const run = await page.locator('#beyond [data-hobby="running"]').boundingBox();
  expect(Math.abs(run!.width - grid!.width)).toBeLessThanOrEqual(1);
});
