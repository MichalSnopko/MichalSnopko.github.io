import { expect, test } from '@playwright/test';

test.use({ contextOptions: { reducedMotion: 'no-preference' } });

const opacity = (page: import('@playwright/test').Page, sel: string) =>
  page.locator(sel).first().evaluate((el) => Number(getComputedStyle(el).opacity));

test('content below the fold starts hidden and appears when scrolled into view', async ({ page }) => {
  await page.goto('/');
  const card = '#contact [data-contact-card]';
  expect(await opacity(page, card)).toBe(0);
  await page.locator(card).first().scrollIntoViewIfNeeded();
  await expect.poll(() => opacity(page, card), { timeout: 3000 }).toBe(1);
});

test('cards in one row appear one after another (staggered)', async ({ page }, info) => {
  test.skip(info.project.name === 'mobile', 'cards are stacked on phones, so they enter one by one anyway');
  await page.goto('/');
  await page.locator('#about [data-pillar]').first().scrollIntoViewIfNeeded();
  await expect.poll(() => opacity(page, '#about [data-pillar]:last-child'), { timeout: 3000 }).toBe(1);
  const delays = await page.locator('#about [data-pillar]').evaluateAll((els) => els.map((e) => Number((e as HTMLElement).dataset.revealDelay)));
  expect(delays).toEqual([...delays].sort((a, b) => a - b));
  expect(delays.at(-1)!).toBeGreaterThan(delays[0]);
});

test('hero is visible immediately', async ({ page }) => {
  await page.goto('/');
  expect(await opacity(page, 'h1')).toBe(1);
  expect(await opacity(page, '[data-hero-photo]')).toBe(1);
});

test('deep link to a section shows its content', async ({ page }) => {
  await page.goto('/#projects');
  await expect.poll(() => opacity(page, '#projects [data-project]'), { timeout: 3000 }).toBe(1);
});

test('reduced motion shows everything at once, without the reveal class', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.classList.contains('reveal'))).toBe(false);
  expect(await opacity(page, '#contact [data-contact-card]')).toBe(1);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('everything is visible', async ({ page }) => {
    await page.goto('/');
    expect(await opacity(page, '#contact [data-contact-card]')).toBe(1);
    expect(await opacity(page, '#about [data-pillar]')).toBe(1);
  });
});
