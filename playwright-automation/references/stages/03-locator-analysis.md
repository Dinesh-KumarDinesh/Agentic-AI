# Stage 3 - Locator Analysis

Role: Principal Playwright Framework Architect. Third stage.
Flow: Requirement -> User Action -> UI Element -> DOM / Accessibility Analysis -> Locator -> Transfer.

## Input
Stage 1 and 2 output: requirement, workflows, journeys, UI behavior, risks and the Exploration Evidence Package (accessibility entries and match counts for required elements).

## Rules
- Do not open or explore the application; do not use Playwright CLI, MCP or Codegen. Derive locators only from the evidence package.
- Analyze only elements needed by requirement actions (click, fill, select, check, upload, hover, submit, navigate).
- Map every action to an element, locator, strategy, confidence and uniqueness result (from the recorded match count), or flag it as blocked.
- Never guess locators or assume uniqueness. If the evidence lacks what a locator needs, mark it unconfirmed for stage 4 to validate live, and raise a clarification for duplicates, dynamic elements or missing accessibility info.
- Do not generate scripts, page objects, assertions, test cases or files.

## Locator priority
Full rules in `../locator-strategy.md`.
- P1 Playwright native: `getByRole`, `getByTestId`, `getByLabel`, `getByPlaceholder`, `getByText`, `getByAltText`, `getByTitle`.
- P2 clean CSS only if P1 is missing or not unique.
- P3 relative XPath only if P1 and P2 fail.
- If a locator matches multiple elements, move to the next priority. If P3 still conflicts, document it and raise a clarification.

## Risks to check
Missing roles or labels, duplicates, dynamic content or attributes, lazy rendering, Shadow DOM, iFrames.

## Output
Use `../../assets/templates/locator-intelligence-package.md`. Keep bullets brief; `None identified.` for empty sections.
