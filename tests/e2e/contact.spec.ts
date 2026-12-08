import { expect, test } from '@playwright/test';

test('contact shows one card per channel with its address', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('#contact [data-contact-card]');
  await expect(cards).toHaveCount(2);
  await expect(page.locator('#contact [data-contact-card="E-mail"]')).toHaveCount(0);
  const gh = page.locator('#contact [data-contact-card="GitHub"]');
  await expect(gh).toContainText('github.com/MichalSnopko');
  const li = page.locator('#contact [data-contact-card="LinkedIn"]');
  await expect(li).toContainText('linkedin.com/in/');
  await expect(li).toHaveAttribute('target', '_blank');
  await expect(li).toHaveAttribute('rel', /noopener/);
});

test('contact headline and footer', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-contact-headline]')).toContainText('that lasts');
  const footer = page.locator('[data-site-footer]');
  await expect(footer).toContainText(`© ${new Date().getFullYear()}`);
  await expect(footer).toContainText('Astro');
  await page.goto('/sk/');
  await expect(page.locator('[data-contact-headline]')).not.toContainText('that lasts');
});

test('cards sit beside the text on desktop and below it on phones', async ({ page }, info) => {
  await page.goto('/');
  const head = (await page.locator('[data-contact-headline]').boundingBox())!;
  const card = (await page.locator('#contact [data-contact-card]').first().boundingBox())!;
  if (info.project.name === 'mobile') {
    expect(card.y).toBeGreaterThan(head.y + head.height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  } else {
    expect(card.x).toBeGreaterThan(head.x + 200);
  }
});

test('contact is a full-width band with its own background, down to the page end', async ({ page }) => {
  await page.goto('/');
  const band = await page.locator('#contact').evaluate((el) => {
    const before = getComputedStyle(el, '::before');
    const r = el.getBoundingClientRect();
    return {
      bandBg: before.backgroundColor,
      bodyBg: getComputedStyle(document.body).backgroundColor,
      bandWidth: parseFloat(before.width),
      viewport: document.documentElement.clientWidth,
      gapBelow: document.documentElement.scrollHeight - (r.bottom + scrollY),
    };
  });
  expect(band.bandBg).not.toBe(band.bodyBg);
  expect(band.bandWidth).toBeGreaterThanOrEqual(band.viewport - 1);
  expect(Math.abs(band.gapBelow)).toBeLessThanOrEqual(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('no CV download anywhere; contact goes through GitHub and LinkedIn', async ({ page }) => {
  for (const path of ['/', '/sk/']) {
    await page.goto(path);
    await expect(page.locator('a[href$=".pdf"]')).toHaveCount(0);
    await expect(page.getByText(/Download CV|Stiahnuť CV/)).toHaveCount(0);
    await expect(page.locator('[data-contact-card]')).toHaveCount(2);
  }
});
