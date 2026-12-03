# Second accent colour: violet

Status: approved (Michal, 2026-12-03).

- **Why:** the indigo→pink gradient felt too pink.
- **Approaches:** Michal compared eight colours on full-site screenshots (violet, purple, blue, sky, cyan, teal, amber, and the current pink) and picked violet.
- **Change:**
  - Set `--color-accent-2` to `#8b5cf6`.
  - The hero glow now uses the accent tokens through `color-mix` instead of hard-coded RGB, so it follows the token.
  - Updated the running placeholder SVG and the OG image generator, and regenerated `public/og.png`.
  - A unit test forbids hard-coded pink in `src/` and `scripts/`.
