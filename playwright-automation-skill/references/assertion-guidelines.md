# Assertion Guidelines

- Assertions live only in `implementation` and check observable outcomes: URL, title, visible text, state.
- Expected values come from page objects (which read `testdata.json`); no literals in assertions.
- Use web-first assertions that auto-retry: `await expect(this.page).toHaveURL(...)`, `toHaveTitle`, `toBeVisible`, `toHaveText`, `toContainText`, `toHaveValue`, `toBeEnabled`, `toHaveCount`.
- `await` every assertion. No floating promises.
- Every required scenario ends with at least one meaningful assertion on the business outcome, not only "page loaded".
- Negative flows assert the error or validation message and that the user stays on the page.
- Avoid assertions on volatile data (timestamps, generated ids); assert a pattern instead.
- No `waitForTimeout` or fixed sleeps before assertions.
- No assertions in `tests` or `pages`.

## What to check per scenario type
| Scenario | Typical assertions |
|---|---|
| Navigation | `toHaveURL`, `toHaveTitle` |
| Form submit success | Confirmation text, resulting URL or title |
| Validation error | Message text visible, URL unchanged |
| List or table | `toHaveCount`, expected row text |
| State change | `toBeEnabled`, `toBeDisabled`, `toBeChecked` |
