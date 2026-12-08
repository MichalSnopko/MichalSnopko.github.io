# Personal portfolio / CV website — design

Date: 2026-12-03
Status: draft, awaiting approval (builder check done)

## 1. Intent

A personal website for Michal, a senior developer (9 years, since 2017): primarily
**Angular / TypeScript frontend**, with a strong **Java / Spring Boot** background,
learning **DevOps** through side projects, and actively using **AI tools** in daily work.

The site is two things at once:

1. **An online CV** — the primary audience is **recruiters**. Within seconds they must see
   who he is, what he works with, and how to contact him / download the CV.
2. **A portfolio and community hub** — references to work projects, side projects,
   conferences, and (later) Medium articles. Secondary goal: **building a name in the dev
   community**. Name-building itself happens on GitHub, LinkedIn and Medium; the site is the
   central place that links everything together.

As a frontend developer, the site itself is also a work sample: fast, accessible, carefully
crafted. Performance and accessibility are part of the pitch.

## 2. Goals, non-goals, anti-goals

**Goals**
- Recruiter understands the profile at a glance: role, core stack, years, team-lead experience, AI usage.
- Contact and "Download CV" always visible (sticky sidebar on desktop).
- Technologies he uses are prominent (explicit request).
- Adding a project / job / article = editing a data file, not HTML.
- English by default, switchable to Slovak.
- Excellent Lighthouse scores (performance, accessibility, SEO, best practices — target ~100).
- Good link previews when shared on LinkedIn (Open Graph).

**Non-goals**
- No blog hosted on the site. Articles live on Medium; the site only links to them.
- No backend, no contact form, no CMS. Purely static.
- No analytics in v1 (can be added later).
- No live demos hosted as part of this project.

**Anti-goals** (would make it a failure even if it "works")
- A "terminal / hacker" aesthetic — explicitly tried and rejected (monospace, `$ whoami`, etc.).
- Loud, over-the-top effects or colors (bold neo-brutalist variant was judged "too bold").
- Looking like a generic template.
- Shipping a heavy JS framework to visitors for what is a content site.
- Skill-level progress bars that don't mean anything (use years instead).

## 3. Constraints

- **Static site**, hosted on **GitHub Pages**, deployed by GitHub Actions.
- Repository named `<username>.github.io` so the site lives at the root path (no base path).
  A custom domain (likely `michal.dev`, undecided) may be added later via a `CNAME` file +
  DNS; nothing in the code should assume either.
- **Privacy:** **company and project names from the CV may be used as-is** (Michal approved).
  Personal contact data (surname, phone, e-mail, photo) must **not** be hard-coded: use clearly
  marked placeholders in data files; Michal fills in real values himself.
- **Local-first:** the site is developed and reviewed locally until Michal says it is finished;
  only then is it pushed to GitHub.
