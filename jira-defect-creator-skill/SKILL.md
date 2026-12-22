---
name: jira-defect-creator-skill
description: create jira bug reports and defects when a user asks to create a jira defect, raise an issue, file a bug, or log a defect. use connected jira mcp first and chrome devtools mcp only as an authorized fallback; validate, check duplicates, confirm, create and verify.
---
# Jira defect creator

1. Parse the request into project, summary, reproduction steps, expected/actual results, environment, evidence and optional priority/severity. Do not invent facts. If the user only asks a question about Jira, do not create an issue.
2. Read `references/defect-standards.md`, `references/jira-fields.md` and `references/validation-rules.md`. Load `assets/defect-template.md` for formatting. Validate JSON with `scripts/validate_defect.py` when execution is available.
3. Read `references/mcp-tool-selection.md`. Prefer authenticated Jira MCP. Discover the actual available tool names and input schemas; never assume a tool name. Retrieve available projects, issue types, required custom fields and allowed values. Ask for missing required details. Never invent a project key, priority, assignee or environment.
4. Search existing issues for similar summary, error, module and reproduction. If likely duplicates exist, show links and ask whether to proceed. Do not automatically create duplicates.
5. Show the proposed issue fields and ask for explicit approval before submission. An initial request to create is not approval to bypass this review step.
6. Create exactly once with Jira MCP. If unavailable, consult `references/browser-workflow.md` and use Chrome DevTools MCP only with authorized, authenticated Jira browser access. Do not use browser fallback to bypass permission failures. Never blindly retry after timeout; first search for a potentially created issue.
7. Read the created issue back by key or URL, verify project, issue type and summary. Return real issue key, URL and status. If verification fails, report uncertain state rather than claiming success.
8. Never expose secrets, access tokens, sensitive logs or personal data. Redact attachments when necessary. Never fabricate screenshots, console logs or Jira results.

For test scenarios, consult `tests/test-cases.md`. For end-user setup, consult `README.md`.
