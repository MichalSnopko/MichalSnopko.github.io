import { test, expect } from '@playwright/test';

test.describe('mobile', () => {
  test.skip(({ isMobile }) => !isMobile, 'mobile only');

  test('header stays visible after scrolling far down', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.scrollTo(0, 3000));
    await page.waitForTimeout(100);
    const box = await page.locator('[data-menu-toggle]').boundingBox();
    expect(box).not.toBeNull();
    expect(box!.y).toBeGreaterThanOrEqual(0);
    expect(box!.y).toBeLessThan(80);
  });

  test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });
    test('section nav and language switch are reachable', async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('#mobile-nav a[href="#experience"]')).toBeVisible();
      await expect(page.locator('[data-lang-switch]:visible')).toHaveCount(1);
      await page.locator('#mobile-nav a[href="#experience"]').click();
      await expect(page).toHaveURL(/#experience$/);
    });
  });
});

test('filtering by a tech outside the filter bar shows an active chip', async ({ page }) => {
  await page.goto('/?tech=ngrx#projects');
  const pressed = page.locator('[data-filter-bar] [aria-pressed="true"]');
  await expect(pressed).toHaveCount(1);
  await expect(pressed).toContainText('NgRx');
  await page.locator('[data-filter-bar] [data-filter-all]').click();
  await expect(page.locator('[data-filter-bar] [data-filter-extra]')).toBeHidden();
});

test('sidebar has an e-mail link (desktop)', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop sidebar');
  await page.goto('/');
  await expect(page.locator('aside[data-sidebar] a[href^="mailto:"]')).toHaveCount(1);
});
