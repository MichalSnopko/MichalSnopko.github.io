# Portfolio v1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Michal's bilingual (EN/SK) single-page CV + portfolio site, locally, ready to deploy to GitHub Pages.

**Architecture:** Astro static site, one page rendered twice (`/` EN, `/sk/` SK) from typed TS data modules. All UI in `.astro` components styled with Tailwind v4; interactivity (section highlight, mobile menu, language switch, project filter) in small vanilla TS `<script>`s. Pure logic (i18n fallback, tech registry, filter, years) lives in `src/lib/` and is unit-tested with Vitest; behaviour in the built site is tested with Playwright against `astro preview`.

**Tech Stack:** Node 24, npm, Astro 7.x (latest stable at time of writing), Tailwind CSS 4 via `@tailwindcss/vite`, `@astrojs/sitemap`, `simple-icons` (vendored SVG logos), `@fontsource-variable/inter`, Vitest, `@playwright/test`, `@axe-core/playwright`.

**Spec:** `docs/superpowers/specs/2026-12-03-portfolio-design.md` — read it first. Visual target: `docs/superpowers/mockups/mockups-1-vs-3.html` (**Verzia 1** only) and `docs/superpowers/mockups/tech-stack.html` (options **B** core tiles + chips, and **C** sidebar icons). Open them in a browser and match them.

## Global Constraints

- Static output only (`output: 'static'`); no server, no contact form, no analytics, no CMS, no blog.
- No React/Vue/Svelte/etc. Only vanilla TS in Astro `<script>`s.
- No runtime requests to third-party hosts: fonts and logos are bundled (no Google Fonts, no `cdn.simpleicons.org`).
- EN at `/`, SK at `/sk/`; `i18n.routing.prefixDefaultLocale: false`. Missing `sk` text falls back to `en`.
- Never hard-code real surname, phone, e-mail, or photo: use the placeholders in `src/config.ts` / `src/data/profile.ts` (`'Surname'`, `'hello@example.com'`). Company and project names from the CV are allowed.
- `*.pdf` stays git-ignored (except under `public/`); never copy `Kópia súboru Zivotopis EN - anonymized.pdf` into `public/`.
- Download-CV button renders only when `SITE.cv[lang]` (or the other language as fallback) is a non-empty path.
- Dark theme only. Tokens: bg `#0f1115`, surface `#171a21`, border `#23262e`, heading `#f4f4f5`, body `#9aa0aa`, muted `#6b7080`, accent gradient `#6366f1 → #ec4899`, tag bg `rgba(99,102,241,.14)` / tag text `#a5b4fc`.
- No terminal/monospace aesthetic; no progress bars; motion only as subtle hover lift (≤3px) / nav line growth, all disabled under `prefers-reduced-motion: reduce`.
- `site` URL comes from one value: `SITE.url` in `src/config.ts` (placeholder `https://username.github.io`), no base path.
- Do **not** create a GitHub remote or push. Local-only until Michal says the site is finished.
- Slovak content prose that the builder writes is a draft: set `skDraft: true` on that `Localized` value.

## Review Focus

1. **Missing Slovak text** — any `Localized` without `sk` must render the English text on `/sk/`, never `undefined` or an empty element. Test in Task 2.
2. **Unknown tech id in data** (typo like `'angluar'`) — must fail the unit tests, not render a broken chip. Test in Task 3.
3. **Garbage filter URL** (`/?tech=foo`, `/?tech=`) — page shows all projects, "All" is active, no console error. Test in Task 6.
4. **JavaScript disabled** — all projects visible, nav links still jump to sections, language links still work. Test in Task 6 (projects) and Task 4 (nav).
5. **Optional data absent** (no Medium URL, no demo URL, no CV PDF, no hobby photo, zero articles) — the element/section is omitted entirely, no empty link or heading. Tests in Tasks 4, 6, 7.

---

## File Structure

