import { expect, test } from '@playwright/test';

const size = (page: import('@playwright/test').Page, id: string) =>
  page.locator(`#${id}-title`).evaluate((el) => {
    const r = el.getBoundingClientRect();
    return { w: r.width, h: r.height, text: el.textContent?.trim() };
  });

test('About, AI and Contact headings are visually hidden but still label their sections', async ({ page }) => {
  await page.goto('/');
  for (const id of ['about', 'ai', 'contact']) {
    const s = await size(page, id);
    expect(s.w * s.h, id).toBeLessThanOrEqual(1);
    expect(s.text, id).not.toBe('');
    await expect(page.locator(`section#${id}`)).toHaveAttribute('aria-labelledby', `${id}-title`);
  }
});

test('other section headings stay visible', async ({ page }) => {
  await page.goto('/');
  for (const id of ['stack', 'experience', 'projects', 'conferences', 'beyond']) {
    expect((await size(page, id)).h, id).toBeGreaterThan(10);
  }
});
