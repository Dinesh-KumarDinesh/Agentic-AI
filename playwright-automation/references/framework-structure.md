# Framework Structure

Hybrid framework: Page Object Model + data driven (JSON test data and locator repositories) + implementation (business keyword) layer.

## Folder structure
```
project-root/
├── package.json              # "type": "module"
├── playwright.config.js
├── tests/                    *.spec.js    execution entry only
├── implementation/           *-impl.js    business logic, Playwright actions, assertions
├── pages/                    *-page.js    bridge to locators.json and testdata.json values
└── utils/
    ├── testdata.json         URLs, titles, expected text, inputs
    ├── locators.json         locator values grouped by page
    └── common.js             shared helpers (only if needed)
```
If the repository has a documented equivalent structure, keep it and report the mapping.

## Dependency direction
```
tests/*.spec.js -> implementation/*-impl.js -> pages/*-page.js -> utils/testdata.json
                                                              -> utils/locators.json
                   implementation -.-> utils/common.js
```
No imports in the other direction.

## Layer rules
| Layer | Contains | Never contains |
|---|---|---|
| `tests` | `describe`, `test`, `beforeEach`, impl object creation, method calls | Business logic, assertions, locators, test data, Playwright actions |
| `implementation` | Workflow methods, Playwright actions, assertions | Hardcoded locators or test data |
| `pages` | References to `locators.json` and `testdata.json` values | Actions or assertions |
| `utils` | `testdata.json` (URLs, titles, expected text, inputs), `locators.json` (grouped by page), `common.js` (shared helpers) | Secrets |

## How a locator is stored
- P1 locators: the accessible name, label, placeholder or text goes in `locators.json`; the role method stays in `implementation`.
  `this.page.getByRole('link', { name: this.loginPage.LoginButton, exact: true })`
- P2 / P3 locators: the CSS or XPath string goes in `locators.json` under a key ending in `Css` or `XPath`. Justification lives in the Locator Intelligence Package, not in a code comment.
- Allowed literals in code: ARIA role types (`'link'`, `'button'`), option flags (`exact: true`), import paths, test and describe titles.

## Flow of a test
1. Spec creates the implementation object and calls workflow methods.
2. Implementation performs Playwright actions using values from page objects.
3. Implementation asserts observable outcomes (URL, title, visible text, state) with expected values from page objects.
4. Page objects read values from `locators.json` and `testdata.json`.

## Secrets
Credentials and secrets come from environment variables, never from source, JSON, fixtures or logs.
