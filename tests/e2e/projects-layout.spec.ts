import { expect, test } from '@playwright/test';

test('cards without a screenshot have no placeholder cover, just a domain icon', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('#projects article[data-project]');
  const n = await cards.count();
  expect(n).toBe(8);
  for (let i = 0; i < n; i++) {
    await expect(cards.nth(i).locator(':scope > img')).toHaveCount(0);
    await expect(cards.nth(i).locator('[data-domain-icon]')).toHaveCount(1);
  }
});

test('desktop: cards stack in columns without big gaps between them', async ({ page, isMobile }) => {
  test.skip(isMobile, 'two columns on desktop only');
  await page.goto('/');
  for (const tier of ['own', 'selected']) {
    const boxes = await page.locator(`#projects [data-tier="${tier}"] article[data-project]`).evaluateAll((els) =>
      els.map((e) => {
        const r = e.getBoundingClientRect();
        return { x: Math.round(r.x), top: r.top, bottom: r.bottom };
      }),
    );
    const columns = new Map<number, typeof boxes>();
    for (const b of boxes) columns.set(b.x, [...(columns.get(b.x) ?? []), b]);
    expect(columns.size, tier).toBe(2);
    for (const col of columns.values()) {
      col.sort((a, b) => a.top - b.top);
      for (let i = 1; i < col.length; i++) expect(col[i].top - col[i - 1].bottom, tier).toBeLessThanOrEqual(20);
    }
  }
});

for (const url of ['/', '/sk/']) {
  test(`desktop: selected work columns end at about the same height (${url})`, async ({ page, isMobile }) => {
    test.skip(isMobile, 'two columns on desktop only');
    await page.goto(url);
    const boxes = await page.locator('#projects [data-tier="selected"] article[data-project]').evaluateAll((els) =>
      els.map((e) => ({ x: Math.round(e.getBoundingClientRect().x), bottom: e.getBoundingClientRect().bottom })),
    );
    const ends = new Map<number, number>();
    for (const b of boxes) ends.set(b.x, Math.max(ends.get(b.x) ?? 0, b.bottom));
    const [a, b] = [...ends.values()];
    expect(Math.abs(a - b)).toBeLessThanOrEqual(60);
  });
}

test('long tech lists show 8 tags and a "+N" toggle that reveals the rest', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('#projects [data-project="docuart-signer"]');
  const more = card.locator('[data-more-tags] button');
  await expect(more).toHaveText('+10');
  await expect(card.locator('[data-tag]:visible')).toHaveCount(8);
  await expect(more).toHaveAttribute('aria-expanded', 'false');
  await more.click();
  await expect(card.locator('[data-tag]:visible')).toHaveCount(18);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('all tags are visible and there is no "+N" toggle', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('#projects [data-project="docuart-signer"]');
    await expect(card.locator('[data-tag]:visible')).toHaveCount(18);
    await expect(card.locator('[data-more-tags]')).toBeHidden();
  });
});
