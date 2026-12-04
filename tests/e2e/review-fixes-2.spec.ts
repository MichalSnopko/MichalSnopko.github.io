import { expect, test } from '@playwright/test';

test.describe('scroll reveal never hides content for good', () => {
  test.use({ contextOptions: { reducedMotion: 'no-preference' } });

  test('printing shows sections the visitor never scrolled to', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveClass(/reveal/);
    await page.emulateMedia({ media: 'print' });
    const block = page.locator('#contact > *').first();
    await expect(block).not.toHaveAttribute('data-revealed');
    expect(await block.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
  });

  test('content shows when the reveal script fails', async ({ page }) => {
    await page.addInitScript(() => {
      // Present (so the head script turns the reveal on) but broken (so reveal.ts throws).
      (window as unknown as { IntersectionObserver: unknown }).IntersectionObserver = class {
        constructor() {
          throw new Error('broken observer');
        }
      };
    });
    await page.goto('/');
    await expect(page.locator('html')).not.toHaveClass(/reveal/, { timeout: 5000 });
    expect(await page.locator('#contact > *').first().evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
  });
});

test('pale brand logos switch to the heading colour in light mode', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('theme', 'light'));
  await page.goto('/');
  const pale = page.locator('svg[data-brand-light]');
  expect(await pale.count()).toBeGreaterThan(0);
  const heading = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--color-heading').trim());
  expect(heading).toBe('#111318');
  expect(await pale.first().evaluate((el) => getComputedStyle(el).fill)).toBe('rgb(17, 19, 24)');
});

test('page title and social site name carry the full name', async ({ page }) => {
  for (const path of ['/', '/sk/']) {
    await page.goto(path);
    await expect(page).toHaveTitle(/^Michal Snopko — /);
    await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', 'Michal Snopko');
  }
});

test('browser toolbar colour follows the theme', async ({ page, isMobile }) => {
  test.skip(isMobile, 'toggle sits in the desktop top bar');
  await page.goto('/');
  const meta = page.locator('meta[name="theme-color"]');
  await expect(meta).toHaveAttribute('content', '#0f1115');
  await page.locator('[data-theme-toggle]:visible').first().click();
  await expect(meta).toHaveAttribute('content', '#f6f7f9');
  await page.reload();
  await expect(meta).toHaveAttribute('content', '#f6f7f9');
  await page.locator('[data-theme-toggle]:visible').first().click();
  await expect(meta).toHaveAttribute('content', '#0f1115');
});
