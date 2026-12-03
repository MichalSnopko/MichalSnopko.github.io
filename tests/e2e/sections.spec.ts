import { test, expect } from '@playwright/test';

test('about mentions team lead experience', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#about')).toContainText('Team lead');
});

test('tech stack: four core tiles with years', async ({ page }) => {
  await page.goto('/');
  const tiles = page.locator('#stack [data-core-tile]');
  await expect(tiles).toHaveCount(4);
  await expect(tiles.filter({ hasText: 'Java' }).first()).toContainText(/\d+ years/);
  await expect(page.locator('#stack [data-variant="learning"]').first()).toBeVisible();
  await expect(page.locator('#stack')).toContainText('RxJS');
});

test('tech stack has no progress bars', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#stack [role="progressbar"], #stack progress')).toHaveCount(0);
});

test('AI section lists tools and experiments', async ({ page }) => {
  await page.goto('/');
  const ai = page.locator('#ai');
  for (const s of ['Claude Code', 'Codex', 'Cursor', 'Ollama', 'Spring AI', 'Specification-Driven']) {
    await expect(ai).toContainText(s);
  }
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

test('Angular ecosystem is a separate group; tile has no extra tags', async ({ page }) => {
  await page.goto('/');
  const angular = page.locator('#stack [data-core-tile]').filter({ hasText: 'Angular' }).first();
  await expect(angular).not.toContainText('RxJS');
  const groups = page.locator('#stack [data-skill-group]');
  await expect(groups).toHaveCount(7);
  await expect(page.locator('#stack [data-skill-group="angular"]')).toContainText('NgRx');
  await expect(page.locator('#stack [data-skill-group="other"]')).toContainText('Astro');
});

test('SK skill group titles are Slovak', async ({ page }) => {
  await page.goto('/sk/');
  await expect(page.locator('#stack [data-skill-group="data"] h4')).toHaveText('Dáta a messaging');
});
