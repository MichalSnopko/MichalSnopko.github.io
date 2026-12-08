import { test, expect } from '@playwright/test';

test('about mentions team lead experience', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#about')).toContainText(/team lead/i);
});

test('tech stack: four core tiles with years', async ({ page }) => {
  await page.goto('/');
  const tiles = page.locator('#stack [data-core-tile]');
  await expect(tiles).toHaveCount(4);
  await expect(tiles.filter({ hasText: 'Java' }).first()).toContainText(/\d+ years/);
  await expect(page.locator('#stack [data-variant="learning"]').first()).toBeVisible();
  await expect(page.locator('#stack')).toContainText('Spring Security');
});

test('tech stack has no progress bars', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#stack [role="progressbar"], #stack progress')).toHaveCount(0);
});

test('AI section lists tools and the Prague workshop, without experiments', async ({ page }) => {
  await page.goto('/');
  const ai = page.locator('#ai');
  for (const s of ['Claude Code', 'Junie', 'Codex', 'Cursor', 'Specification-Driven']) {
    await expect(ai).toContainText(s);
  }
  await expect(ai.locator('[data-ai-workshop]')).toContainText('Prague');
  await expect(ai).not.toContainText(/Ollama|Spring AI|Experimenting/);
});

test('AI tools sit in one row on desktop and stack on phones', async ({ page }, info) => {
  await page.goto('/');
  const boxes = [];
  for (const t of await page.locator('#ai [data-ai-tool]').all()) boxes.push((await t.boundingBox())!);
  expect(boxes).toHaveLength(4);
  if (info.project.name === 'mobile') {
    for (let i = 1; i < boxes.length; i++) expect(boxes[i].y).toBeGreaterThanOrEqual(boxes[i - 1].y + boxes[i - 1].height);
  } else {
    for (const b of boxes) expect(Math.abs(b.y - boxes[0].y)).toBeLessThanOrEqual(1);
  }
  const workshop = (await page.locator('#ai [data-ai-workshop]').boundingBox())!;
  expect(workshop.y).toBeGreaterThan(boxes.at(-1)!.y);
});

test('experience: four entries, newest first', async ({ page }) => {
  await page.goto('/');
  const jobs = page.locator('#experience [data-job]');
  await expect(jobs).toHaveCount(4);
  const first = page.locator('#experience [data-company]').first();
  await expect(first).toContainText('Prvá stavebná sporiteľňa');
  await expect(first).toContainText(/present/i);
});

test('SK: core tile uses Slovak years', async ({ page }) => {
  await page.goto('/sk/');
  await expect(page.locator('#stack [data-core-tile]').first()).toContainText(/rok|roky|rokov/);
  await expect(page.locator('#experience [data-company]').first()).toContainText(/súčasnosť/);
});

test('SK page never prints undefined', async ({ page }) => {
  await page.goto('/sk/');
  await expect(page.locator('body')).not.toContainText('undefined');
});

test('AI tools include Junie with its logo', async ({ page }) => {
  await page.goto('/');
  const junie = page.locator('#ai [data-ai-tool="Junie"]');
  await expect(junie).toBeVisible();
  await expect(junie.locator('img')).toHaveAttribute('src', /\/_astro\//);
});

test('SK project periods are localized', async ({ page }) => {
  await page.goto('/sk/');
  await expect(page.locator('[data-project="banking-platform"]')).toContainText('súčasnosť');
  await expect(page.locator('#projects')).not.toContainText('present');
  await expect(page.locator('[data-project="eduq"]')).toContainText('2021 – 2026');
});

test('skill groups: three long ones in a row, two short ones below at half width each', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop grid');
  await page.goto('/');
  await expect(page.locator('#stack [data-skill-group]')).toHaveCount(5);
  const box = async (id: string) => (await page.locator(`#stack [data-skill-group="${id}"]`).boundingBox())!;
  const [fe, be, tools, data, testing] = await Promise.all(['frontend', 'backend', 'tools', 'data', 'testing'].map(box));
  for (const b of [be, tools]) expect(Math.abs(b.y - fe.y)).toBeLessThanOrEqual(1);
  expect(Math.abs(data.y - testing.y)).toBeLessThanOrEqual(1);
  expect(data.y).toBeGreaterThan(fe.y + fe.height);
  // the second row is fully used: two halves spanning the same width as the first row
  expect(Math.abs(data.x - fe.x)).toBeLessThanOrEqual(1);
  expect(Math.abs(testing.x + testing.width - (tools.x + tools.width))).toBeLessThanOrEqual(1);
});

test('SK skill group titles are Slovak', async ({ page }) => {
  await page.goto('/sk/');
  await expect(page.locator('#stack [data-skill-group="data"] h4')).toHaveText('Dáta a messaging');
});

test('Codex logo follows the text colour in dark and light mode', async ({ page }) => {
  await page.goto('/');
  const logo = page.locator('#ai [data-ai-tool="Codex"] [data-mask-logo]');
  await expect(logo).toHaveAttribute('aria-hidden', 'true');
  const color = () => logo.evaluate((e) => getComputedStyle(e).backgroundColor);
  expect(await color()).toBe('rgb(244, 244, 245)');
  await page.evaluate(() => (document.documentElement.dataset.theme = 'light'));
  expect(await color()).toBe('rgb(17, 19, 24)');
});
