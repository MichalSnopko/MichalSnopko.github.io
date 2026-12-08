import { expect, test } from '@playwright/test';

test('headline shows computed years and lists fintech last', async ({ page }) => {
  await page.goto('/');
  const h = page.locator('[data-about-headline]');
  await expect(h).toHaveText(/with \d+\+\syears of experience across e-government, education and fintech/);
  await expect(h).not.toHaveText(/\{years\}/);
  await expect(h.locator('[data-highlight]')).toHaveText('systems designed to scale and last');
  await expect(h).toHaveText(/building systems designed to scale and last — with \d+\+\syears/);
});

test('years number never wraps away from its word', async ({ page }) => {
  await page.goto('/');
  expect(await page.locator('[data-about-headline]').textContent()).toMatch(/\d+\+\u00a0years/);
  await page.goto('/sk/');
  expect(await page.locator('[data-about-headline]').textContent()).toMatch(/\d+\+\u00a0rokmi/);
});

test('Slovak headline uses the instrumental "rokmi" after "s"', async ({ page }) => {
  await page.goto('/sk/');
  const h = page.locator('[data-about-headline]');
  await expect(h).toHaveText(/vyvíja systémy pripravené rásť a dlhodobo fungovať — s \d+\+\srokmi skúseností/);
  await expect(h).not.toHaveText(/\{years\}/);
});

test('four pillars, no language chips (languages are in the hero), no Spring AI mention', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#about [data-pillar]')).toHaveCount(4);
  await expect(page.locator('#about [data-pillar="ai"]')).toContainText('AI as a development partner');
  await expect(page.locator('#about')).not.toContainText(/Spring AI|Ollama/);
  await expect(page.locator('#about [data-lang-chip]')).toHaveCount(0);
});

test('pillars are one row on desktop and stacked on phones', async ({ page }, info) => {
  await page.goto('/');
  const boxes = [];
  for (const p of await page.locator('#about [data-pillar]').all()) boxes.push((await p.boundingBox())!);
  if (info.project.name === 'mobile') {
    for (let i = 1; i < boxes.length; i++) expect(boxes[i].y).toBeGreaterThanOrEqual(boxes[i - 1].y + boxes[i - 1].height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  } else {
    for (const b of boxes) expect(Math.abs(b.y - boxes[0].y)).toBeLessThanOrEqual(1);
  }
});

// axe cannot measure gradient text (bg-clip-text), so check it here: the phrase must count as
// WCAG large text (>= 24px, or >= 18.66px bold) and both gradient stops need >= 3:1 on the page background.
for (const theme of ['dark', 'light'] as const) {
  test(`gradient headline phrase is readable in ${theme} mode`, async ({ page }) => {
    if (theme === 'light') await page.addInitScript(() => localStorage.setItem('theme', 'light'));
    await page.goto('/');
    const r = await page.locator('[data-highlight]').evaluate((el) => {
      const cs = getComputedStyle(el);
      const root = getComputedStyle(document.documentElement);
      const hex = (v: string) => v.trim().replace('#', '').match(/../g)!.map((h) => parseInt(h, 16) / 255);
      const lum = (c: number[]) => {
        const [r, g, b] = c.map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      const ratio = (a: string, b: string) => {
        const [l1, l2] = [lum(hex(a)), lum(hex(b))].sort((x, y) => y - x);
        return (l1 + 0.05) / (l2 + 0.05);
      };
      const bg = root.getPropertyValue('--color-bg');
      return {
        size: parseFloat(cs.fontSize),
        weight: Number(cs.fontWeight),
        from: ratio(root.getPropertyValue('--color-accent-1'), bg),
        to: ratio(root.getPropertyValue('--color-accent-2'), bg),
      };
    });
    expect(r.size >= 24 || (r.size >= 18.66 && r.weight >= 700)).toBe(true);
    expect(r.from).toBeGreaterThanOrEqual(3);
    expect(r.to).toBeGreaterThanOrEqual(3);
  });
}

test('pillar icons are Lucide icons', async ({ page }) => {
  await page.goto('/');
  const expected = { lasting: 'layers', lead: 'users', e2e: 'arrow-left-right', ai: 'sparkles' };
  for (const [id, icon] of Object.entries(expected)) {
    await expect(page.locator(`#about [data-pillar="${id}"] svg.lucide-${icon}`)).toHaveCount(1);
  }
});

test('headline and meta description show career years as "N+"', async ({ page }) => {
  const plus = `${new Date().getFullYear() - 2017 + 1}+`;
  await page.goto('/');
  await expect(page.locator('[data-about-headline]')).toContainText(`${plus}\u00a0years`);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', new RegExp(`${plus.replace('+', '\\+')} years of experience`));
  await page.goto('/sk/');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', new RegExp(`s ${plus.replace('+', '\\+')} rokmi skúseností`));
});
