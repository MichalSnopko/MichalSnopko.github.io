import { test, expect, type Locator } from '@playwright/test';

const centreX = async (l: Locator) => {
  const b = (await l.boundingBox())!;
  return b.x + b.width / 2;
};

test('education is a timeline with degree badge', async ({ page }) => {
  await page.goto('/');
  const items = page.locator('#education [data-edu]');
  await expect(items).toHaveCount(2);
  await expect(items.first().locator('[data-degree-badge]')).toHaveText('Mgr.');
  await expect(items.first()).toContainText('Applied Informatics');
  await expect(items.first()).toContainText(/5 years/);
});

test('education badges are centred on the line', async ({ page }) => {
  await page.goto('/');
  const line = await centreX(page.locator('#education [data-axis-line]'));
  const badges = page.locator('#education [data-axis-badge]');
  await expect(badges).toHaveCount(2);
  for (let i = 0; i < 2; i++) expect(Math.abs((await centreX(badges.nth(i))) - line)).toBeLessThanOrEqual(1);
});

test('languages are cards with a code', async ({ page }) => {
  await page.goto('/sk/');
  const cards = page.locator('#education [data-lang-card]');
  await expect(cards).toHaveCount(2);
  await expect(cards.first()).toContainText('SK');
  await expect(cards.first()).toContainText('Slovenčina');
  await expect(cards.nth(1)).toContainText('B2');
});

test('education comes right after experience, before projects (page and nav)', async ({ page }) => {
  await page.goto('/');
  const ids = await page.locator('main > section[id]').evaluateAll((els) => els.map((e) => e.id));
  expect(ids.indexOf('education')).toBe(ids.indexOf('experience') + 1);
  expect(ids.indexOf('education')).toBeLessThan(ids.indexOf('projects'));
  const nav = await page.locator('#mobile-nav a').evaluateAll((els) => els.map((e) => (e as HTMLAnchorElement).hash));
  expect(nav.indexOf('#education')).toBe(nav.indexOf('#experience') + 1);
});
