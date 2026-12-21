# Jira Defect Creator for VS Code Copilot Agent Mode

## Install
Copy the entire `jira-defect-creator` folder into your repository at `.github/skills/jira-defect-creator/`. Do not place the whole ZIP inside `.github/skills`.

Copy `config-examples/mcp.json` to the repository's `.vscode/mcp.json` (merge with existing server configuration). This config is an example, not a bundled live connection.

Configure and authenticate Atlassian MCP (recommended). Chrome DevTools MCP is an optional browser fallback. Confirm enterprise security policy before connecting external MCP servers.

Open Copilot Chat in Agent Mode and ask: `Create a Jira defect for a login failure`. Copilot should read the skill, discover available MCP tools, collect missing details, check duplicates, present a draft for approval, create, and verify.

## Prerequisites
VS Code with GitHub Copilot Agent Skills support; authenticated Jira access with permission to create issues; working MCP connection; Python 3 for optional local validation.

## Test locally
`python scripts/validate_defect.py assets/example-defect.json`

## Safety
This ZIP contains no Jira credentials, project-specific custom-field IDs or active integrations. Actual creation requires an authorized, connected MCP server. Test first in a non-production Jira project.

## References
- https://code.visualstudio.com/docs/agent-customization/agent-skills
- https://developer.atlassian.com/cloud/rovo-mcp/guides/getting-started/
- https://github.com/ChromeDevTools/chrome-devtools-mcp
