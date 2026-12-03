# Light mode switch — short design

Date: 2026-12-03 · Status: approved by Michal ("chcem zatiaľ switch") · Branch: feat/light-mode

**What.** A sun/moon toggle in the top bar (next to EN/SK) and in the mobile menu. **Dark stays the default**;
light only when the visitor switches. No `prefers-color-scheme` auto-detection (Michal: "for now just a switch").
The choice is remembered in localStorage (wrapped in try/catch; works without it).

**How.** Colours are already tokens (`@theme` in `global.css`). Light mode = a second set of the same CSS variables
under `html[data-theme="light"]`. An inline head script applies the stored theme before first paint (no flash).
Without JS the toggle is hidden and the site stays dark.

**Light palette (Claude's call).** bg #f6f7f9, surface #ffffff, surface-2 #eef0f4, line #e3e5ea, heading #111318,
body #4b5260, muted chosen for ≥4.5:1 on white, same indigo→pink accents, tag text darker indigo for contrast.

**Tests.** Default is dark even when the OS prefers light; toggle switches and persists across reload; toggle back;
axe has no serious/critical violations in light mode on `/` and `/sk/`; toggle reachable on mobile; no-JS hides it.
