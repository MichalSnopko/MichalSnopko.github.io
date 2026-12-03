# Project Focus Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. Steps use checkbox syntax.

**Goal:** Show a frontend/fullstack/backend badge on every project and add a focus switch that combines with the tech filter.
**Spec:** `docs/superpowers/specs/2026-12-03-project-focus-design.md`

## Global Constraints
- No new runtime dependencies. The filter stays vanilla TS and reads its state from the DOM.
- The URL param is `focus`, with valid values `frontend` and `fullstack`. Any other value is ignored.
- Commits: no `Co-Authored-By` trailer.

## Review Focus
1. Combined `?focus=frontend&tech=kafka`, which matches nothing: show the empty message and keep both controls pressed.
2. A garbage `?focus=xyz`: show all projects, with "All" pressed.
3. "All" in the focus switch must not reset the tech filter, and the reverse.
4. Mobile at 375px: the switch and badges cause no horizontal scroll.
5. The badges are axe-clean in light mode.

### Task 1: data + pure helpers
- `src/data/types.ts`: `export type ProjectFocus = 'frontend' | 'fullstack' | 'backend'`, and `Project.focus: ProjectFocus` (required).
- `src/lib/filter.ts`:
  - `parseFocusParam(search): 'frontend' | 'fullstack' | null`
  - `filterProjects(items, tech, focus = null)`, which ANDs the two filters.
- Unit tests:
  - the exact classification from the spec
  - `parseFocusParam('?focus=frontend')` returns `'frontend'`; `'?focus=backend'` and `'?focus=x'` return null
  - the combined filter
- Commit `feat: project focus data and filter helpers`.

### Task 2: badge + switch
- `src/components/projects/FocusBadge.astro`, used in ProjectCard and MoreProjects.
- `src/components/projects/FocusFilter.astro`:
  - links `?focus=…#projects` with `data-focus-filter="all|frontend|fullstack"`
- Update the Projects script:
  - state `{ tech, focus }`
  - items carry `data-focus`
  - one URL writer for both params
- ui-strings `focus.frontend|fullstack|backend` and `projects.focusLabel`, in EN and SK.
- e2e `tests/e2e/project-focus.spec.ts`:
  - every `[data-project]` has a badge
  - Frontend hides the fullstack and backend projects and sets `?focus=frontend`
  - the combined deep link with Kafka shows the empty state
  - the two "All" controls are independent
  - garbage focus shows everything
  - mobile has no horizontal scroll
- Commit `feat: frontend/fullstack badges and focus switch on projects`.
