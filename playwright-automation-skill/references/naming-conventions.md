# Naming Conventions

| Item | Convention | Example |
|---|---|---|
| Folders | lowercase, one word or kebab-case | `tests`, `implementation`, `pages`, `utils` |
| Spec files | kebab-case + `.spec.js` | `standard.spec.js` |
| Implementation files | kebab-case + `-impl.js` | `standard-impl.js` |
| Page files | kebab-case + `-page.js` | `home-page.js`, `create-page.js` |
| Utility files | match existing names | `testdata.json`, `locators.json`, `common.js` |
| Classes | CamelCase; page class matches its file name | `HomePage` in `home-page.js` |
| Implementation class | describes the feature | `StandardImpl` |
| Methods | CamelCase, verb first, descriptive | `LaunchURL`, `Login`, `CreateAccount` |
| JSON keys | CamelCase, same style across both JSON files | `HomePageLocators`, `LoginButton` |
| Page object properties | CamelCase, same spelling as the JSON key | `this.LoginButton = HomePageLocators.LoginButton` |
| Variables | descriptive | `standard`, `homePage` |

## Consistency rules
- Every new file follows the pattern of its siblings. Flag any mix (`CreateAccountPage.js` next to `home-page.js`).
- One casing style within and across files. Flag `Loginbutton` vs `LoginButton`, snake_case, `Create_Account`.
- Check spelling of names and keys. Misspellings (for example `Retriement`, `Producation`) are review findings.
- No non-descriptive names: `element1`, `element2`, `call`, `temp`, `data2`.
- Implementation class names describe the feature; page class names match their file names.
- Follow existing repository conventions if they differ, and report the mapping.
