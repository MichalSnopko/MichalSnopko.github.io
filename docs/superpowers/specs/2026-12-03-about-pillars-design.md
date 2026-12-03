# About section: headline + four pillars

Status: proposed. Visual reference: `docs/superpowers/mockups/about.html` (final option, "B: four messages").

## Why

The current About section is two paragraphs, a team-lead box and two large language cards.
It fills only the left half of the full-width layout and reads as a wall of text. Michal
wants it to carry four messages a recruiter picks up at a glance:

1. A frontend developer who builds large systems that stay maintainable.
2. Experience with mentoring and team leading.
3. He knows how applications work end to end, because he has worked on every layer.
4. He is not afraid of AI and works with it like with a colleague.

## Approaches considered

- **A: text left, numbers right.** Rejected because it keeps most of the prose.
- **B: one headline across the full width, then pillar cards.** Chosen.
- **C: two cards, "What I do" and "How I work".** Michal liked it, but B carried the messages better.
- **B + C hybrids.** Shown, then dropped in favour of B.

## Design

- **Headline** (full width, max ~860px, about 22px, semibold, heading colour). The phrase
  "large systems that stay maintainable" uses the accent gradient:
  > Frontend developer who builds large systems that stay maintainable — 9 years across
  > e-government, education and lately fintech.
  - "9 years" is computed with `yearsSince` (with SK plurals), not hard-coded.
  - Fintech is listed last on purpose, because it is the least-used domain.
- **Four pillar cards** in one row on desktop, 2×2 on tablet and 1 column on phones. Each card
  has an icon tile, a title and one or two sentences. Cards use `.lift`. The AI card has
  a subtle accent border and a gradient icon tile.
  1. **Built to last:** Large Angular systems with clear architecture, reusable component
     libraries and upgrades that keep them healthy for years.
  2. **Mentor & team lead:** Led frontend teams: mentoring developers, code reviews and
     coordinating with UX and backend so the team ships together.
  3. **End to end:** Java and Spring Boot backends, REST/OpenAPI contracts, DevOps for my own
     projects — I know how the whole app works, not just the UI.
  4. **AI as a teammate:** I work with AI agents like with a colleague: Claude Code and Junie
     pair with me daily, I set direction and review.
- **Languages:** small pill chips (`SK Slovak · native`, `EN English · B2`) under the cards,
  with a muted "Languages" label. They replace the large language cards.
- **Content lives in data.** `profile.about` becomes `{ headline, pillars[] }` with Localized
  texts. The Slovak text is a draft (`skDraft: true`). `profile.teamLead` is removed because its
  content moves to pillar 2.
- **Icons:** inline SVG (no emoji), decorative, `aria-hidden`.

## Non-goals

- No change to the separate AI section, including its Ollama / Spring AI experiments. The
  About page simply does not mention them.
- No new numbers or stats that the CV does not support.

## Left to the builder

- The exact icon glyphs, and spacing that matches the Tech stack cards.
- The test updates: `data-lang-card` → `data-lang-chip`, plus new `data-pillar` hooks
  (4 pillars, the headline contains the computed years, no horizontal scroll at 375px, axe
  clean in both themes).
