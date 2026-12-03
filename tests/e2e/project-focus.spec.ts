import { expect, test } from '@playwright/test';

const visible = (page: import('@playwright/test').Page) => page.locator('#projects [data-project]:visible');

test('every project shows its focus badge', async ({ page }) => {
  await page.goto('/');
  const all = page.locator('#projects [data-project]');
  const n = await all.count();
  expect(n).toBe(16);
  await expect(page.locator('#projects [data-project] [data-focus-badge]')).toHaveCount(n);
});

test('Frontend switch shows only frontend projects and updates the URL', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-focus-filter="frontend"]').click();
  await expect(page).toHaveURL(/[?&]focus=frontend/);
  await expect(visible(page)).toHaveCount(8);
  for (const el of await visible(page).all()) await expect(el).toHaveAttribute('data-focus', 'frontend');
  await expect(page.locator('[data-focus-filter="frontend"]')).toHaveAttribute('aria-pressed', 'true');
});

test('focus and tech combine; empty result shows the message', async ({ page }) => {
  await page.goto('/?focus=frontend&tech=kafka#projects');
  await expect(visible(page)).toHaveCount(0);
  await expect(page.locator('#projects [data-empty]')).toBeVisible();
  await expect(page.locator('[data-focus-filter="frontend"]')).toHaveAttribute('aria-pressed', 'true');
});

test('the two All controls are independent', async ({ page }) => {
  await page.goto('/?focus=fullstack&tech=java#projects');
  await page.locator('[data-focus-filter="all"]').click();
  await expect(page).toHaveURL(/tech=java/);
  await expect(page).not.toHaveURL(/focus=/);
  await page.goto('/?focus=fullstack&tech=java#projects');
  await page.locator('[data-filter-all]').click();
  await expect(page).toHaveURL(/focus=fullstack/);
  await expect(page).not.toHaveURL(/tech=/);
  await expect(visible(page)).toHaveCount(7);
});

test('garbage focus shows everything with All pressed', async ({ page }) => {
  await page.goto('/?focus=xyz#projects');
  await expect(visible(page)).toHaveCount(16);
  await expect(page.locator('[data-focus-filter="all"]')).toHaveAttribute('aria-pressed', 'true');
});

test('Slovak labels and no horizontal scroll', async ({ page }) => {
  await page.goto('/sk/');
  await expect(page.locator('[data-focus-filter="frontend"]')).toHaveText('Frontend');
  await expect(page.locator('[data-focus-filter="all"]')).toHaveText('Všetky');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

// axe reports text on gradients as "incomplete", so contrast is measured here directly.
const contrastHelpers = () => {
  const rgb = (s: string) => [...s.matchAll(/rgba?\(([^)]+)\)/g)].map((m) => m[1].split(',').slice(0, 3).map((x) => Number(x) / 255));
  const lum = (c: number[]) => {
    const [r, g, b] = c.map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  return { rgb, lum };
};

for (const theme of ['dark', 'light'] as const) {
  test(`pressed focus button text meets AA on its gradient (${theme})`, async ({ page }) => {
    if (theme === 'light') await page.addInitScript(() => localStorage.setItem('theme', 'light'));
    await page.goto('/?focus=fullstack#projects');
    const btn = page.locator('[data-focus-filter="fullstack"]');
    await expect(btn).toHaveAttribute('aria-pressed', 'true');
    const ratios = await btn.evaluate((el, src) => {
      const { rgb, lum } = new Function(`return (${src})()`)();
      const cs = getComputedStyle(el);
      const fg = lum(rgb(cs.color)[0]);
      const stops = rgb(cs.backgroundImage);
      return stops.map((s: number[]) => {
        const [a, b] = [fg, lum(s)].sort((x, y) => y - x);
        return (a + 0.05) / (b + 0.05);
      });
    }, contrastHelpers.toString());
    expect(ratios.length).toBeGreaterThanOrEqual(2);
    for (const r of ratios) expect(r).toBeGreaterThanOrEqual(4.5);
  });
}

test('Fullstack badge has a gradient border', async ({ page }) => {
  await page.goto('/');
  const bg = await page.locator('[data-focus-badge="fullstack"]').first().evaluate((el) => getComputedStyle(el).backgroundImage);
  expect(bg).toMatch(/linear-gradient/);
});
