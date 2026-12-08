import { profile } from '../../src/data/profile';
import { test, expect } from '@playwright/test';

test.describe('desktop', () => {
  test.skip(({ isMobile }) => isMobile, 'desktop only');

  test('no sidebar; top bar has section links and language switch', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('aside[data-sidebar]')).toHaveCount(0);
    const bar = page.locator('header[data-top-bar]');
    await expect(bar.locator('#top-nav a[href="#projects"]')).toBeVisible();
    await expect(bar.locator('[data-lang-switch]:visible')).toHaveCount(1);
    await expect(bar.locator('[data-menu-toggle]')).toBeHidden();
  });

  test('active section highlighted on scroll', async ({ page }) => {
    await page.goto('/');
    await page.locator('#projects h2').evaluate((el) => el.scrollIntoView({ block: 'start' }));
    await expect(page.locator('#top-nav a[href="#projects"]')).toHaveAttribute('aria-current', 'true');
  });

  test('top bar stays visible after scrolling', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.scrollTo(0, 3000));
    const box = await page.locator('header[data-top-bar]').boundingBox();
    expect(box!.y).toBe(0);
  });
});

test.describe('hero', () => {
  test('shows degree, full name, core stack and icon links, no AI badge', async ({ page }) => {
    await page.goto('/');
    const hero = page.locator('[data-hero]');
    await expect(hero.locator('[data-degree]')).toHaveText('Mgr.');
    await expect(hero.locator('h1')).toHaveText('Michal Snopko');
    for (const name of ['Angular', 'TypeScript', 'Java']) {
      await expect(hero.getByRole('img', { name, exact: true })).toBeVisible();
    }
    await expect(hero.getByText('AI-assisted development')).toHaveCount(0);
    const row = hero.locator('[data-social-row]');
    for (const name of ['GitHub', 'LinkedIn']) {
      const link = row.getByRole('link', { name, exact: true });
      await expect(link).toBeVisible();
      await expect(link).not.toContainText(name);
    }
    await expect(row.getByRole('link', { name: 'E-mail', exact: true })).toHaveCount(0);
  });

  test('photo is right of the text on desktop, above it on mobile', async ({ page, isMobile }) => {
    await page.goto('/');
    const photo = (await page.locator('[data-hero-photo]').boundingBox())!;
    const text = (await page.locator('[data-hero-text]').boundingBox())!;
    if (isMobile) expect(photo.y + photo.height).toBeLessThanOrEqual(text.y + 1);
    else expect(photo.x).toBeGreaterThan(text.x + text.width - 1);
    expect(photo.width).toBeGreaterThanOrEqual(isMobile ? 140 : 200);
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
  test('section links still work', async ({ page, isMobile }) => {
    await page.goto('/');
    const nav = isMobile ? '#mobile-nav' : '#top-nav';
    await page.locator(`${nav} a[href="#experience"]`).click();
    await expect(page).toHaveURL(/#experience$/);
  });
});

test.describe('mobile menu', () => {
  test.skip(({ isMobile }) => !isMobile, 'mobile only');
  test('toggles and closes on link click', async ({ page }) => {
    await page.goto('/');
    const btn = page.locator('[data-menu-toggle]');
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
    await page.locator('#mobile-nav a[href="#about"]').click();
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
  });
  test('desktop section links are hidden on mobile', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#top-nav')).toBeHidden();
  });
});

test('skip link is the first focusable element', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveAttribute('href', '#main');
});

test('core-tech icons sit on the avatar ring, shrinking and fading Angular → Java', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const av = (await page.locator('[data-hero-photo]').boundingBox())!;
  const cx = av.x + av.width / 2, cy = av.y + av.height / 2, r = av.width / 2;
  const items = page.locator('[data-hero] [data-orbit] li');
  await expect(items).toHaveCount(3);
  const names = await items.evaluateAll((els) => els.map((e) => e.querySelector('[role="img"], img')?.getAttribute('aria-label') ?? e.querySelector('img')?.getAttribute('alt')));
  expect(names).toEqual(['Angular', 'TypeScript', 'Java']);
  let prevW = Infinity, prevOp = 2, prevAngle = -Infinity;
  for (let i = 0; i < 3; i++) {
    const b = (await items.nth(i).boundingBox())!;
    const x = b.x + b.width / 2, y = b.y + b.height / 2;
    const d = Math.hypot(x - cx, y - cy);
    expect(Math.abs(d - r) / r, `item ${i} on ring`).toBeLessThan(0.12);
    expect(b.width, `item ${i} smaller`).toBeLessThan(prevW);
    const op = Number(await items.nth(i).evaluate((e) => getComputedStyle(e).opacity));
    expect(op, `item ${i} fades`).toBeLessThan(prevOp);
    expect(op).toBeGreaterThanOrEqual(0.69);
    const angle = Math.atan2(-(y - cy), x - cx); // counter-clockwise from +x, screen y flipped
    expect(angle, `item ${i} goes up the right side`).toBeGreaterThan(prevAngle);
    prevW = b.width; prevOp = op; prevAngle = angle;
  }
  // first icon starts slightly right of the bottom centre
  const first = (await items.first().boundingBox())!;
  expect(first.x + first.width / 2).toBeGreaterThan(cx);
  // no frames around the logos
  expect(await items.first().evaluate((e) => getComputedStyle(e).borderTopWidth)).toBe('0px');
});

test('the avatar shows the profile photo, or the initials MS without one', async ({ page }) => {
  await page.goto('/');
  if (profile.photo) {
    const img = page.locator('[data-hero-photo] img').first();
    await expect(img).toHaveAttribute('alt', /Michal Snopko/);
    expect(await img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
  } else {
    await expect(page.locator('[data-hero-photo] [data-initials]')).toHaveText('MS');
  }
});
