import { test, expect, type Page } from '@playwright/test';

const visibleProjects = (page: Page) => page.locator('#projects [data-project]:visible');

test('commercial work comes first: selected, more, then own projects', async ({ page }) => {
  await page.goto('/');
  const order = await page.locator('#projects [data-tier]').evaluateAll((els) => els.map((e) => e.getAttribute('data-tier')));
  expect(order).toEqual(['selected', 'more', 'own']);
});

test('own projects: ms-uikit then HomeTogether', async ({ page }) => {
  await page.goto('/');
  const own = page.locator('[data-tier="own"] [data-project]');
  await expect(own).toHaveCount(2);
  await expect(own.nth(0)).toContainText('ms-uikit');
  await expect(own.nth(1)).toContainText('HomeTogether');
});

test('six selected work projects and no demo links', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-tier="selected"] [data-project]')).toHaveCount(6);
  await expect(page.locator('#projects').getByRole('link', { name: /demo/i })).toHaveCount(0);
});

test('more projects list contains the rest of the CV', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-tier="more"]')).toContainText('Healthcare provider portal');
});

test('filter bar offers only the core techs', async ({ page }) => {
  await page.goto('/');
  const ids = await page.locator('[data-filter-bar] [data-tech]').evaluateAll((els) => els.map((e) => e.getAttribute('data-tech')));
  expect(ids).toEqual(['angular', 'typescript', 'react', 'java', 'spring-boot', 'quarkus']);
});

test('filter by Quarkus shows only Quarkus projects and updates URL', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-filter-bar] [data-tech="quarkus"]').click();
  await expect(page).toHaveURL(/\?tech=quarkus/);
  const n = await visibleProjects(page).count();
  expect(n).toBeGreaterThan(0);
  for (let i = 0; i < n; i++) {
    await expect(visibleProjects(page).nth(i)).toHaveAttribute('data-tech', /(^| )quarkus( |$)/);
  }
  await expect(page.locator('[data-filter-bar] [data-tech="quarkus"]')).toHaveAttribute('aria-pressed', 'true');
});

test('All resets the filter', async ({ page }) => {
  await page.goto('/?tech=kafka#projects');
  await page.locator('[data-filter-bar] [data-filter-all]').click();
  await expect(page).not.toHaveURL(/tech=/);
  await expect(visibleProjects(page)).toHaveCount(await page.locator('#projects [data-project]').count());
});

test('deep link ?tech=react shows React projects', async ({ page }) => {
  await page.goto('/?tech=react#projects');
  await expect(visibleProjects(page).filter({ hasText: 'Central Integration Platform' })).toHaveCount(1);
  await expect(visibleProjects(page).filter({ hasText: 'EduQ' })).toHaveCount(0);
});

test('tiers with no match are hidden', async ({ page }) => {
  await page.goto('/?tech=react#projects');
  await expect(page.locator('[data-tier="own"]')).toBeHidden();
});

test('garbage filter shows everything without errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/?tech=foo');
  await expect(visibleProjects(page)).toHaveCount(await page.locator('#projects [data-project]').count());
  await expect(page.locator('[data-filter-bar] [data-filter-all]')).toHaveAttribute('aria-pressed', 'true');
  expect(errors).toEqual([]);
});

test('project tags are plain labels, not filter triggers', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#projects [data-project] a[data-tech]')).toHaveCount(0);
  const tag = page.locator('[data-tier="selected"] [data-project] [data-tag="angular"]').first();
  await expect(tag).toBeVisible();
  await tag.click();
  await expect(page).not.toHaveURL(/\?tech=/);
  await expect(visibleProjects(page)).toHaveCount(await page.locator('#projects [data-project]').count());
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('all projects visible even with a filter in the URL', async ({ page }) => {
    await page.goto('/?tech=java');
    await expect(visibleProjects(page)).toHaveCount(await page.locator('#projects [data-project]').count());
  });
});

test('no GitHub repo links while ms-uikit is not ready', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#projects a[data-repo-link]')).toHaveCount(0);
  await expect(page.locator('#projects a[href*="github.com/"]')).toHaveCount(0);
});

// Re-enable when a project has `links.github` again (ms-uikit, once the library is ready).
test.skip('GitHub link is an icon in the card\'s top-right corner', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('#projects [data-project="ms-uikit"]');
  const gh = card.locator('a[data-repo-link]');
  await expect(gh).toHaveAttribute('target', '_blank');
  await expect(gh).toHaveAccessibleName(/GitHub.*ms-uikit/);
  await expect(gh.locator('svg')).toHaveCount(1);
  await expect(card).not.toContainText('Code ↗');
  const c = (await card.boundingBox())!;
  const g = (await gh.boundingBox())!;
  expect(g.y - c.y).toBeLessThan(32);
  expect(c.x + c.width - (g.x + g.width)).toBeLessThan(32);
});

test('website link is an icon in the card\'s top-right corner', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('#projects [data-project="eduq"]');
  const site = card.locator('a[data-site-link]');
  await expect(site).toHaveAttribute('href', 'https://eduq.sk/');
  await expect(site).toHaveAttribute('target', '_blank');
  await expect(site).toHaveAccessibleName(/Website.*EduQ/);
  await expect(site.locator('svg')).toHaveCount(1);
  await expect(card).not.toContainText('Website ↗');
  const c = (await card.boundingBox())!;
  const s = (await site.boundingBox())!;
  expect(s.y - c.y).toBeLessThan(32);
  expect(c.x + c.width - (s.x + s.width)).toBeLessThan(32);
});
