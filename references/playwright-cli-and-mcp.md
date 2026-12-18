# Playwright CLI, MCP and Codegen

## Order of tools
1. **Playwright CLI headed (primary)**: follow the project's `.claude/skills/playwright-cli/SKILL.md` if present.
   - `npx playwright-cli open <url> --headed`
   - then `snapshot`, `click`, `fill`, `generate-locator`
2. **Playwright MCP (fallback)**: only when the CLI fails (command not found, browser fails to launch, element unreachable, or repeated errors). State the CLI failure before switching.
3. **Playwright Codegen (last resort)**: only when both CLI and MCP are unavailable. Codegen output is a hint, never shipped as-is.

If the app is unreachable (VPN, SSO, access) with all three, tell the user and stop instead of guessing.

## Exploration loop
1. Open the entry URL headed.
2. Take a snapshot; record role, accessible name, label, placeholder, visible text, test id / id / name, and how many elements share that role and name.
3. Perform the requirement step (click, fill, select) and snapshot again.
4. Record URL, title, dialogs, new tabs or popups (with URL), loading behavior, messages.
5. Mark anything not reachable or not verified as unconfirmed.

## Running tests (Chromium only)
| Command | Purpose |
|---|---|
| `npx playwright test <spec> --project=chromium` | Run a spec (the default way) |
| `npx playwright test -g "<title>" --project=chromium` | Run one test by title |
| `npx playwright test <spec> --project=chromium --headed` | Watch a run |
| `npx playwright test <spec> --project=chromium --debug` | Inspector |
| `npx playwright show-report` | Open the HTML report |
| `npx playwright show-trace <trace.zip>` | Inspect a failed run |

Do not run Firefox or WebKit unless the user explicitly asks.

## Secrets
Never echo secrets from CLI output into chat, files or the evidence package. Use environment variables for credentials.