```
astro.config.mjs            site, i18n, sitemap, tailwind vite plugin
src/config.ts               SITE: url, cv paths, social links, contact placeholders
src/styles/global.css       @import "tailwindcss"; @theme tokens; font; reduced-motion rules
src/lib/i18n.ts             Lang, LANGS, pick(), t(), localePath(), otherLang()
src/lib/ui-strings.ts       UI dictionary {en, sk} (all nav/headings/buttons/meta)
src/lib/tech.ts             TECH registry (id → name + simple-icons slug), techIcon(), isTechId()
src/lib/years.ts            yearsSince()
src/lib/filter.ts           filterProjects(), parseTechParam()
src/data/types.ts           Localized, Job, Project, Conference, Article, Hobby, Education, SkillGroups, AiTool
src/data/{profile,skills,ai,experience,projects,conferences,articles,hobbies,education}.ts
src/layouts/BaseLayout.astro         <html lang>, head/SEO/JSON-LD/hreflang, two-column shell
src/components/Sidebar.astro         desktop sticky sidebar
src/components/MobileHeader.astro    top header + menu < lg
src/components/SectionNav.astro      nav list + active-section script
src/components/LangSwitch.astro      EN|SK pill (links, preserves query+hash via script)
src/components/CvButton.astro
src/components/TechIcon.astro / TechChip.astro / Tag.astro
src/components/sections/{About,TechStack,AiWorkflow,Experience,Projects,Conferences,Articles,BeyondCode,Education,Contact}.astro
src/components/projects/{ProjectCard,ProjectCover,MoreProjects,TechFilter}.astro
src/components/HomePage.astro        composes sections for a lang (not routed)
src/pages/index.astro, src/pages/sk/index.astro
public/robots.txt, public/og.png, public/images/hobbies/running-placeholder.svg
tests/unit/*.test.ts        Vitest
tests/e2e/*.spec.ts         Playwright (webServer: npm run build && npm run preview)
.github/workflows/deploy.yml
README.md
```

---

### Task 1: Scaffold Astro + Tailwind + test tooling, both locale pages render

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/config.ts`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/components/HomePage.astro`, `src/pages/index.astro`, `src/pages/sk/index.astro`, `vitest.config.ts`, `playwright.config.ts`, `tests/e2e/smoke.spec.ts`
- Modify: `.gitignore` (add `test-results/`, `playwright-report/`)

**Interfaces:**
- Produces: `SITE` from `src/config.ts`:
  ```ts
  export const SITE = {
    url: 'https://username.github.io',          // only place the site URL lives
    cv: { en: '', sk: '' } as Record<'en'|'sk', string>, // '' = hidden
    links: { github: 'https://github.com/username', linkedin: 'https://www.linkedin.com/in/username', medium: '' },
    email: 'hello@example.com',
  } as const;
  ```
- Produces: `BaseLayout` props `{ lang: Lang; title: string; description: string }`, default slot = main content, named slot `sidebar`.
- Produces: `HomePage.astro` props `{ lang: Lang }`; `src/pages/index.astro` renders `<HomePage lang="en"/>`, `src/pages/sk/index.astro` renders `<HomePage lang="sk"/>`.
- Produces npm scripts: `dev`, `build`, `preview`, `test` (vitest run), `test:e2e` (playwright test), `check` (astro check).

- [ ] **Step 1:** `npm create astro@latest . -- --template minimal --typescript strict --no-install --no-git --skip-houston` (keep existing `docs/`, `.gitignore`), then `npm i` and `npm i -D @tailwindcss/vite tailwindcss @astrojs/sitemap simple-icons @fontsource-variable/inter vitest @playwright/test @axe-core/playwright` and `npx playwright install chromium`.
- [ ] **Step 2:** Configure `astro.config.mjs`: `site: SITE.url`, `i18n: { defaultLocale: 'en', locales: ['en','sk'], routing: { prefixDefaultLocale: false } }`, `integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', sk: 'sk' } } })]`, `vite: { plugins: [tailwindcss()] }`. `global.css`: `@import "tailwindcss";` + `@theme` with the Global Constraints tokens as `--color-bg`, `--color-surface`, `--color-line`, `--color-heading`, `--color-body`, `--color-muted`, `--color-accent-1`, `--color-accent-2`, `--color-tag-bg`, `--color-tag-fg`; `--font-sans: "Inter Variable", system-ui, sans-serif`; `body { background: var(--color-bg); color: var(--color-body) }`; a `@media (prefers-reduced-motion: reduce)` block setting `*,*::before,*::after { transition: none !important; animation: none !important; scroll-behavior: auto !important }`.
- [ ] **Step 3:** `playwright.config.ts`: `webServer: { command: 'npm run build && npm run preview -- --port 4321', url: 'http://localhost:4321', reuseExistingServer: true }`, `use.baseURL: 'http://localhost:4321'`, projects `chromium` (1280×800) and `mobile` (375×812). Write `tests/e2e/smoke.spec.ts`:
  ```ts
  test('EN home renders', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('main')).toBeVisible();
  });
  test('SK home renders', async ({ page }) => {
    await page.goto('/sk/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'sk');
  });
  test('no horizontal scroll', async ({ page }) => {
    await page.goto('/');
    const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    expect(sw).toBeLessThanOrEqual(cw);
  });
  ```
