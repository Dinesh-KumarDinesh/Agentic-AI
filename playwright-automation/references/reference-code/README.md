# Reference Code

Illustrative sample based on the working Standard Insurance design (data is not real).
Layers: `tests` -> `implementation` -> `pages` -> `utils`. Mirror these patterns; replace names, URLs and values with the real application.

| File | Layer | Pattern shown |
|---|---|---|
| `package.json` | root | `"type": "module"` for ES modules |
| `playwright.config.js` | root | Chromium only, HTML reporter, trace on failure |
| `tests/standard.spec.js` | tests | `describe`, `beforeEach`, one test per scenario, impl calls only |
| `implementation/standard-impl.js` | implementation | Workflow methods, Playwright actions, assertions |
| `pages/home-page.js` `login-page.js` `create-page.js` | pages | Bridge to JSON values, no actions |
| `utils/testdata.json` | utils | URLs, titles, expected text |
| `utils/locators.json` | utils | Accessible names grouped by page |
| `utils/common.js` | utils | Shared helper (environment variable reader) |

Notes
- JSON values are imported by name (`import { VerifyURL } from '../utils/testdata.json'`) as in the working project. If your Node or Playwright version rejects this, use the import attribute form `import data from '../utils/testdata.json' with { type: 'json' }` consistently in every page file.
- Credentials are never in JSON. Use `GetEnvVariable('APP_PASSWORD')` from `common.js` when a scenario needs them.
