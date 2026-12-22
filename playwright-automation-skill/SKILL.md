---
name: playwright-automation-skill
description: Enterprise Playwright (JavaScript, ES modules) automation workflow for requirements, user stories, enhancements, defects and change requests. Runs five stages - requirement analysis with headed Playwright CLI exploration, application journey analysis, locator analysis (P1, P2, P3 priority), script generation in the tests / implementation / pages / utils framework, and a read-only review-fix loop. Use this skill whenever the user posts a requirement or automation ask, or mentions Playwright scripts, page objects, locators, test data, framework standards, reviewing or stabilizing Playwright tests, even if they do not say "skill".
---

# Playwright Automation

Turns a posted requirement into simple, reviewed, passing Playwright scripts in the team framework.
Read `references/instructions.md` first - it holds the rules that apply to every stage (scope, simplicity, browser, exploration tool).

## When to use
- A requirement, user story, enhancement, defect, change request or automation ask is posted.
- Existing Playwright scripts need to be reviewed, stabilized or extended for a stated requirement.

## When NOT to use
- Manual test cases, test plans, traceability matrices or design documents (this skill never produces them).
- API-only, performance or load testing.
- Selenium, Cypress or other frameworks unless the user asks to migrate.
- Applications the user is not authorized to test.

## Framework (hybrid: Page Object + data driven + implementation layer)
```
tests/            *.spec.js     execution entry only
implementation/   *-impl.js     business logic, Playwright actions, assertions
pages/            *-page.js     bridge to locators.json and testdata.json values
utils/            testdata.json, locators.json, common.js
```
Imports flow one way: tests -> implementation -> pages -> utils.
If the project already has an equivalent documented structure, keep it and report the mapping.
Details: `references/framework-structure.md`.

## Standards (short form)
- ES modules only (`import` / `export`), never `require()`.
- CamelCase for classes, methods and JSON keys; kebab-case file names with layer suffix.
- No hardcoded URLs, titles, expected text, test data, credentials or locator values in `tests`, `implementation` or `pages`.
- Secrets only from environment variables.
- Locators: P1 Playwright native > P2 clean CSS > P3 relative XPath. No `nth-child`, dynamic classes, absolute or index-heavy XPath.
- Assertions only in `implementation`, on observable outcomes, with expected values from page objects.
- No duplicate code, unused methods, `waitForTimeout`, debug logs, or unrelated refactoring.
Full rules: `references/naming-conventions.md`, `references/locator-strategy.md`, `references/assertion-guidelines.md`.

## Workflow (do not skip a stage)

| # | Stage | Explores the app? | Guide |
|---|---|---|---|
| 1 | Requirement Analysis | Yes - the only exploration for stages 1-3 | `references/stages/01-requirement-analysis.md` |
| 2 | Application Exploration | No - works from the evidence package | `references/stages/02-application-exploration.md` |
| 3 | Locator Analysis | No - works from the evidence package | `references/stages/03-locator-analysis.md` |
| 4 | Script Generation | Yes - validates live | `references/stages/04-script-generation.md` |
| 5 | Review (read-only) and fix loop | No | `references/stages/05-review.md` |

- Read the stage guide before starting that stage.
- Do not create files before stages 1-3 are finished, unless the user asks for a diagnostic probe.
- Pass findings forward in the conversation only. No memory files, no secrets.
- Stage outputs use the templates in `assets/templates/`.

```
Requirement -> 1 Analyze+Explore -> 2 Journeys -> 3 Locators -> 4 Generate+Execute
                                                                     |
                                              5 Review --findings--> Fix (max 3 cycles)
                                                 |pass
                                              Handoff summary
```

## Review loop (summary)
- First review clean and tests passing: PASS, stop. Do not loop to re-confirm.
- Findings: fix only those, execute, re-review. Maximum 3 fix cycles, then escalate open findings to the user.
- Details and severity table: `references/stages/05-review.md`, `references/review-checklist.md`.

## Done when
- [ ] Requirement understood and scoped flow explored
- [ ] Locators validated as unique
- [ ] Structure, naming, data separation and assertion placement follow the standards
- [ ] Scripts are simple and readable; every required scenario and assertion is present
- [ ] No secrets in code, fixtures, logs or output
- [ ] Tests executed in Chromium and passing (or blockers reported)
- [ ] Review verdict PASS / PASS WITH ADVISORIES (or escalated after 3 cycles)
- [ ] Handoff summary delivered (`assets/templates/handoff-summary.md`)

## Reference map
| File | Read when |
|---|---|
| `references/instructions.md` | Always, first |
| `references/framework-structure.md` | Before generating or reviewing files |
| `references/naming-conventions.md` | Before naming anything |
| `references/locator-strategy.md` | Stage 3, 4, 5 |
| `references/assertion-guidelines.md` | Stage 4, 5 |
| `references/playwright-cli-and-mcp.md` | Any time the app is explored or tests are run |
| `references/review-checklist.md` | Stage 5 |
| `references/reference-code/` | Stage 4 - mirror these patterns |
| `assets/templates/` | Producing stage outputs |
| `assets/examples/` | Seeing a sample prompt and handoff |
| `scripts/` | Scaffolding folders, optional Allure report |
