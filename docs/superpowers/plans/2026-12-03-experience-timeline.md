# Experience Timeline Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Experience list with a vertical timeline grouped by company, with company logos.

**Architecture:** A company registry (`src/data/companies.ts`) plus `companyId` on each job. A pure helper groups consecutive jobs per company. `Experience.astro` renders the timeline with no JS. Logos live in `src/assets/companies/` and go through the Astro image pipeline (`assetImage`).

**Tech Stack:** Astro 7, Tailwind 4, sharp (crop script), Vitest, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-03-experience-timeline-design.md` (visual: `docs/superpowers/mockups/timeline.html`, option A)

## Global Constraints

- No islands or UI framework, and no client JS for the timeline.
- Logos are loaded via `assetImage('companies/<file>')` from `src/lib/images.ts`. Extend its glob to include `companies`.
- PSS logo: crop the symbol only from the supplied 1024×524 JPG using the square crop `left: 80, top: 50, width: 255, height: 255`, done by the committed `scripts/crop-logos.mjs`.
- CoreTEQ logo: use the supplied 512×512 PNG unchanged.
- Badge: 44px, white, rounded. Show initials when a company has no logo. Alt text = company name.
- Current role (`to: 'present'`): filled, glowing dot, marked with `data-current`.
- **Dots and logo badges are centred on the line** (Michal's correction after the mockup): line, dots and badges all derive their x position from one CSS custom property `--axis` (line centre); every element uses `box-sizing: border-box` and `left: calc(var(--axis) - <own width>/2)` relative to the same container. Mark them `data-axis-line`, `data-axis-dot`, `data-axis-badge`.
- Years: `yearsLabel()`, so Slovak plurals work.
- Commit messages: no `Co-Authored-By` trailer.

## Review Focus

1. **A company without a logo:** must show an initials badge, never a broken image. Test in Task 1 (unit: optional logo) and Task 2 (render a fallback via a `companies` entry without a logo, checked by unit test on `initials()`).
2. **The same company appears again later, not consecutively** (e.g. A → B → A): this must form two groups, not merge across. Test in Task 1.
3. **Summed company period with a `present` end:** must say "present"/"súčasnosť", and the years are counted to the current year. Test in Task 1.
4. **Mobile 375px:** no horizontal scroll caused by the axis indent. Covered by the existing smoke test plus Task 2's run on the mobile project.
5. **Reduced motion:** the role cards' hover lift is disabled. They use the existing `.lift` class, which the reduced-motion rule already covers.

---

### Task 1: Company registry, grouping helper, logo assets

**Files:**
- Create: `src/data/companies.ts`, `src/lib/timeline.ts`, `scripts/crop-logos.mjs`, `src/assets/companies/coreteq.png`, `src/assets/companies/pss.png`, `tests/unit/timeline.test.ts`
- Modify: `src/data/types.ts` (`Job.company: string` → `Job.companyId: CompanyId`), `src/data/experience.ts`, `src/lib/images.ts` (glob adds `companies`), `tests/unit/data.test.ts` (job company assertion)

**Interfaces:**
- Produces:
  ```ts
  // src/data/companies.ts
  export const COMPANIES = { pss: {...}, coreteq: {...} } satisfies Record<string, Company>;
  export type Company = { name: string; logo?: string; url?: string };
  export type CompanyId = keyof typeof COMPANIES;
  // src/lib/timeline.ts
  export type CompanyGroup = { companyId: CompanyId; from: number; to: number | 'present'; jobs: Job[] };
  export function groupJobsByCompany(jobs: Job[]): CompanyGroup[];          // consecutive only, order preserved
  export function initials(name: string): string;                            // 'CoreTEQ Technology s.r.o.' → 'CT', max 2 chars
  ```
- `pss`: name `'Prvá stavebná sporiteľňa'`, logo `'companies/pss.png'`, url `'https://www.pss.sk'`; `coreteq`: name `'CoreTEQ Technology s.r.o.'`, logo `'companies/coreteq.png'`, url `'https://coreteq.sk'`.

- [ ] **Step 1: Write failing tests** `tests/unit/timeline.test.ts`:
  ```ts
  // real data: groupJobsByCompany(jobs) → 2 groups; [0].companyId 'pss', to 'present', jobs.length 1;
  //   [1].companyId 'coreteq', from 2017, to 2026, jobs.length 3
  // A,B,A synthetic jobs → 3 groups
  // initials('CoreTEQ Technology s.r.o.') === 'CT'; initials('Prvá stavebná sporiteľňa') === 'PS'
  // every COMPANIES logo resolves via assetImage (no throw)
  ```
- [ ] **Step 2:** `npx vitest run` → FAIL (module missing).
- [ ] **Step 3:** Copy the downloaded files to `scripts/` inputs: write `scripts/crop-logos.mjs` that reads `scripts/logo-sources/pss.jpg`, crops it, and writes `src/assets/companies/pss.png`. Commit the source images under `scripts/logo-sources/`. Copy `coreteq.png` to `src/assets/companies/`. Then implement `companies.ts` and `timeline.ts`, switch `experience.ts` to `companyId`, and extend the `images.ts` glob.
- [ ] **Step 4:** `npx vitest run` and `npx astro check` → PASS, 0 errors. Visually check `pss.png` (symbol only).
- [ ] **Step 5:** Commit `feat: company registry, job grouping and logos`.

### Task 2: Timeline component

**Files:**
- Modify: `src/components/sections/Experience.astro`, `tests/e2e/sections.spec.ts` (the `[data-job]` count stays 4; the first job still contains 'Prvá stavebná sporiteľňa' via the group header, so the assertion is moved to the group)
- Create: `tests/e2e/timeline.spec.ts`

**Interfaces:**
- Consumes: `groupJobsByCompany`, `initials`, `COMPANIES`, `assetImage`, `yearsLabel`, `yearsSince`, `pick`, `t`.
- DOM: group `<li data-company={id}>` with the logo badge (`<img alt={name}>` or `[data-initials]`), name, period + years; roles `<article data-job>` with `data-current` on the present one.

- [ ] **Step 1: Write failing e2e** `tests/e2e/timeline.spec.ts`:
  ```ts
  // #experience [data-company] count 2; [data-company="coreteq"] [data-job] count 3
  // [data-company="pss"] img alt 'Prvá stavebná sporiteľňa', src /_astro/
  // exactly one [data-job][data-current] and it is inside [data-company="pss"]
  // [data-company="coreteq"] contains '2017' and '2026' and /9 years/
  // /sk/: [data-company="coreteq"] contains /9 rokov/ ; pss group contains 'súčasnosť'
  // centring: for every [data-axis-dot] and [data-axis-badge], |boundingBox centreX − [data-axis-line] centreX| ≤ 1px (desktop and mobile)
  ```
- [ ] **Step 2:** `npx playwright test timeline` → FAIL.
- [ ] **Step 3:** Implement the timeline to match mockup option A: an absolutely positioned gradient line at the left, the badge on the line, role cards with dots (`.lift`). Use `pl-14 sm:pl-16`.
- [ ] **Step 4:** Run `npx vitest run && npx astro check && npx playwright test` → all pass (desktop + mobile). Take a screenshot and compare it with the mockup.
- [ ] **Step 5:** Commit `feat: experience timeline with company logos`.