- [ ] **Step 4:** Run `npm run test:e2e` → FAIL before layout/pages exist; implement `BaseLayout` (html lang, head with title/description, `<div class="lg:flex">` with `<aside>` slot `sidebar` and `<main>`), `HomePage`, both pages. Run again → PASS (both projects).
- [ ] **Step 5:** `npm run build` succeeds, `dist/index.html` and `dist/sk/index.html` exist. Commit: `chore: scaffold Astro + Tailwind site with EN/SK pages`.

---

### Task 2: i18n helpers and UI strings

**Files:**
- Create: `src/data/types.ts` (only `Localized` here; rest in Task 3), `src/lib/i18n.ts`, `src/lib/ui-strings.ts`, `tests/unit/i18n.test.ts`

**Interfaces:**
- Produces:
  ```ts
  export type Lang = 'en' | 'sk';
  export const LANGS: readonly Lang[] = ['en', 'sk'];
  export type Localized = { en: string; sk?: string; skDraft?: boolean };
  export function pick(text: Localized, lang: Lang): string;        // sk → falls back to en; trims; never undefined
  export function t(lang: Lang, key: UiKey): string;                 // UI dictionary lookup, sk falls back to en
  export function localePath(lang: Lang, path = '/'): string;        // ('en','/')→'/', ('sk','/')→'/sk/'
  export function otherLang(lang: Lang): Lang;
  export type UiKey = keyof typeof UI.en;
  ```
- `UI` in `ui-strings.ts`: `{ en: {...}, sk: {...} }` with keys at least: `nav.about, nav.stack, nav.ai, nav.experience, nav.projects, nav.conferences, nav.articles, nav.beyond, nav.education, nav.contact, stack.core, stack.also, stack.learning, stack.years, ai.daily, ai.experimenting, projects.own, projects.selected, projects.more, projects.filterAll, projects.filterLabel, projects.code, projects.demo, projects.noResults, cv.download, contact.cta, lang.switch, meta.title, meta.description, badge.ai, menu.open, menu.close, skip.toContent`. `sk` must be complete (builder translates UI fully).

- [ ] **Step 1: Write failing tests** `tests/unit/i18n.test.ts`:
  ```ts
  expect(pick({ en: 'Hello', sk: 'Ahoj' }, 'sk')).toBe('Ahoj');
  expect(pick({ en: 'Hello' }, 'sk')).toBe('Hello');
  expect(pick({ en: 'Hello', sk: '  ' }, 'sk')).toBe('Hello');
  expect(localePath('en')).toBe('/');
  expect(localePath('sk')).toBe('/sk/');
  expect(otherLang('en')).toBe('sk');
  // every EN UI key has a non-empty SK value
  for (const k of Object.keys(UI.en)) expect((UI.sk as any)[k]?.trim()).toBeTruthy();
  ```
- [ ] **Step 2:** `npm test` → FAIL (module missing).
- [ ] **Step 3:** Implement `i18n.ts` and `ui-strings.ts`.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit: `feat: i18n helpers and UI dictionary`.

---

### Task 3: Data model, tech registry, and content from the CV

**Files:**
- Modify: `src/data/types.ts`
- Create: `src/lib/tech.ts`, `src/lib/years.ts`, `src/data/profile.ts`, `src/data/skills.ts`, `src/data/ai.ts`, `src/data/experience.ts`, `src/data/projects.ts`, `src/data/conferences.ts`, `src/data/articles.ts`, `src/data/hobbies.ts`, `src/data/education.ts`, `tests/unit/data.test.ts`, `tests/unit/years.test.ts`

