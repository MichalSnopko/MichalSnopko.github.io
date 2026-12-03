import { test, expect, type Locator } from '@playwright/test';

const centreX = async (l: Locator) => {
  const b = await l.boundingBox();
  if (!b) throw new Error('not visible');
  return b.x + b.width / 2;
};

test('two company groups, CoreTEQ with three roles', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#experience [data-company]')).toHaveCount(2);
  await expect(page.locator('#experience [data-company="coreteq"] [data-job]')).toHaveCount(3);
});

test('logos go through the image pipeline with alt text', async ({ page }) => {
  await page.goto('/');
  const img = page.locator('#experience [data-company="pss"] [data-axis-badge] img');
  await expect(img).toHaveAttribute('alt', 'Prvá stavebná sporiteľňa');
  await expect(img).toHaveAttribute('src', /\/_astro\//);
});

test('exactly one current role, at PSS', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#experience [data-job][data-current]')).toHaveCount(1);
  await expect(page.locator('#experience [data-company="pss"] [data-job][data-current]')).toHaveCount(1);
});

test('CoreTEQ shows the summed period', async ({ page }) => {
  await page.goto('/');
  const g = page.locator('#experience [data-company="coreteq"] [data-company-period]');
  await expect(g).toContainText('2017');
  await expect(g).toContainText('2026');
  await expect(g).toContainText('9 years');
});

test('Slovak years and present', async ({ page }) => {
  await page.goto('/sk/');
  await expect(page.locator('#experience [data-company="coreteq"] [data-company-period]')).toContainText('9 rokov');
  await expect(page.locator('#experience [data-company="pss"] [data-company-period]')).toContainText('súčasnosť');
});

test('dots and logo badges are centred on the line', async ({ page }) => {
  await page.goto('/');
  await page.locator('#experience').scrollIntoViewIfNeeded();
  const line = await centreX(page.locator('#experience [data-axis-line]'));
  const marks = page.locator('#experience [data-axis-dot], #experience [data-axis-badge]');
  const n = await marks.count();
  expect(n).toBe(9); // 2 company + 2 school badges + 4 role dots + education divider dot
  for (let i = 0; i < n; i++) expect(Math.abs((await centreX(marks.nth(i))) - line)).toBeLessThanOrEqual(1);
});
