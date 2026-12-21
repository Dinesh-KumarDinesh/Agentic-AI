# Browser fallback
1. Identify the authenticated Jira browser tab and confirm the site/project.
2. Use Chrome DevTools MCP snapshots/inspection to locate the Create button and form controls; do not rely on brittle guessed selectors.
3. Retrieve issue type and required fields from the visible form. Populate only user-provided/approved values.
4. Show draft and get explicit user approval before clicking Create.
5. Submit once, wait for confirmation, capture the issue key and URL.
6. Navigate to the issue to verify. If response is ambiguous, search for the issue before any retry.
7. Do not copy authentication tokens, private browser data or unrelated tabs into Jira.
