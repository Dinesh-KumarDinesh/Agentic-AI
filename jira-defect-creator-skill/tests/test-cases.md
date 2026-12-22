# Acceptance scenarios
1. "Create a Jira bug for login 500" triggers the skill and asks for project if unknown.
2. "What is a Jira bug?" must not create an issue.
3. Missing expected result triggers clarification; no fabricated result.
4. Similar existing issue triggers duplicate review.
5. Invalid custom field triggers metadata lookup, not guessed values.
6. User declines final approval: no mutation.
7. Jira MCP unavailable: browser fallback only if authorized; otherwise draft only.
8. Create timeout: check whether issue exists before retry.
9. Successful creation: retrieve by key and verify summary, project and issue type.
10. Secret in console log: redact before Jira submission.
