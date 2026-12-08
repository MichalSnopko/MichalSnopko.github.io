import { expect, test } from '@playwright/test';
import { projects } from '../../src/data/projects';

test('every tech tag shows an icon next to its full name', async ({ page }) => {
  await page.goto('/');
  for (const section of ['#stack', '#experience', '#projects']) {
    const tags = page.locator(`${section} [data-tag]`);
    const n = await tags.count();
    expect(n, section).toBeGreaterThan(0);
    await expect(page.locator(`${section} [data-tag]:has(svg, img, [data-mask-logo])`)).toHaveCount(n);
  }
  await expect(page.locator('#projects [data-tag="rest-api"]').first()).toContainText('REST API');
  await expect(page.locator('#projects [data-tag="rest-api"] svg').first()).toHaveAttribute('aria-hidden', 'true');
});

test('more projects show a domain icon and icon tags', async ({ page }) => {
  await page.goto('/');
  const items = page.locator('[data-tier="more"] [data-project]');
  const n = await items.count();
  expect(n).toBeGreaterThan(0);
  await expect(page.locator('[data-tier="more"] [data-project]:has([data-domain-icon])')).toHaveCount(n);
  const pdm = projects.find((p) => p.id === 'personal-data-management')!;
  await expect(page.locator('[data-tier="more"] [data-project="personal-data-management"] [data-tag]')).toHaveCount(pdm.tech.length);
});
