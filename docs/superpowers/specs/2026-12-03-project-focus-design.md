# Project focus: frontend vs fullstack

Status: approved by Michal on 2026-12-03 ("tak potom oboje"). He wants both the badges and the switch.

- **Why:** recruiters should see at once which projects were mainly frontend and which were fullstack.
- **Data:** every project gets a required `focus: 'frontend' | 'fullstack' | 'backend'`.
  - Frontend: ms-uikit, DacoSiDe, EduQ, DocuArt, CIP, Digital Coalition, Central Economic System of Social Security, Attendance.
  - Fullstack: HomeTogether, Banking Platform, Pyjamas Academy, Military Social Security, Business Register Demo, Register of Guaranteed Conversion, Healthcare portal.
  - Backend: Personal Data Management.
- **Badge:** a small pill on every project card and every "More" row, marked `data-focus-badge`.
  - Frontend uses the indigo tag style.
  - Fullstack uses an indigo→pink gradient border with heading-colour text. Gradient text was dropped for contrast (review ruling).
  - Backend is neutral.
  - The label is localized.
- **Update (same day):** Michal decided to keep only the badges for now, so the switch below is **not built**. It is kept here for a possible later iteration.
- **Switch (deferred):** a segmented control `All · Frontend · Fullstack` above the tech chips, in `role="group"`.
  - Buttons use `aria-pressed`.
  - The selection is stored in the URL as `?focus=frontend|fullstack` and combines with `?tech=` as an AND.
  - "All" clears only the focus. The tech "All" chip clears only the tech.
  - Backend projects show only under "All".
  - Without JS everything stays visible, the same as the tech filter.
- **Approaches:**
  - Badges only. Rejected: it gives no fast filtering.
  - Folding focus into the tech chips. Rejected: it mixes two dimensions.
  - Chosen: a separate segmented control that combines with the tech filter.
