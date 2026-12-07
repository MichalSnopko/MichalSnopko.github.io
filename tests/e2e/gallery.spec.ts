import { expect, test } from '@playwright/test';

const card = (page: import('@playwright/test').Page) => page.locator('#projects [data-project="ms-uikit"]');

test('ms-uikit card shows three screenshot thumbnails', async ({ page }) => {
  await page.goto('/');
  const items = card(page).locator('[data-gallery] a[data-gallery-item]');
  await expect(items).toHaveCount(3);
  for (let i = 0; i < 3; i++) {
    await expect(items.nth(i).locator('img')).toBeVisible();
    await expect(items.nth(i).locator('img')).toHaveAttribute('alt', /.+/);
  }
});

test('a thumbnail opens the screenshot in a large view; Escape closes it', async ({ page }) => {
  await page.goto('/');
  const first = card(page).locator('[data-gallery-item]').first();
  await first.click();
  const dialog = card(page).locator('dialog[data-lightbox]');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('[data-lightbox-img]')).toHaveAttribute('src', (await first.getAttribute('href'))!);
  await expect(dialog.locator('[data-lightbox-caption]')).toHaveText(/calendar/i);
  expect(page.url()).not.toContain('.png');
  await page.keyboard.press('ArrowRight');
  await expect(dialog.locator('[data-lightbox-caption]')).toHaveText(/AI/);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  // Focus returns to the thumbnail of the shot shown last.
  await expect(card(page).locator('[data-gallery-item]').nth(1)).toBeFocused();
});

test('the close button and a click on the backdrop close the large view', async ({ page }) => {
  await page.goto('/');
  const dialog = card(page).locator('dialog[data-lightbox]');
  await card(page).locator('[data-gallery-item]').nth(1).click();
  await dialog.locator('[data-lightbox-close]').click();
  await expect(dialog).toBeHidden();
  await card(page).locator('[data-gallery-item]').nth(2).click();
  await expect(dialog).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(dialog).toBeHidden();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('thumbnails link to the full-size image', async ({ page }) => {
    await page.goto('/');
    const href = await card(page).locator('[data-gallery-item]').first().getAttribute('href');
    expect(href).toMatch(/\.(webp|png)$/);
    expect((await page.request.get(href!)).status()).toBe(200);
  });
});

test('HomeTogether card has its own gallery', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#projects [data-project="hometogether"] [data-gallery-item]')).toHaveCount(3);
});
