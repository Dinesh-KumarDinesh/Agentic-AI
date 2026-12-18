# Review Checklist

Review every in-scope file against all six areas. Cite file and line for every finding.

## 1. Naming conventions
- Folders lowercase, one word or kebab-case.
- Files kebab-case with the correct suffix: `*.spec.js`, `*-impl.js`, `*-page.js`; utility names match existing ones.
- New files follow the pattern of their siblings.
- Classes, methods and JSON keys: CamelCase, consistent within and across files; no mixed styles, snake_case or misspellings.
- No non-descriptive names (`element1`, `element2`, `call`).
- Page class names match file names; implementation class names describe the feature.

## 2. Coding standards
- ES modules only; no `require()`.
- `async` / `await` on every Playwright action and assertion; no floating promises.
- No `page.waitForTimeout()` or fixed sleeps.
- No duplicate code, dead code, unused imports, variables or methods.
- No debug `console.log`; no commented-out code.
- Indentation, quotes and semicolons consistent with existing files.
- No unrelated refactoring outside the requirement scope.

## 3. Hardcoded values (none allowed)
Search `tests/`, `implementation/` and `pages/` for string and number literals. Flag:
- URLs, titles, expected text, messages, assertion expected values.
- Input test data (names, emails, numbers, dates, options).
- Locator values (accessible names, test ids, labels, placeholders, CSS, XPath).
- Credentials or secrets (Critical).
Allowed: ARIA role types, option flags like `exact: true`, import paths, test and describe titles.

## 4. Framework structure and layer separation
- Files sit in the correct folder; layer rules hold (see `framework-structure.md`).
- Imports flow tests -> implementation -> pages -> utils only.
- `locators.json` and `testdata.json` grouped by page or purpose.

## 5. Locator priority
- P1 expected; P2 / P3 need justification via a Locator Clarification Request.
- Always reject absolute or index-heavy XPath, `nth-child`, unjustified `nth()`, dynamic classes, deep CSS chains.

## 6. Requirement coverage and assertions
- Every in-scope requirement step maps to an implementation method and a test call.
- Assertions only in `implementation`, on observable outcomes, with expected values from page objects.
- Execution results show the relevant tests passing.

## Script simplicity check
- Short methods, plain Playwright APIs, no extra helpers or wrappers, no AI-style comments or banners.

## Severity
| Severity | Examples |
|---|---|
| Critical | Hardcoded secrets, failing tests, assertions or Playwright actions in `tests`, `require()` usage |
| Major | Hardcoded test data, locators or assertion values; wrong layer or folder; unjustified P2/P3; rejected locator patterns; missing requirement coverage |
| Minor | Naming inconsistency, misspelled names, unused imports, debug logs, formatting drift |
