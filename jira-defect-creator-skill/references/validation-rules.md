# Validation rules
1. Trim strings and reject empty required fields.
2. Reproduction steps must be a nonempty list of nonempty strings.
3. Treat `unknown` or `not provided` as missing if the Jira project requires the value.
4. Search for duplicates before mutation; show candidates with links.
5. Present final draft for approval; verify approval before submitting.
6. If create returns an error or times out, search for an issue matching the exact summary and recent creation context before retrying.
7. Never include secrets, session cookies or credentials in Jira description or screenshots.
