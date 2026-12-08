# AGENTS.md

Instructions for AI coding agents (Claude Code, Codex, Cursor, …) working in this repo.

## What this is

Michal's personal website: online CV + portfolio. Recruiters come first. Building a name in
the dev community comes second. It is a static site built with **Astro + Tailwind CSS 4**,
in **English (`/`) and Slovak (`/sk/`)**, and will later be hosted on **GitHub Pages**.

- Design spec (source of truth): `docs/superpowers/specs/2026-12-03-portfolio-design.md`
- Implementation plan: `docs/superpowers/plans/2026-12-03-portfolio-v1.md`
- Visual target: `docs/superpowers/mockups/mockups-1-vs-3.html` → **"Verzia 1"** only;
  tech stack layout → `docs/superpowers/mockups/tech-stack.html` options **B + C**.
  The other mockups are rejected directions. Do not copy them.

Read the spec before making non-trivial changes. If a request conflicts with it, say so.

## Commands

```bash
npm install
npm run dev          # local dev server
npm run build        # static build to dist/
npm run preview      # serve dist/ on :4321
npm test             # Vitest unit tests (src/lib, data integrity)
npm run test:e2e     # Playwright against the built site (desktop + mobile)
npm run check        # astro check (types)
```

A change is done only when `npm test && npm run check && npm run test:e2e` all pass.

When an agent starts the dev server, use background mode: `npx astro dev --background`
(manage it with `npx astro dev stop|status|logs`). Astro docs: https://docs.astro.build
(see the routing, i18n and styling guides).

## Where things live

- `src/config.ts`: site URL, social links, contact placeholders
- `src/data/*.ts`: **all content** (profile, skills, experience, projects, conferences,
  articles, hobbies, education). To add or change content, edit these files, not components.
- `src/lib/`: pure, unit-tested logic (`i18n`, `tech` registry, `filter`, `years`)
- `src/lib/ui-strings.ts`: UI texts (nav, headings, buttons) in EN + SK
- `src/components/`: Astro components. Page sections are in `src/components/sections/`.
- `tests/unit/`, `tests/e2e/`

## Hard rules

- **Static only.** No server code, contact form, analytics, CMS or blog.
- **No UI framework** (React/Vue/Svelte/…). Interactivity is vanilla TS in Astro `<script>`s.
- **No third-party runtime requests.** Fonts and tech logos are bundled. Use `simple-icons` from npm, never a CDN.
- **Privacy:** Michal's full name (Mgr. Michal Snopko) is public and lives in `src/data/profile.ts`.
  Never write his phone number, personal e-mail address or any other photo of him into the repo
  (his profile photo `src/assets/profile/michal.jpg` was committed by explicit exception on 2026-12-08); use the
  placeholder `hello@example.com`. Company and project names from the CV are allowed.
- **No CV download:** visitors contact Michal via LinkedIn or e-mail. `*.pdf` is git-ignored; never copy
  `Kópia súboru Zivotopis EN - anonymized.pdf` into `public/` and never commit it.
- **Remote:** GitHub repo `MichalSnopko/MichalSnopko.github.io` (`origin`), served by GitHub Pages at
  https://michalsnopko.github.io. Every push to `main` deploys the site (`.github/workflows/deploy.yml`),
  so push only when Michal asks. The repo is public for now (since 2026-12-07); Michal plans to buy
  GitHub Pro and make it private again. Treat everything committed as public. Never push local
  `backup/*` branches.
- **Commit identity:** use the GitHub noreply e-mail set in this repo's git config, never a personal address.
- **Look:** dark theme by default, with a light theme behind the top-bar switch (`html[data-theme='light']`,
  same tokens, second set of values). Clean sans-serif font (Inter). Do not use a terminal or monospace
  aesthetic, progress bars or flashy effects. Motion is limited to a subtle hover lift (≤3px), the nav line
  growing, the hero's core-tech logos popping in once along the avatar ring (`orbit-pop`), and a one-time
  scroll reveal (fade + 16px slide, staggered cards; `src/scripts/reveal.ts`, which excludes the hero).
  All of it must be disabled under `prefers-reduced-motion`. Content must stay visible without JS, when
  the reveal script fails, and in print.
- Design tokens are defined in `src/styles/global.css` (`@theme`). Use them, not ad-hoc hex values.

## Content & i18n conventions

- User-facing prose is `Localized = { en: string; sk?: string; skDraft?: boolean }`.
  A missing `sk` falls back to `en`, and the page must never show `undefined`.
- Slovak prose written by an agent is a **draft**: set `skDraft: true`. Michal rewrites it himself.
  Do not remove `skDraft` unless Michal has rewritten that text.
- Every tech referenced anywhere must exist in the `TECH` registry (`src/lib/tech.ts`).
  The unit tests enforce this.
- Optional data (Medium URL, demo URL, hobby photo, articles) is omitted from
  the page when empty. Never render an empty link or heading.
- Items Michal still has to provide are marked `TODO(michal)`. List them with `grep -rn "TODO(michal)" src`.

## Working style

- Communicate with Michal in **Slovak**. Write code, comments, commits and docs in English.
- Prefer small, focused files. Follow the structure in the plan.
- Write tests first for logic in `src/lib/` and for behaviour in e2e tests (see the plan's Review Focus).
- Commit messages: conventional style (`feat:`, `fix:`, `chore:`, `docs:`). **No `Co-Authored-By` or other AI attribution trailers.**
