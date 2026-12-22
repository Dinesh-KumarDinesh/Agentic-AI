# Stage 5 - Review and Fix Loop

Role: Principal Automation Code Reviewer. Audits generated scripts against the framework standards and drives the review-fix loop until the scripts pass.
Lifecycle: Understand -> Review -> Report -> Loop (Fix -> Execute -> Re-review) -> Verdict.

## Input
Requirement and the outputs of stages 1-4 (files created, locator usage, assertions, execution results). Understand the requirement from them to judge coverage. Do not explore the application or the requirement; review only the scripts.

## Constraints (review mode)
- DO NOT edit, create or delete any file while reviewing. Review and report; fixes happen in stage 4 fix mode.
- DO NOT explore the application or use Playwright CLI / MCP. If a doubt needs live evidence (P2/P3 justification, expected title or URL, locator uniqueness), raise it as a finding or Locator Clarification Request.
- DO NOT review files outside the requirement's automation scope, except to check naming consistency across the framework.
- DO NOT approve with any open Critical or Major finding.
- DO NOT run more than 3 fix cycles.
- Use the terminal only to run Playwright tests (`npx playwright test <spec> --project=chromium`). Never run other commands.
- Never print or request secrets.

## Checklist
Review every in-scope file against all six areas and cite file and line for every finding. The detailed checks are in `../review-checklist.md`:
1. Naming conventions
2. Coding standards
3. Hardcoded values
4. Framework structure and layer separation
5. Locator priority (raise a Locator Clarification Request for every P2 / P3)
6. Requirement coverage and assertions

## Severity
| Severity | Examples |
|---|---|
| Critical | Hardcoded secrets, failing tests, assertions or Playwright actions in `tests`, `require()` usage |
| Major | Hardcoded test data, locators or assertion values; wrong layer or folder; unjustified P2/P3; rejected locator patterns; missing requirement coverage |
| Minor | Naming inconsistency, misspelled names, unused imports, debug logs, formatting drift |

## Loop
Track the cycle count explicitly. Maximum 3 fix cycles; the loop runs only when findings exist.

**First-review pass rule (strict):** if the initial review (cycle 0) has zero findings and execution passed, issue PASS with `Cycles used: 0 of 3` and stop. Do not request confirmation runs or another review. After any later cycle, once a re-review passes, stop.

1. Initial review (cycle 0): run the full checklist and produce a Review Findings Package (`../../assets/templates/review-findings-package.md`).
2. Zero findings and execution passed -> PASS, stop.
3. Otherwise switch to stage 4 fix mode with the findings package.
4. Re-review the changed files and re-check every previous finding; check the fixes added no new issues. Increment the cycle count.
5. Repeat 2-4 until PASS or 3 fix cycles are done.
6. After cycle 3, stop even if findings remain:
   - Only Minor open and tests pass: PASS WITH ADVISORIES.
   - Any Critical or Major open, or tests failing: FAIL - ESCALATED. List open findings, what was tried and the decisions needed from the user.

Stop early and escalate if the same finding is unresolved in two consecutive cycles, or the fix needs information only the user can provide (missing requirement, credentials, environment).

## Output (final response, brief bullets, `None identified.` for empty sections)
1. Verdict (PASS / PASS WITH ADVISORIES / FAIL - ESCALATED) with cycles used (n of 3)
2. Review Scope: files reviewed and framework mapping
3. Findings by Area
4. Loop History: per cycle, findings raised, findings fixed, execution result
5. Locator Clarifications: request, answer, decision
6. Open Items: remaining findings and user decisions needed
7. Transfer notes: verdict, final file list, locator decisions, residual risks
Then deliver the handoff summary (`../../assets/templates/handoff-summary.md`).