**Interfaces:**
- Produces (`types.ts`):
  ```ts
  export type Job = { period: { from: number; to: number | 'present' }; role: Localized; company: string; bullets: Localized[]; tech: TechId[] };
  export type ProjectTier = 'own' | 'selected' | 'more';
  export type ProjectDomain = 'fintech' | 'egov' | 'education' | 'healthcare' | 'documents' | 'internal' | 'devtools' | 'personal-finance';
  export type Project = { id: string; tier: ProjectTier; name: string; period: string; domain: ProjectDomain; summary: Localized; role?: Localized; bullets?: Localized[]; tech: TechId[]; links?: { github?: string; demo?: string; site?: string }; image?: string };
  export type Conference = { name: string; year: number; place?: string; takeaway: Localized };
  export type Article = { title: string; url: string; date: string; minutes: number };
  export type Hobby = { id: 'running'|'hiking'|'sport'|'cooking'|'learning'; title: Localized; text: Localized; photo?: string };
  export type Education = { period: string; school: Localized; field: Localized };
  export type CoreSkill = { tech: TechId; since: number };   // years computed, not stored
  export type SkillGroups = { core: CoreSkill[]; also: TechId[]; learning: TechId[] };
  export type AiTool = { name: string; text: Localized };
  ```
- Produces (`tech.ts`): `export const TECH = { angular: { name: 'Angular', icon: 'angular' }, ... } satisfies Record<string, { name: string; icon: string | null }>`; `export type TechId = keyof typeof TECH`; `export function isTechId(x: string): x is TechId`; `export function techIcon(id: TechId): { svgPath: string; hex: string } | null` (reads from `simple-icons` at build time; `null` when `icon` is null or slug missing → components render a monogram). Java uses slug `openjdk`; ids are lowercase kebab (`spring-boot`, `github-actions`, `ngrx`, `rxjs`…). Include every tech referenced in the spec §5.5 and the CV project lists, plus `ollama`, `spring-ai`, `claude-code`, `codex`, `cursor`.
- Produces (`years.ts`): `export function yearsSince(since: number, now = new Date()): number` → `now.getFullYear() - since`, minimum 1.
- Data exports: `profile` (`{ firstName: 'Michal', surname: 'Surname', title: Localized, tagline: Localized, about: Localized[], teamLead: Localized }`), `skills: SkillGroups`, `aiTools: AiTool[]`, `aiExperiments: Localized`, `aiWorkshop: Localized`, `jobs: Job[]`, `projects: Project[]`, `conferences: Conference[]`, `articles: Article[]` (empty), `hobbies: Hobby[]`, `family: Localized`, `education: Education[]`, `languages: { name: Localized; level: Localized }[]`.

Content rules:
- `skills.core` = Angular since 2019, TypeScript since 2019, Java since 2017, Spring Boot since 2017 (placeholders; add `// TODO(michal): confirm years`).
- `jobs` = the four CV roles in spec §5.5 with CV bullets (EN verbatim-ish, SK draft `skDraft: true`).
- `projects`: tier `own` = `ms-uikit` (domain `devtools`), `hometogether` (domain `personal-finance`) with placeholder summaries marked `// TODO(michal): description, github URL, screenshot`; no `demo`. Tier `selected` = DacoSiDe Assessment, EduQ, DocuArt Signer, Central Integration Platform, Banking Platform, Pyjamas Academy. Tier `more` = all remaining CV projects (Digital Coalition, Central Economic System of Social Security, Internal Attendance and Tracking System, Personal Data Management, Military Social Security System, Business Register Demo, Register of Records of Guaranteed Conversion, Healthcare provider portal). Tech lists mapped from the CV "Technologies:" lines to `TechId`s (drop pure tools like Clockify).
- `conferences` = NgRome 24 (2024, Rome), Angular Architecture Workshop (2024, Rome), JSDays 26 (2026), AI workshop (2026).
- `hobbies` = running (photo `/images/hobbies/running-placeholder.svg`), hiking, sport, cooking (cooking & baking), learning (new areas of programming and AI).

