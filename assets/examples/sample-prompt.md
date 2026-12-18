# Sample prompt

Attach or load the skill, then write the requirement in plain language:

> Follow the playwright-automation skill.
> Requirement: On https://www.standard.com/ a user can open Log In, reach the login page, then go to Create an account and choose My Retirement Plan > Create an Account.
> Scenarios: Login, CreateAccount, CreateAnAccount.

## Expected flow
1. Requirement analysis with headed Playwright CLI exploration and an Exploration Evidence Package.
2. Journey analysis and a Locator Intelligence Package (P1 locators, match counts).
3. Files in `tests/`, `implementation/`, `pages/`, `utils/` mirroring `references/reference-code/`.
4. Tests executed with `--project=chromium`.
5. Read-only review; PASS on the first review means stop.
6. Handoff summary.
