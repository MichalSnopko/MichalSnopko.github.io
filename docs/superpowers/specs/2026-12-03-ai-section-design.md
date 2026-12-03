# AI section: tools row + Prague workshop

Status: approved (Michal picked option A in the mockup, 2026-12-03).

- **Why:** the right-hand column ("Experimenting": Ollama + Spring AI) felt useless. Michal
  cannot present that work yet, and the column split the section in half.
- **Approaches:**
  - **A:** the four tools in one row, with the workshop as a full-width band below. Chosen.
  - **B:** the tools in a 2×2 grid, with a workshop card on the right.
- **Design:**
  - The four tool cards (real logos) use `sm:grid-cols-2 lg:grid-cols-4`.
  - Below them is a band with an accent border, a gradient graduation-cap icon and the workshop sentence, which now says it was in Prague.
  - The intro sentence no longer mentions local models.
  - `aiExperiments`, `aiExperimentTech` and the `ai.experimenting` UI string are removed. The `ollama` and `spring-ai` entries stay in the tech registry.
