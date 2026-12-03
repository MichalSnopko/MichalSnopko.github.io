# Experience timeline with company logos — short design

Date: 2026-12-03 · Status: approved by Michal · Extends `2026-12-03-portfolio-design.md` §5.5 Experience

**Intent.** Make the career path visible at a glance: 9 years at CoreTEQ growing from Java developer to
frontend team lead, then the current fintech role. Company logos make the employers recognisable to recruiters.

**Goals.** Vertical timeline (mockup option "A", `docs/superpowers/mockups/timeline.html`); company logos;
consecutive roles at the same company grouped under one logo; current role highlighted.
**Non-goals.** No Astro islands / UI framework (Michal decided "islands netreba"); no JS for the timeline.
**Anti-goals.** Repeating the same logo three times; illegible logos; anything that breaks no-JS or reduced-motion.

**Approaches.** (1) Pure Astro component, data-driven — **chosen**, nothing here needs interactivity.
(2) Framework island — rejected (no interactivity; Michal declined islands). (3) Logo string on each job —
rejected (duplication; a company registry is the single source).

**Design.**
- `src/data/companies.ts`: `{ id, name, logo?: 'companies/<file>', url? }`. Jobs reference `companyId`.
  Consecutive jobs with the same `companyId` are grouped (pure helper `groupJobsByCompany`, unit-tested).
- Logos in `src/assets/companies/` via Astro image pipeline: CoreTEQ = the "Q" PNG as supplied;
  PSS = symbol only (house + square + circle), cropped from the supplied full logo by a committed script
  `scripts/crop-logos.mjs` *(Claude's call — the full PSS logo with text is illegible at 44px; the name is printed next to it)*.
  Sources: coreteq.sk (Q logo), tzbportal.sk (PSS logo), URLs given by Michal.
- Look: continuous vertical line with indigo→pink gradient; white rounded 44px logo badge on the line per
  company (initials fallback when no logo); company name + summed period ("2017 — 2026 · 9 years");
  each role = card with its own dot on the line; current role (`to: 'present'`) has a filled, glowing dot.
  Hover lift as elsewhere. Mobile: same axis, narrower indent.
- Alt text: company name. Years use `yearsLabel` (SK plurals).
- Tests: CoreTEQ is one group with 3 roles; logo imgs have alt; current role marked (`data-current`);
  SK shows Slovak years; no regressions in existing suites.

**Left to the builder.** Exact spacing, dot sizes, gradient stops.
