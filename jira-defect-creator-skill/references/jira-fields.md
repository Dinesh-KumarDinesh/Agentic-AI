# Jira field mapping
Discover project and create metadata live. Jira project configurations differ.
- Required locally: projectKey, summary, description, stepsToReproduce, expectedResult, actualResult.
- Issue type: use `Bug` only if available; otherwise ask the user to select a supported issue type.
- Conditionally required by Jira: component, versions, priority, environment, custom fields, team, sprint or other configured fields.
- Map human-readable names to IDs using MCP metadata. Do not guess field IDs or allowed values.
- Jira's returned issue key and URL are authoritative; never construct a success response from an assumed key.