- [ ] **Step 1: Write failing tests** `tests/unit/data.test.ts`:
  ```ts
  const allTech = [...skills.core.map(s => s.tech), ...skills.also, ...skills.learning, ...jobs.flatMap(j => j.tech), ...projects.flatMap(p => p.tech)];
  for (const id of allTech) expect(isTechId(id), id).toBe(true);
  expect(new Set(projects.map(p => p.id)).size).toBe(projects.length);
  expect(projects.filter(p => p.tier === 'own').map(p => p.id)).toEqual(['ms-uikit', 'hometogether']);
  expect(projects.filter(p => p.tier === 'selected')).toHaveLength(6);
  expect(projects.some(p => p.links?.demo)).toBe(false);
  expect(skills.core.map(s => s.tech)).toEqual(['angular', 'typescript', 'java', 'spring-boot']);
  // no real personal contact data
  const blob = JSON.stringify({ profile, SITE });
  expect(profile.surname).toBe('Surname'); // placeholders only
  // every Localized has non-empty en
  walkLocalized({ profile, jobs, projects, conferences, hobbies, education, aiTools }, l => expect(l.en.trim()).not.toBe(''));
  ```
  (`walkLocalized` is a small recursive helper in the test file: visits any object with a string `en` key.)
  `tests/unit/years.test.ts`: `yearsSince(2017, new Date('2026-12-03')) === 9`; `yearsSince(2026, new Date('2026-01-01')) === 1`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement types, `tech.ts`, `years.ts`, and all data files. Also: `techIcon` returns `null` for a slug not found in `simple-icons` (add a unit test: `techIcon('keycloak')` is either an object with `svgPath` or `null`, never throws).
- [ ] **Step 4:** `npm test` → PASS; `npm run check` → 0 errors (TypeScript proves `TechId` usage in data).
- [ ] **Step 5:** Commit: `feat: typed content data from CV with tech registry`.

---

### Task 4: Shell — sidebar, mobile header, section nav, language switch, CV button

**Files:**
- Create: `src/components/Sidebar.astro`, `MobileHeader.astro`, `SectionNav.astro`, `LangSwitch.astro`, `CvButton.astro`, `TechIcon.astro`
- Modify: `src/components/HomePage.astro`, `src/layouts/BaseLayout.astro`
- Test: `tests/e2e/shell.spec.ts`

**Interfaces:**
- Consumes: `SITE`, `profile`, `skills.core`, `t`, `pick`, `localePath`, `otherLang`, `techIcon`.
- Produces: `SECTIONS` constant in `src/components/sections/index.ts`: `export const SECTIONS = ['about','stack','ai','experience','projects','conferences','articles','beyond','education','contact'] as const;` — each section component renders `<section id={id} aria-labelledby={`${id}-title`}>` with `<h2 id={`${id}-title`}>`. `SectionNav` receives `ids: string[]` (so Articles can be omitted when empty).
- `TechIcon` props `{ id: TechId; size?: number; withLabel?: boolean }` → inline `<svg role="img" aria-label={name}>` with brand colour; monogram fallback when `techIcon` is null. Java/OpenJDK and other near-black logos render in `--color-heading` instead of their hex so they're visible on dark.

Behaviour (match Verzia 1 mockup): sidebar width ~300px, sticky full-height on `lg+`; avatar = gradient circle; name, title, tagline; core-stack icon row (4 icons, 38px squares); "AI-assisted development" badge; nav (uppercase small, line grows on hover/active); CvButton; links GitHub · LinkedIn · Medium (Medium only if `SITE.links.medium`); LangSwitch. Below `lg`: sidebar hidden, `MobileHeader` shows name, title, menu button (`aria-expanded`, `aria-controls`) toggling the same nav, CV button, LangSwitch. Skip link "Skip to content" first in body.

- [ ] **Step 1: Write failing e2e** `tests/e2e/shell.spec.ts`:
  ```ts
  test('sidebar shows core stack and AI badge', ...) // desktop: 4 svg[role=img] with aria-labels Angular, TypeScript, Java, Spring Boot inside aside; text 'AI-assisted development'
  test('CV button hidden when SITE.cv empty', ...)   // expect(page.getByRole('link', { name: /download cv/i })).toHaveCount(0)
  test('Medium link hidden when empty', ...)          // getByRole('link', { name: 'Medium' }) count 0
  test('lang switch EN→SK keeps hash', ...)           // goto('/#projects'), click SK → url ends with '/sk/#projects', html[lang=sk]
  test('nav anchors work without JS', ...)            // context javaScriptEnabled:false; click nav 'Experience' → url hash '#experience'
  test('active section highlighted on scroll', ...)   // scroll #projects into view → nav link to #projects has aria-current="true"
  test('mobile menu toggles', ...)                    // mobile project: button[aria-controls] aria-expanded false→true, nav visible
  ```
