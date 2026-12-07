# Full-width layout with hero — short design

Date: 2026-12-03 · Status: approved by Michal ("ok") · Supersedes the sidebar layout in `2026-12-03-portfolio-design.md` §5.4
Mockup: `docs/superpowers/mockups/fullwidth.html`, option **B**.

**Why.** Michal felt the profile picture got lost in the sidebar and wanted content to use the full width.

**Design.**
- Sidebar removed. **Top bar** (full width, sticky): name left, section links centre (active section highlighted by
  scroll-spy), EN/SK right. Below `lg`: name + menu button; menu holds section links, icon social links, EN/SK
  (same behaviour as the old mobile header: Escape/outside-click close, works without JS).
- **Hero** at the top of the page. Desktop: two columns — left: "Mgr." + big "Michal Surname", title, role, tagline,
  icon social links, CV button (hidden until a PDF is configured); right: large round avatar (~220px) with gradient ring
  and soft glow, below it the 4 core-tech icons (the AI badge was removed on 2026-12-07). Mobile: avatar on top, centred; text below.
- Avatar: initial "M" on gradient until Michal adds a photo at `profile.photo` → `src/assets/profile/…` (Astro image).
- Content: all sections below the hero, centred, max width ~1100px; grids widen (projects 3 columns on xl).
- Unchanged: content, timeline, filter, i18n, SEO, a11y rules, no islands.
- Tests: shell tests move from sidebar to top bar/hero; new hero layout test (photo right of text on desktop, above it on mobile).

**Approaches.** Pure Astro components (chosen). A framework island adds nothing here.
**Left to the builder.** Exact spacing, glow, breakpoints for showing inline nav vs menu.
