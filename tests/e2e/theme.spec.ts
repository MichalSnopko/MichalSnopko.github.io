import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const bg = (page: Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
const toggle = async (page: Page, isMobile: boolean) => {
  if (isMobile) await page.locator('[data-menu-toggle]').click();
  await page.locator('[data-theme-toggle]:visible').click();
};

test('dark is the default, even when the OS prefers light', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.locator('html')).not.toHaveAttribute('data-theme', 'light');
  expect(await bg(page)).toBe('rgb(15, 17, 21)');
});

test('switching to light changes colours and is remembered', async ({ page, isMobile }) => {
  await page.goto('/');
  await toggle(page, isMobile);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  expect(await bg(page)).toBe('rgb(246, 247, 249)');
  await expect(page.locator('[data-theme-toggle]').first()).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.goto('/sk/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('switching back to dark', async ({ page, isMobile }) => {
  await page.goto('/');
  await toggle(page, isMobile);
  if (isMobile) await page.locator('[data-menu-toggle]').click(); // close
  await toggle(page, isMobile);
  await expect(page.locator('html')).not.toHaveAttribute('data-theme', 'light');
  expect(await bg(page)).toBe('rgb(15, 17, 21)');
});

for (const path of ['/', '/sk/']) {
  test(`no serious axe violations in light mode on ${path}`, async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('theme', 'light'));
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`)).toEqual([]);
  });
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('toggle is hidden and the site stays dark', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-theme-toggle]:visible')).toHaveCount(0);
    expect(await bg(page)).toBe('rgb(15, 17, 21)');
  });
});