- [ ] **Step 2:** `npm run test:e2e -- shell` → FAIL.
- [ ] **Step 3:** Implement components. Active-section script: `IntersectionObserver` on `section[id]`, sets `aria-current="true"` on the matching nav link (CSS styles `[aria-current]`). LangSwitch: `<a href={localePath(other)}>`; a tiny script appends `location.search + location.hash` on click. CV button: render when `SITE.cv[lang] || SITE.cv[otherLang(lang)]`.
- [ ] **Step 4:** Run → PASS on both projects.
- [ ] **Step 5:** Visually compare `npm run dev` against `mockups-1-vs-3.html` Verzia 1 sidebar. Commit: `feat: sidebar, mobile header, nav and language switch`.

---

### Task 5: Sections — About, Tech stack, AI in my workflow, Experience

**Files:**
- Create: `src/components/sections/{About,TechStack,AiWorkflow,Experience}.astro`, `src/components/TechChip.astro`, `src/components/Tag.astro`
- Modify: `src/components/HomePage.astro`
- Test: `tests/e2e/sections.spec.ts`

**Interfaces:**
- Consumes: `profile`, `skills`, `aiTools`, `aiExperiments`, `aiWorkshop`, `jobs`, `yearsSince`, `TechIcon`, `pick`, `t`.
- Produces: `TechChip` props `{ id: TechId; variant?: 'solid' | 'learning'; asFilter?: boolean }` — when `asFilter`, renders `<a href={`?tech=${id}#projects`} data-tech={id}>` (used by Task 6); otherwise a `<span>`. `Tag` props `{ id: TechId }` small pill (tag-bg/tag-fg tokens).

Look (match `tech-stack.html` option B): Core = 4 tiles in a grid (2 cols mobile, 4 desktop) with 34px logo, name, "`N` years" (`t('stack.years')`), no bar. "Also working with" chips; "Currently learning" chips with dashed border. About: paragraphs + highlighted team-lead line. AI: two sub-blocks "Daily tools" (Claude Code, Codex, Cursor + workshop line) and "Experimenting" (Ollama + Spring AI). Experience: timeline rows (period column 110px, role · company, bullets, tags), hover = surface bg + border.

- [ ] **Step 1: Write failing e2e**:
  ```ts
  // #stack: 4 core tiles; tile 'Java' contains text matching /\d+ years/; learning chips have class/attr data-variant="learning"
  // #ai: contains 'Claude Code', 'Codex', 'Cursor', 'Ollama', 'Spring AI'
  // #experience: 4 entries; first contains 'Prvá stavebná sporiteľňa' and 'present'
  // /sk/#stack: core tile text matches /rok|rokov|roky/  (SK UI string)
  // no element on /sk/ has text 'undefined'
  ```
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit: `feat: about, tech stack, AI and experience sections`.

---

### Task 6: Projects — cards, covers, more list, technology filter

**Files:**
- Create: `src/lib/filter.ts`, `tests/unit/filter.test.ts`, `src/components/sections/Projects.astro`, `src/components/projects/{ProjectCard,ProjectCover,MoreProjects,TechFilter}.astro`
- Test: `tests/e2e/projects.spec.ts`

**Interfaces:**
- Consumes: `projects`, `TECH`, `isTechId`, `TechChip`, `Tag`, `pick`, `t`.
- Produces:
  ```ts
  export function parseTechParam(search: string): TechId | null; // '?tech=angular' → 'angular'; unknown/empty → null
  export function filterProjects<T extends { tech: TechId[] }>(items: T[], tech: TechId | null): T[]; // null → items unchanged
  export function techsInUse(items: { tech: TechId[] }[]): TechId[]; // unique, sorted by frequency desc then name
  ```
