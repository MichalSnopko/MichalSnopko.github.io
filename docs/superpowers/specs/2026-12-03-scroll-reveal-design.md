# Scroll reveal

Status: approved by Michal on 2026-12-03 ("ano, skus to").

- **Why:** content should appear gradually while scrolling.
- **Behaviour:**
  - Section blocks and cards fade in and slide up 16px over about 550 ms, once each.
  - Cards that enter together are staggered by 60 ms each, capped at 360 ms.
  - The hero is never hidden.
- **Approaches:**
  - **CSS scroll-driven animations** (`animation-timeline: view()`): needs no JS, but Firefox does not support it. Rejected.
  - **Vanilla `IntersectionObserver` script:** chosen.
- **Safety:**
  - Elements are hidden only when `html.reveal` is set. An inline head script sets it before paint, and only if JS runs, `IntersectionObserver` exists and the user has not asked for reduced motion.
  - Without JS, or with reduced motion, everything is visible at once.
  - The animation uses `translate`, so it does not conflict with the `.lift` hover `transform`.
- **Targets:** chosen by CSS selectors, with the same list in `global.css` and `src/scripts/reveal.ts`:
  - each section's direct children that contain no card
  - the non-card children of blocks that do contain cards
  - every `.lift` card
