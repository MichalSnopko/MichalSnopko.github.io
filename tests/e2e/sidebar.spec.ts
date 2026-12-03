import { test, expect } from '@playwright/test';

test.describe('desktop sidebar', () => {
  test.skip(({ isMobile }) => isMobile, 'desktop sidebar');

  test('shows degree and full name', async ({ page }) => {
    await page.goto('/');
    const aside = page.locator('aside[data-sidebar]');
    await expect(aside.locator('[data-degree]')).toHaveText('Mgr.');
    await expect(aside.locator('h1')).toHaveText('Michal Surname');
  });

  test('social links are icon-only with accessible names, next to the language switch', async ({ page }) => {
    await page.goto('/');
    const row = page.locator('aside[data-sidebar] [data-social-row]');
    for (const name of ['GitHub', 'LinkedIn', 'E-mail']) {
      const link = row.getByRole('link', { name, exact: true });
      await expect(link).toBeVisible();
      await expect(link.locator('svg')).toHaveCount(1);
      await expect(link).not.toContainText(name);
    }
    await expect(row.locator('[data-lang-switch]')).toBeVisible();
  });
});

test('contact section keeps text links', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#contact').getByRole('link', { name: 'GitHub' })).toContainText('GitHub');
});
