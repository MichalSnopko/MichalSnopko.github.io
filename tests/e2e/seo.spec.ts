import { test, expect } from '@playwright/test';
import { SITE } from '../../src/config';

test.skip(({ isMobile }) => isMobile, 'head checks are viewport-independent');

test('EN hreflang alternates and canonical', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('link[rel="alternate"][hreflang="sk"]')).toHaveAttribute('href', `${SITE.url}/sk/`);
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', `${SITE.url}/`);
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', `${SITE.url}/`);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE.url}/`);
});

test('SK canonical and og:locale', async ({ page }) => {
  await page.goto('/sk/');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE.url}/sk/`);
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'sk_SK');
});

test('Open Graph and Twitter tags', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /^https?:\/\/.+\/og\.png$/);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /Michal/);
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
});

test('JSON-LD Person', async ({ page }) => {
  await page.goto('/');
  const raw = await page.locator('script[type="application/ld+json"]').textContent();
  const data = JSON.parse(raw ?? '{}');
  expect(data['@type']).toBe('Person');
  expect(data.jobTitle).toBeTruthy();
  expect(data.sameAs.length).toBeGreaterThan(0);
  for (const s of data.sameAs) expect(s).not.toBe('');
  expect(data.knowsAbout).toContain('Angular');
});

test('sitemap, robots and OG image are served', async ({ request }) => {
  expect((await request.get('/sitemap-index.xml')).status()).toBe(200);
  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain(`Sitemap: ${SITE.url}/sitemap-index.xml`);
  const og = await request.get('/og.png');
  expect(og.status()).toBe(200);
  expect(og.headers()['content-type']).toContain('image/png');
});
