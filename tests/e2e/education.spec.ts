import { test, expect, type Locator } from '@playwright/test';

const centreX = async (l: Locator) => {
  const b = (await l.boundingBox())!;
  return b.x + b.width / 2;
};

test('no separate education section; it is part of the experience timeline', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#education')).toHaveCount(0);
  await expect(page.locator('a[href="#education"]')).toHaveCount(0);
  await expect(page.locator('#experience h2')).toHaveText(/experience & education/i);
});

test('education entries come after the jobs, with degree badge', async ({ page }) => {
  await page.goto('/');
  const items = page.locator('#experience [data-company], #experience [data-edu]');
  const kinds = await items.evaluateAll((els) => els.map((e) => (e.hasAttribute('data-edu') ? 'edu' : 'job')));
  expect(kinds).toEqual(['job', 'job', 'edu', 'edu']);
  const uni = page.locator('#experience [data-edu]').first();
  await expect(uni.locator('[data-degree-badge]')).toHaveText('Mgr.');
  await expect(uni).toContainText('Applied Informatics');
});

test('all badges and dots share one centred line', async ({ page }) => {
  await page.goto('/');
  const lines = page.locator('#experience [data-axis-line]');
  await expect(lines).toHaveCount(1);
  const line = await centreX(lines);
  const marks = page.locator('#experience [data-axis-badge], #experience [data-axis-dot]');
  await expect(marks).toHaveCount(9); // 2 companies + 2 schools + 4 role dots + education divider dot
  for (let i = 0; i < 9; i++) expect(Math.abs((await centreX(marks.nth(i))) - line)).toBeLessThanOrEqual(1);
});

test('languages sit in the hero, under the role', async ({ page }) => {
  await page.goto('/sk/');
  const line = page.locator('[data-hero] [data-langs-hero]');
  await expect(line).toBeVisible();
  await expect(line).toContainText('Slovenčina');
  await expect(line).toContainText('materinský');
  await expect(line).toContainText('Angličtina');
  await expect(line).toContainText('(B2)');
  await expect(line).toContainText('Jazyky'); // screen-reader label
  await expect(page.locator('#experience h2')).toHaveText(/skúsenosti a vzdelanie/i);
});

test('education is introduced by a divider and shown as cards', async ({ page }) => {
  await page.goto('/sk/');
  await expect(page.locator('#experience [data-edu-divider]')).toHaveText(/vzdelanie/i);
  await expect(page.locator('#experience [data-edu] [data-edu-card]')).toHaveCount(2);
});

test('education cards have a plain surface, no gradient', async ({ page }) => {
  await page.goto('/');
  for (const card of await page.locator('#experience [data-edu-card]').all()) {
    expect(await card.evaluate((el) => getComputedStyle(el).backgroundImage)).toBe('none');
  }
});

test('schools are named and show their logos', async ({ page }) => {
  await page.goto('/');
  const edu = page.locator('[data-edu]');
  await expect(edu.nth(0)).toContainText('Matej Bel University in Banská Bystrica');
  await expect(edu.nth(1)).toContainText('Jozef Murgaš');
  await expect(edu.nth(0).locator('[data-axis-badge] img')).toHaveAttribute('alt', /Matej Bel University/);
  await expect(edu.nth(1).locator('[data-axis-badge] img')).toHaveAttribute('alt', /Jozef Murgaš/);
  await page.goto('/sk/');
  await expect(page.locator('[data-edu]').nth(0)).toContainText('Univerzita Mateja Bela v Banskej Bystrici');
  await expect(page.locator('[data-edu]').nth(1)).toContainText('Stredná priemyselná škola Jozefa Murgaša');
});

test('secondary school shows its Cisco certificates with the Cisco logo', async ({ page }) => {
  await page.goto('/');
  const school = page.locator('[data-edu]').nth(1);
  const certs = school.locator('[data-cert]');
  await expect(certs).toHaveText(['Cisco CCNA 1', 'Cisco IT Essentials']);
  await expect(school.locator('[data-cert] svg[data-issuer="cisco"]')).toHaveCount(2);
  await expect(school).toContainText('Certificates');
  await expect(page.locator('[data-edu]').nth(0).locator('[data-cert]')).toHaveCount(0);
  await page.goto('/sk/');
  await expect(page.locator('[data-edu]').nth(1)).toContainText('Certifikáty');
});