- Working folder: `/home/michal/Development/projects/portfolio` (this repo).
- The source CV PDF in the repo root (`Kópia súboru Zivotopis EN - anonymized.pdf`) is
  **input material only**: it must be git-ignored and never copied to `public/`
  (the repo will be public). *(Claude's call.)*
- **Scope of "done" for v1** *(Claude's call)*: site builds locally, Pages workflow file is
  present, `site` URL is a single config value with a placeholder. Creating the GitHub repo,
  enabling Pages and the first deploy happen as a separate step once Michal gives his GitHub
  username and the go-ahead to push.

## 4. Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| **Astro + Tailwind, no UI framework** | Static HTML output, built-in i18n routing, typed content collections; minimal JS; new tool to learn (easy). | **Chosen** |
| Angular with prerendering (SSG) | Showcases his main tech; ships more JS for a content site, harder to hit top perf scores. | Rejected |
| Plain HTML/CSS/JS + build script | Zero deps; i18n/templating/data handling all hand-made. | Rejected |
| Astro + React island (project filter) | Uses a UI framework where interactivity exists; unnecessary weight. | Rejected — filter done in vanilla JS |

Michal looked at a reference site (pobocek.dev) built the same way — Astro + Tailwind, no
islands, EN at `/…` and SK at `/sk/…`, sitemap, JSON-LD, Open Graph — and chose to "go like
him". It is a **technical** reference only, not a visual one.

## 5. Decided design

### 5.1 Tech
- **Astro** (current stable) with TypeScript.
- **Tailwind CSS** for styling (he knows it from work). Design tokens (colors, radii) defined
  once in the Tailwind theme / CSS variables.
- **No React/Vue/etc.** Interactivity (language switch, mobile nav, project filter, hover
  effects, active-section highlight in nav) in small vanilla TS scripts inside Astro components.
- `@astrojs/sitemap`, Open Graph + Twitter meta, JSON-LD `Person` schema, `hreflang` alternates.
- GitHub Actions workflow using the official Astro → GitHub Pages action.

### 5.2 Languages / i18n
- English is the default at `/`; Slovak at `/sk/`. Each language has its own URL.
- Language switch (EN/SK pill) in the sidebar; switching keeps the user on the equivalent page.
- Translatable text lives per language; shared, non-translatable data (tech names, links,
  years, logos) is defined once. Every data entry with user-facing prose has `en` and `sk`
  variants.
- If an `sk` string is missing, fall back to `en` (so content can be added in English first).
- **Who writes Slovak:** the builder translates all UI strings (nav, headings, buttons, labels,
  meta titles/descriptions). For content prose (bio, experience, projects, conferences, AI
  section) the builder writes a Slovak **draft**, marked as a draft in the data (e.g. a
  `// TODO(sk): rewrite` comment or `skDraft: true`), which Michal will rewrite in his own voice.

### 5.3 Visual direction — "Version 1: dark, clean, product-like"
Chosen from browser mockups, copied to `docs/superpowers/mockups/`:
- **`mockups-1-vs-3.html` → "Verzia 1"** is the target look (match it);
- **`tech-stack.html` → option "B" (core tiles + chips) and "C" (icons in sidebar)** for the stack;
- the other files are rejected directions, kept for reference of what *not* to do
  (`visual-style.html`, `style-bd-combo.html`, `style-frontend-flair.html` = terminal/effects;
  `style-no-terminal.html` option 3 = too bold).

- **Dark** background (~`#0f1115`), card surfaces slightly lighter (~`#171a21`) with
  subtle 1px borders (~`#23262e`), near-white headings (~`#f4f4f5`), grey body (~`#9aa0aa`).
- Accent: **indigo → pink gradient** (~`#6366f1` → `#ec4899`), used sparingly (avatar ring,
  hover glow, level accents, tag tint `rgba(99,102,241,.14)` with `#a5b4fc` text).
- Clean sans-serif (e.g. Inter or similar), **no monospace aesthetic**.
- Subtle micro-interactions only: cards lift 2–3px and gain an accent border/glow on hover;
  nav items have a line that extends on hover/active. All motion disabled under
  `prefers-reduced-motion`.
- Dark-only in v1 (no light theme toggle).

### 5.4 Layout
Desktop: **two columns**. Left: sticky sidebar. Right: scrolling content.
Mobile: sidebar collapses into a top header (name, role, CV button, menu, EN/SK);
content flows below.

```
┌ sidebar (sticky) ──┐  About
│ avatar             │  Tech stack (core / also / learning)
│ Michal             │  AI in my workflow
│ Senior Developer   │  Experience
│ 1-line tagline     │  Projects (own → selected work → more)
│ [Ng][TS][Java][Sp] │  Conferences & workshops
│ ✦ AI-assisted dev  │  Articles (hidden while empty)
│ nav (section links,│  Beyond code
│  active highlight) │  Education & languages
│ [Download CV ↓]    │  Contact
│ GitHub·LinkedIn·   │
│ Medium     EN|SK   │
└────────────────────┘
```

Single page with anchored sections is the default (see §6 for the builder's latitude).

### 5.5 Sections and content

**Sidebar**
- Avatar (placeholder gradient circle until a photo is provided), name, title
  "Senior Developer" (or "Frontend-focused Senior Developer"), one-line tagline.
- **Core-stack icons**: Angular, TypeScript, Java, Spring Boot (with accessible labels/tooltips).
- ~~Small badge **"AI-assisted development"**.~~ Removed from the hero on 2026-12-07 at Michal's request.
- Section nav with active-section highlighting while scrolling.
- **Download CV** button (PDF in `public/`, separate EN and SK files if available; if only
  one exists, both languages use it). **Hidden until Michal adds a PDF intended for
  publishing** — driven by a single config value (path or empty). *(Claude's call.)*
- Links: GitHub, LinkedIn, Medium (Medium hidden if no URL set), e-mail. EN/SK switch.

**About**
- Short intro: frontend-focused, 9 years, Java background, learning DevOps.
- Highlight **team-lead experience** (mentoring, code reviews, task coordination).

**Tech stack** (chosen layout: "core tiles + chips")
- **Core** — large tiles with logo, name and **years of experience** (no progress bars):
  Angular, TypeScript, Java, Spring Boot.
- **Also working with** — chips with logos: RxJS, NgRx, Signals, React, Redux, Tailwind,
  Bootstrap, Storybook, Cypress, HTML/CSS, JavaScript, PostgreSQL, MongoDB, MariaDB, Kafka,
  Keycloak, OAuth2, OpenAPI, Hibernate/JPA, Quarkus, GraphQL, Docker, Git, Figma, Jenkins,
  SonarQube (builder may trim to the most relevant ~15–20; full list is data-driven).
- **Currently learning** — dashed-outline chips: CI/CD (GitHub Actions), Kubernetes,
  self-hosting/DevOps for own projects.
- Years per core tech are placeholders derived from the CV; Michal will confirm.

**AI in my workflow** (explicit request)
- *Daily tools*: Claude Code, Codex, Cursor — one line each on how they are used.
  Mention the 5-day AI workshop focused on spec-driven development.
- *Experimenting*: local LLMs with **Ollama** and **Spring AI**.

**Experience** — from the CV, as a timeline:
- 2026–present · Fullstack Developer / Analyst · Prvá stavebná sporiteľňa
- 2021–2026 · Frontend Developer (incl. team lead) · CoreTEQ Technology s.r.o.
- 2019–2021 · Fullstack Developer · CoreTEQ Technology s.r.o.
- 2017–2019 · Java Developer · CoreTEQ Technology s.r.o.
Each: period, role, company, 2–4 bullet points, tech tags — taken from the CV
(the source PDF in the repo root).

**Projects** — three tiers. Since 2026-12-07 (Michal's request) commercial work comes first:
**Selected work → More projects → Own projects** (the numbering below is not the page order).
1. **Own projects** (last, large cards with screenshots):
   - **MS-uikit** — UI kit (description to be provided by Michal).
   - **HomeTogether** — finance tracker (description to be provided by Michal).
   Fields: name, description (en/sk), tech tags, GitHub URL, optional live-demo URL
   (none exist yet — render the demo link only when present), screenshot(s).
2. **Selected work** — 4–6 cards from the CV. Projects with a public site (e.g. the e-learning
   platforms) get a screenshot + link; the rest get a **generated cover** (accent-tinted card
   with an icon for the domain: fintech, e-government, education, healthcare, etc.), Michal's
   role, and tech tags. Michal's picks (2026-12-08), in this order: EduQ, DacoSiDe Assessment,
   DocuArt Signer, Banking Platform, Digital Coalition, Central Economic System of Social Security.
   Central Integration Platform and Pyjamas Academy moved to More projects. The data order is tuned so
   the two masonry columns end at the same height (left: EduQ, DocuArt, CESS; right: DacoSiDe, Banking,
   Digital Coalition); an e2e test guards the balance.
3. **More projects** — the rest of the CV projects as a compact list (name, year, one line, tags).

- **Technology filter**: clicking a tech tag/chip filters the project list (all tiers) to
  projects using it; a clear "All" reset; filter state reflected in the URL hash/query so it
  is shareable; works without JS (everything simply shown).

**Conferences & workshops** — NgRome 24, Angular Architecture Workshop (2024, Rome),
JSDays 26, AI workshop (2026). Name, year, place, one-line takeaway.

**Articles** — list of Medium links (title, date, reading time). **Hidden entirely while empty.**

**Beyond code** (explicit request: who he is in real life)
- Short personal paragraph: has a family; loves learning new things.
- Hobby tiles (icon + title + one line, en/sk), each with an **optional photo**:
  - **Running** — photo slot for a race/run photo (placeholder image until provided);
  - **Hiking**;
  - **Sport** in general;
  - **Cooking & baking**;
  - **Learning** — new areas of programming and AI.
- Same visual language as the rest (dark cards, subtle hover); tiles without a photo use an
  icon-only variant, so the section looks finished even before photos are added.
- Placed after Articles, before Education — recruiter-first content stays higher. *(Claude's call.)*

**Education & languages** — brief: Applied Informatics (university, 2014–2019),
secondary school (2010–2014); Slovak (native), English (B2).
The languages are shown in the hero, one line under the role (2026-12-08), not in About or Education.

**Contact** — e-mail (mailto) + LinkedIn. No form. The e-mail is hidden for now (`SITE.email` empty,
2026-12-08) while Michal decides whether to publish one; GitHub and LinkedIn are shown.

### 5.6 Content data model
All content in typed data files (Astro content collections or typed TS/JSON/YAML with a schema):
`profile`, `skills`, `experience`, `projects`, `conferences`, `articles`, `education`.
Prose fields are `{ en, sk }`. Projects have `tier: own | selected | more`, `domain`,
`tech: string[]`, `links`, `image?`, `year`/`period`. Tech names are normalized identifiers
mapped to a display name + logo in one place (shared by stack section, tags, and filter).

### 5.7 SEO & sharing
Per-page `<title>`/description per language, canonical, `hreflang` (en, sk, x-default),
Open Graph image (a static branded OG image), JSON-LD `Person`, sitemap, `robots.txt`.

### 5.8 Accessibility & performance
Semantic landmarks, keyboard-navigable nav/filter/lang switch, visible focus styles,
sufficient contrast on the dark palette, alt text on images, `prefers-reduced-motion`
respected. Self-host fonts and tech logos (SVG) — no runtime CDN dependencies.
Optimized images via Astro's image pipeline.

## 6. Left to the builder
- Exact Astro project structure, component breakdown, data file format (YAML vs TS vs JSON).
- Source of tech logos (e.g. Simple Icons SVGs, vendored) and font choice within "clean sans".
- Exact spacing, typography scale, breakpoints, and how the mobile header/menu behaves.
- Single page with anchors vs. a few routes — single page is the default; a separate route
  per project is **not** required in v1.
- OG image design (simple, on-brand).
- Wording of placeholder copy (must be obviously placeholder where real data is missing).
- Testing approach (at minimum: build passes, links/anchors valid, Lighthouse/a11y check).

## 7. Open items Michal will provide later
- Real surname, e-mail, phone (if any), photo, running/hobby photos; public CV PDF for the download button.
- Rewritten Slovak content prose (replacing the builder's drafts).
- Descriptions and screenshots for MS-uikit and HomeTogether; GitHub URLs.
- Which public URLs exist for work projects (e.g. e-learning platforms).
- Confirmation of years per core technology.
- GitHub username; final decision on custom domain.
- Medium profile/articles once they exist.
