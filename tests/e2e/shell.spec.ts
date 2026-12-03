import { test, expect } from '@playwright/test';

test.describe('desktop shell', () => {
  test.skip(({ isMobile }) => isMobile, 'desktop only');

  test('sidebar shows core stack icons and AI badge', async ({ page }) => {
    await page.goto('/');
    const aside = page.locator('aside[data-sidebar]');
    for (const name of ['Angular', 'TypeScript', 'Java', 'Spring Boot']) {
      await expect(aside.getByRole('img', { name, exact: true })).toBeVisible();
    }
    await expect(aside.getByText('AI-assisted development')).toBeVisible();
  });

  test('active section highlighted on scroll', async ({ page }) => {
    await page.goto('/');
    await page.locator('#projects').scrollIntoViewIfNeeded();
    await page.locator('#projects h2').evaluate((el) => el.scrollIntoView({ block: 'start' }));
    await expect(page.locator('aside[data-sidebar] nav a[href="#projects"]')).toHaveAttribute('aria-current', 'true');
  });
});

test('CV button hidden when no CV configured', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: /download cv/i })).toHaveCount(0);
});

test('Medium link hidden when empty', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Medium' })).toHaveCount(0);
});

test('GitHub and LinkedIn links present', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) await page.locator('[data-menu-toggle]').click();
  await expect(page.getByRole('link', { name: 'GitHub' }).first()).toHaveAttribute('href', /github\.com/);
  await expect(page.getByRole('link', { name: 'LinkedIn' }).first()).toHaveAttribute('href', /linkedin\.com/);
});

test('language switch EN → SK keeps hash', async ({ page, isMobile }) => {
  await page.goto('/#projects');
  if (isMobile) await page.locator('[data-menu-toggle]').click();
  await page.locator('[data-lang-switch]:visible').first().click();
  await expect(page).toHaveURL(/\/sk\/#projects$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'sk');
});

test('language switch SK → EN', async ({ page, isMobile }) => {
  await page.goto('/sk/');
  if (isMobile) await page.locator('[data-menu-toggle]').click();
  await page.locator('[data-lang-switch]:visible').first().click();
  await expect(page).toHaveURL(/localhost:4321\/(#.*)?$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('nav anchors still work', async ({ page, isMobile }) => {
    test.skip(isMobile, 'mobile nav needs the menu button');
    await page.goto('/');
    await page.locator('aside[data-sidebar] nav a[href="#experience"]').click();
    await expect(page).toHaveURL(/#experience$/);
  });
});

test.describe('mobile header', () => {
  test.skip(({ isMobile }) => !isMobile, 'mobile only');
  test('menu toggles', async ({ page }) => {
    await page.goto('/');
    const btn = page.locator('[data-menu-toggle]');
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#mobile-nav a[href="#about"]')).toBeVisible();
    await page.locator('#mobile-nav a[href="#about"]').click();
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
  });
  test('sidebar is hidden on mobile', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('aside[data-sidebar]')).toBeHidden();
  });
});

test('skip link is the first focusable element', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveAttribute('href', '#main');
});
