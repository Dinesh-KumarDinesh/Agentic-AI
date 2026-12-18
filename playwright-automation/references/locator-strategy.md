# Locator Strategy

## P1 - Playwright native (expected)
In this order: `getByRole()`, `getByTestId()`, `getByLabel()`, `getByPlaceholder()`, `getByText()`, `getByAltText()`, `getByTitle()`.

## P2 - Clean CSS (needs justification)
Only if P1 is missing or not unique: `#id`, `[name='value']`, `[data-testid='value']`, stable class, `parent > child`.

## P3 - Relative XPath (needs justification)
Only if P1 and P2 fail: attributes, axes (`ancestor`, `descendant`, `following`, `preceding`, `parent`, `child`), `contains()`, `starts-with()`.
Example: `//label[text()='Email']/following::input[1]`

## Always reject
Absolute XPath, index-heavy XPath, `nth-child`, `nth()` without justification, dynamic or generated classes, deep CSS chains.

## Rules
- If a locator matches multiple elements, move to the next priority. If P3 still conflicts, document it and raise a clarification.
- Never guess uniqueness; use the match count from the Exploration Evidence Package or validate live in stage 4.
- Each P2 / P3 locator needs evidence: which P1 strategies were tried and why each failed (missing role or label, not unique, dynamic).
- The reviewer raises a Locator Clarification Request for every P2 / P3; accept only with evidence consistent with the Locator Intelligence Package, otherwise require a P1 replacement.

## Special cases
| Case | Approach |
|---|---|
| Duplicate role and name | Narrow with `exact: true`, scope to a container, or move to the next priority |
| iFrames | `page.frameLocator(...)`; note it in the evidence package |
| Shadow DOM | Playwright CSS pierces open shadow roots; note it in the evidence package |
| New tab or popup | Record the popup URL in the evidence package; wait for the popup event in implementation |
| Lazy rendering | Rely on auto-waiting and web-first assertions; never `waitForTimeout` |

## Where values live
Accessible names and selector strings live in `utils/locators.json`, grouped by page. See `framework-structure.md`.
