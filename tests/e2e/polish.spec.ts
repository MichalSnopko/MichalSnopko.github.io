import { test, expect } from '@playwright/test';

test('Ctrl/Cmd-click on a filter chip does not apply the filter in place', async ({ page, context, isMobile }) => {
  test.skip(isMobile, 'modifier clicks are a desktop interaction');
  await page.goto('/');
  const popup = context.waitForEvent('page');
  await page.locator('[data-filter-bar] [data-tech="kafka"]').click({ modifiers: ['ControlOrMeta'] });
  await popup;
  expect(page.url()).not.toContain('tech=');
  await expect(page.locator('[data-filter-bar] [data-filter-all]')).toHaveAttribute('aria-pressed', 'true');
});

test('Space activates a filter chip', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-filter-bar] [data-tech="kafka"]').focus();
  await page.keyboard.press(' ');
  await expect(page).toHaveURL(/tech=kafka/);
});

test.describe('mobile menu focus', () => {
  test.skip(({ isMobile }) => !isMobile, 'mobile only');
  test('Escape closes the menu and returns focus to the toggle', async ({ page }) => {
    await page.goto('/');
    const btn = page.locator('[data-menu-toggle]');
    await btn.click();
    await page.locator('#mobile-nav a').first().focus();
    await page.keyboard.press('Escape');
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
    await expect(btn).toBeFocused();
  });
  test('tapping outside closes the menu', async ({ page }) => {
    await page.goto('/');
    const btn = page.locator('[data-menu-toggle]');
    await btn.click();
    await page.mouse.click(200, 700);
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
  });
});

test('language switch keeps the section reached by scrolling', async ({ page, isMobile }) => {
  test.skip(isMobile, 'uses the desktop sidebar switch');
  await page.goto('/');
  await page.locator('#experience h2').evaluate((el) => el.scrollIntoView({ block: 'start' }));
  await expect(page.locator('aside[data-sidebar] nav a[href="#experience"]')).toHaveAttribute('aria-current', 'true');
  await page.locator('aside[data-sidebar] [data-lang-switch]').click();
  await expect(page).toHaveURL(/\/sk\/#experience$/);
});

test('hobby photo goes through the Astro image pipeline with dimensions', async ({ page }) => {
  await page.goto('/');
  const img = page.locator('#beyond [data-hobby="running"] img');
  await expect(img).toHaveAttribute('src', /\/_astro\//);
  await expect(img).toHaveAttribute('width', /\d+/);
  await expect(img).toHaveAttribute('height', /\d+/);
});

test('JSON-LD omits the placeholder surname', async ({ page }) => {
  await page.goto('/');
  const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}');
  expect(data.name).toBe('Michal');
});