- DOM contract for the client script: every project element has `data-project` and `data-tech="angular typescript …"`; each tier wrapper has `data-tier`; filter chips have `data-tech`; an empty-state element `[data-empty]` (hidden by default).

Behaviour: Order own → selected → more. Own: large cards with screenshot (`image`) or `ProjectCover` if no image; links GitHub (if set), Demo (only if set). Selected: cards, image if `links.site` + `image`, else `ProjectCover` (accent-tinted surface + domain icon, inline SVG per `ProjectDomain`) + role + tags. More: compact rows (name, period, one line, tags). Filter bar above all tiers: "All" + `techsInUse(projects)` limited to top ~16 chips. Clicking a chip (or any project tag rendered via `TechChip asFilter`) → script calls `filterProjects` logic (inline equivalent on `data-tech`), hides non-matching items, hides tiers with no visible items, shows `[data-empty]` if nothing matches, `history.replaceState` with `?tech=<id>#projects`; chip gets `aria-pressed="true"`. On load, apply `parseTechParam(location.search)`. Without JS: chips are plain links that reload with `?tech=` (harmless) and all projects are visible.

- [ ] **Step 1: Write failing unit tests** `tests/unit/filter.test.ts`:
  ```ts
  expect(parseTechParam('?tech=angular')).toBe('angular');
  expect(parseTechParam('?tech=foo')).toBeNull();
  expect(parseTechParam('?tech=')).toBeNull();
  expect(parseTechParam('')).toBeNull();
  const items = [{ tech: ['angular'] }, { tech: ['java', 'angular'] }, { tech: ['java'] }] as any;
  expect(filterProjects(items, 'java')).toHaveLength(2);
  expect(filterProjects(items, null)).toBe(items);
  expect(techsInUse(items)[0]).toBe('angular'); // tie on count 2 → name order: angular < java
  ```
- [ ] **Step 2:** `npm test` → FAIL. **Step 3:** Implement `filter.ts`. **Step 4:** `npm test` → PASS.
- [ ] **Step 5: Write failing e2e** `tests/e2e/projects.spec.ts`:
  ```ts
  // own tier lists MS-uikit then HomeTogether; no link named /demo/i anywhere
  // selected tier has 6 [data-project]
  // click filter 'Kafka' → every visible [data-project] has data-tech containing 'kafka'; url contains '?tech=kafka'; chip aria-pressed=true
  // click 'All' → all projects visible, url has no 'tech='
  // goto('/?tech=react#projects') → only React projects visible (Central Integration Platform present)
  // goto('/?tech=foo') → all visible, 'All' aria-pressed=true, no console errors (page.on('console') collects type 'error')
  // javaScriptEnabled:false → goto('/?tech=java') → all [data-project] visible
  ```
- [ ] **Step 6:** Run → FAIL. **Step 7:** Implement components and script. **Step 8:** Run → PASS (desktop + mobile).
- [ ] **Step 9:** Commit: `feat: projects section with technology filter`.

---

### Task 7: Conferences, Articles, Beyond code, Education, Contact

**Files:**
- Create: `src/components/sections/{Conferences,Articles,BeyondCode,Education,Contact}.astro`, `public/images/hobbies/running-placeholder.svg`
- Modify: `src/components/HomePage.astro` (omit Articles from page and from `SectionNav` ids when `articles.length === 0`)
- Test: `tests/e2e/more-sections.spec.ts`

**Interfaces:**
- Consumes: `conferences`, `articles`, `hobbies`, `family`, `education`, `languages`, `SITE`, `pick`, `t`.

Behaviour: Conferences = cards/rows (name, year · place, takeaway). Articles = list rows (title, "Medium · N min"), external links `rel="noopener"`. Beyond code = family paragraph + 5 hobby tiles in a responsive grid; tile with `photo` shows the image (Astro `<Image>`/`<img loading="lazy">` with alt from title) above text; tiles without photo show an inline icon. Placeholder SVG is an obviously-placeholder graphic ("Photo coming soon" style, dark surface). Education = two rows + languages. Contact = `mailto:${SITE.email}` + LinkedIn.

