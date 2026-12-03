# About Pillars Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the About prose with a full-width headline, four pillar cards and language chips.

**Architecture:** Content moves into `profile.about` as `{ headline, pillars }`, with Localized texts. One pure helper fills the computed career years into the headline. `About.astro` renders the section with no client JS.

**Tech Stack:** Astro 7, Tailwind 4, Vitest, Playwright + axe.

**Spec:** `docs/superpowers/specs/2026-12-03-about-pillars-design.md` (visual: `docs/superpowers/mockups/about.html`)

## Global Constraints

- Branch `feat/about-pillars`, created from `feat/portfolio-v1`.
- Copy the EN texts verbatim from the spec. SK texts are drafts with `skDraft: true`.
- Fintech comes last in the headline.
- Years come from `yearsLabel(yearsSince(<earliest job from>), lang)`. No hard-coded "9".
- Use design tokens only. Icons are inline SVG with `aria-hidden="true"`, no emoji.
- The Spring AI / Ollama mention does **not** appear in About. The AI section stays untouched.
- Commits: conventional messages, **no `Co-Authored-By` trailer**.

## Review Focus

1. **SK headline:** the years label must use the Slovak plural ("9 rokov") and the page must never show a raw `{years}` token. Test in Task 1 (unit) and Task 2 (e2e on `/sk/`).
2. **Phone at 375px:** the 4 cards stack in one column with no horizontal scroll. Covered in Task 2 (e2e on mobile).
3. **Light mode contrast:** the gradient headline phrase and the AI card accent must be axe-clean. Covered by the existing theme axe tests plus Task 2.
4. **Removed `teamLead`:** "Team lead" must still be visible in About, because the existing sections test checks for it. It now comes from the pillar title "Mentor & team lead".
5. **Reduced motion:** cards use `.lift`, which is already disabled under reduced motion.

---

### Task 1: About data and headline helper

**Files:**
- Modify: `src/data/profile.ts` (`about` → `{ headline, pillars }`; delete `teamLead`), `src/lib/years.ts`
- Test: `tests/unit/years.test.ts`, `tests/unit/data.test.ts`

**Interfaces:**
- Produces:
  ```ts
  // src/lib/years.ts
  export function fillYears(template: string, label: string): string; // replaces every '{years}'
  // src/data/profile.ts
  profile.about: {
    headline: { before: Localized; highlight: Localized; after: Localized }; // after contains '{years}'
    pillars: { id: 'lasting' | 'lead' | 'e2e' | 'ai'; title: Localized; text: Localized }[];
  }
  ```
- EN copy: before `'Frontend developer who builds '`, highlight `'large systems that stay maintainable'`, after `' — {years} across e-government, education and lately fintech.'`. The pillar titles and texts are copied from the spec, in order lasting, lead, e2e, ai.

- [ ] **Step 1: Write the failing tests**
  ```ts
  // years.test.ts
  expect(fillYears('— {years} across', '9 years')).toBe('— 9 years across');
  expect(fillYears('no token', '9 years')).toBe('no token');
  // data.test.ts
  expect(profile.about.pillars.map((p) => p.id)).toEqual(['lasting', 'lead', 'e2e', 'ai']);
  expect(profile.about.headline.after.en).toContain('{years}');
  expect(profile.about.headline.after.sk).toContain('{years}');
  expect(JSON.stringify(profile.about)).not.toMatch(/Spring AI|Ollama/);
  expect(profile.about.headline.after.en.indexOf('fintech')).toBeGreaterThan(profile.about.headline.after.en.indexOf('education'));
  ```
- [ ] **Step 2:** `npx vitest run` → FAIL (`fillYears` missing; `about` shape is wrong).
- [ ] **Step 3:** Implement `fillYears` and the new `profile.about`, then delete `teamLead`. About.astro will not type-check until Task 2, which is expected. Do not run `astro check` yet.
- [ ] **Step 4:** `npx vitest run` → PASS.
- [ ] **Step 5:** Commit `feat: About headline and pillar data`.

### Task 2: About component

**Files:**
- Modify: `src/components/sections/About.astro`, `tests/e2e/education.spec.ts` (`[data-lang-card]` → `[data-lang-chip]`)
- Create: `tests/e2e/about.spec.ts`

**Interfaces:**
- Consumes: `profile.about`, `fillYears`, `yearsLabel`, `yearsSince`, `jobs` (earliest `period.from`), `languages`, `pick`, `t`.
- DOM: `[data-about-headline]` containing `[data-highlight]` (gradient text); `ul` of 4 `li[data-pillar={id}]` (`.lift`; the `ai` one also gets the accent border); `[data-lang-chip]` ×2.

- [ ] **Step 1: Write the failing e2e test** `tests/e2e/about.spec.ts`:
  ```ts
  // '/': [data-about-headline] matches /\d+ years across e-government, education and lately fintech/, not /\{years\}/
  // '/sk/': [data-about-headline] matches /\d+ rokov/, not /\{years\}/
  // #about [data-pillar] count 4; [data-pillar="ai"] contains 'AI as a teammate'; #about not /Spring AI|Ollama/
  // #about [data-lang-chip] count 2
  // desktop (chromium): all 4 pillars share one top y; mobile: each pillar's top > previous bottom (single column)
  // mobile: document.documentElement.scrollWidth <= innerWidth
  ```
- [ ] **Step 2:** `npx playwright test about education` → FAIL.
- [ ] **Step 3:** Implement the layout from the spec: the headline at `text-xl sm:text-2xl font-semibold max-w-[860px]`; the grid at `grid gap-4 sm:grid-cols-2 lg:grid-cols-4`; language chips below the grid with a muted `t(lang,'education.languages')` label.
- [ ] **Step 4:** `npm test && npm run check && npm run test:e2e` → everything passes (desktop + mobile, both themes, axe). Take screenshots in dark and light and compare them with the mockup.
- [ ] **Step 5:** Commit `feat: About as headline with four pillars`.
