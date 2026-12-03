import { expect, test } from '@playwright/test';

test('headline shows computed years and lists fintech last', async ({ page }) => {
  await page.goto('/');
  const h = page.locator('[data-about-headline]');
  await expect(h).toHaveText(/\d+ years across e-government, education and lately fintech/);
  await expect(h).not.toHaveText(/\{years\}/);
  await expect(h.locator('[data-highlight]')).toHaveText('large systems that stay maintainable');
  await expect(h).toHaveText(/who builds large systems that stay maintainable — \d+ years/);
});

test('Slovak headline uses Slovak plural years', async ({ page }) => {
  await page.goto('/sk/');
  const h = page.locator('[data-about-headline]');
  await expect(h).toHaveText(/stavia veľké systémy, ktoré sa dajú dlhodobo udržiavať — \d+ rokov/);
  await expect(h).not.toHaveText(/\{years\}/);
});

test('four pillars, language chips, no Spring AI mention', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#about [data-pillar]')).toHaveCount(4);
  await expect(page.locator('#about [data-pillar="ai"]')).toContainText('AI as a teammate');
  await expect(page.locator('#about')).not.toContainText(/Spring AI|Ollama/);
  await expect(page.locator('#about [data-lang-chip]')).toHaveCount(2);
});

test('pillars are one row on desktop and stacked on phones', async ({ page }, info) => {
  await page.goto('/');
  const boxes = [];
  for (const p of await page.locator('#about [data-pillar]').all()) boxes.push((await p.boundingBox())!);
  if (info.project.name === 'mobile') {
    for (let i = 1; i < boxes.length; i++) expect(boxes[i].y).toBeGreaterThanOrEqual(boxes[i - 1].y + boxes[i - 1].height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  } else {
    for (const b of boxes) expect(Math.abs(b.y - boxes[0].y)).toBeLessThanOrEqual(1);
  }
});