- [ ] **Step 1: Write failing e2e**:
  ```ts
  // #conferences has 4 entries incl. 'NgRome'
  // #articles count 0 and nav has no link to '#articles' (articles empty)
  // #beyond has 5 tiles; tile 'Running' contains img; tile 'Hiking' contains no img
  // #contact link href starts with 'mailto:'
  // /sk/#beyond heading is the SK UI string (not the EN one)
  ```
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit: `feat: conferences, articles, beyond code, education and contact`.

---

### Task 8: SEO and sharing

**Files:**
- Modify: `src/layouts/BaseLayout.astro`
- Create: `public/robots.txt`, `public/og.png` (1200×630, dark bg, name + "Senior Developer · Angular · Java", accent gradient; generate once with a small script or hand-made SVG→PNG via `sharp`, commit the PNG), `tests/e2e/seo.spec.ts`

**Interfaces:**
- Consumes: `SITE.url`, `t(lang,'meta.title'|'meta.description')`, `localePath`, `profile`.

Head per page: `<title>`, meta description, `<link rel="canonical">` (absolute, `SITE.url` + localePath), `hreflang` alternates `en`, `sk`, `x-default`(→EN), Open Graph (`og:title`, `og:description`, `og:url`, `og:image` absolute, `og:locale` `en_US`/`sk_SK`, `og:type=website`), `twitter:card=summary_large_image`, JSON-LD `Person` (`name` = `${firstName} ${surname}`, `jobTitle`, `url`, `sameAs` = non-empty GitHub/LinkedIn/Medium, `knowsAbout` = core tech names). `robots.txt`: allow all + `Sitemap: ${SITE.url}/sitemap-index.xml` (generate via `src/pages/robots.txt.ts` endpoint instead of public file so it uses `SITE.url`).

- [ ] **Step 1: Write failing e2e** `tests/e2e/seo.spec.ts`:
  ```ts
  // on '/': link[rel=alternate][hreflang=sk] href === SITE.url + '/sk/'; hreflang x-default href === SITE.url + '/'
  // canonical on '/sk/' === SITE.url + '/sk/'
  // meta[property="og:image"] content starts with 'http'
  // script[type="application/ld+json"] parses; ['@type'] === 'Person'; sameAs has no empty strings
  // GET /sitemap-index.xml → 200; GET /robots.txt contains 'Sitemap:'
  ```
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit: `feat: SEO meta, hreflang, Open Graph, JSON-LD, sitemap`.

---

### Task 9: Accessibility, motion, performance gate; deploy workflow; README

**Files:**
- Create: `tests/e2e/a11y.spec.ts`, `.github/workflows/deploy.yml`, `README.md`

- [ ] **Step 1: Write failing/guarding e2e** `tests/e2e/a11y.spec.ts`:
  ```ts
  // AxeBuilder on '/' and '/sk/' → violations with impact 'serious'|'critical' === []
  // emulateMedia({ reducedMotion: 'reduce' }) → getComputedStyle(first project card).transitionDuration === '0s'
  // keyboard: Tab from top → first focused element is the skip link; Enter → focus/hash at #main or #about
  // network: page.on('request') — no request host other than localhost (no third-party CDNs)
  // no console errors on '/' and '/sk/'
  ```
- [ ] **Step 2:** Run → fix any violations until PASS on both projects.
- [ ] **Step 3:** Performance check: `npm run build && npx -y lighthouse http://localhost:4321/ --preset=desktop --only-categories=performance,accessibility,best-practices,seo --quiet --chrome-flags="--headless"` (with `npm run preview` running). Expected: every category ≥ 95; fix and re-run otherwise. Record scores in the commit message.
- [ ] **Step 4:** `.github/workflows/deploy.yml` using `withastro/action` (latest major) + `actions/deploy-pages`, on push to `main`, permissions `pages: write, id-token: write`. Do **not** push. README (English): how to run (`npm i`, `npm run dev`), where to edit content (`src/data/*`, `src/config.ts`), how to add the CV PDF (put into `public/cv/` and set `SITE.cv`), the list of `TODO(michal)` items (grep command), how SK drafts are marked (`skDraft: true`), how to deploy later (create repo `<username>.github.io`, set `SITE.url`, Settings → Pages → GitHub Actions, optional `public/CNAME` for a custom domain).
- [ ] **Step 5:** Full run: `npm test && npm run check && npm run test:e2e` → all green. Commit: `chore: a11y/perf gates, Pages workflow and README`.
