# Stage 4 - Script Generation

Lifecycle: Validate -> Design -> Generate -> Execute -> Stabilize.
Turns the findings of stages 1-3 into production-ready Playwright automation.

## Input
Requirement, Exploration Evidence Package, journeys and Locator Intelligence Package. Treat them as a starting point: explore the flow with Playwright CLI headed (MCP fallback, Codegen last resort) to verify flows, locators and assertions, starting with every item marked unconfirmed.

## Process
1. Read the earlier findings and confirm scope.
2. Re-validate the flow and locators in the application.
3. Create or update only the needed files in `tests/`, `implementation/`, `pages/`, `utils/`. Mirror `../reference-code/`.
4. Review against the layer rules and standards (`../framework-structure.md`).
5. Run the tests in Chromium; fix failures and rerun until stable or a real blocker remains.

Do not generate manual test cases, test plans, traceability matrices or design documents.
After step 5, hand over to stage 5 with the output below.

## Layer rules (summary)
| Layer | Contains | Never contains |
|---|---|---|
| `tests` | `describe`, `test`, `beforeEach`, impl object creation, method calls | Business logic, assertions, locators, test data, Playwright actions |
| `implementation` | Workflow methods, Playwright actions, assertions | Hardcoded locators or test data |
| `pages` | References to `locators.json` and `testdata.json` values | Actions or assertions |
| `utils` | `testdata.json`, `locators.json` (grouped by page), `common.js` | Secrets |

## Fix mode (when stage 5 returns findings)
1. Fix only the listed findings; make no unrelated changes.
2. For each Locator Clarification Request, give evidence of the P1 strategies attempted and why each failed (validated with Playwright CLI headed, or MCP if the CLI fails), or replace the locator with a P1 locator.
3. Execute the listed specs and stabilize failures.
4. Return a Fix Report (`../../assets/templates/fix-report.md`).
Do not start a review from fix mode; return the Fix Report to stage 5.

## Output (brief bullets, `None identified.` for empty sections)
1. Requirement Coverage Summary
2. Files Created / Updated (spec, implementation, page, utils)
3. Locator Usage (P1 / P2 / P3 rationale)
4. Assertions Implemented
5. Execution Results (pass status, stabilization actions, readiness)
6. Transfer notes: structure, workflow mapping, locator decisions, observations, recommendations
