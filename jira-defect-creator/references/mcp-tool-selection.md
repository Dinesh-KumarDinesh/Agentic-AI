# MCP routing
## Jira MCP (preferred)
Use an authenticated Atlassian/Jira MCP connection to discover projects, create metadata, search issues, create an issue and retrieve it. Inspect actual available tool schemas at runtime. Avoid invented function names.
## Chrome DevTools MCP (fallback)
Use only if Jira MCP is unavailable and browser access is authorized. Read `references/browser-workflow.md`. Do not bypass authorization, CAPTCHA, SSO or project restrictions.
## No connection
Produce a copy-ready defect draft and explain that creation was not performed.
