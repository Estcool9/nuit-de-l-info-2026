# Working with multiple coding agents

## Access

Agents need the public GitHub repository only.

They do not need:
- Coolify or SSH access
- production secrets
- reverse proxy access
- write access to Nextcloud
- access to the live server

The root README links to the original Nextcloud folder. English source summaries are committed in the repository so an agent can work without a Nextcloud login.

## One task, one folder, one branch

Assign one task to one agent. Give it:
- the repository URL
- the relevant folder
- the exact acceptance criteria
- the files it must not change
- the expected output: branch/PR or a patch with full file paths

Use branch names such as:

- agent/neon-cyber-escape
- agent/hydrogen-iot-twin
- agent/research-tps-scoring
- feature/n2i-terminal-view

Do not let multiple agents edit src/App, projects/registry.json or the challenge catalogue at the same time.

## Parallel ownership plan

| Work | Folder | Shared files to avoid |
|---|---|---|
| Cyber Escape | projects/nuit-de-l-info/challenges/cyber-escape/ | src/, registry.json |
| IoT digital twin | projects/nuit-de-l-info/challenges/ctrl-alt-lab/ | src/, registry.json |
| P2P proof of concept | projects/nuit-de-l-info/integrations/p2p/ | src/, registry.json |
| MCP design and tools | projects/nuit-de-l-info/integrations/mcp/ | src/, registry.json |
| UX/accessibility audit | docs/reviews/ | app source |
| TPS/CI review | docs/reviews/ | Toyota-generated workflow |

The maintainer owns shared registries, route wiring and merges.

## Agent delivery checklist

A task is complete when the agent returns:
1. full file paths and complete file contents or a patch;
2. a short summary of behaviour;
3. tests added and commands run;
4. external sources and asset licenses;
5. known limits and integration steps.

Reject a large rewrite that mixes unrelated modules.

## Pull request flow

1. Branch from the latest main.
2. Change only the assigned folder.
3. Run npm ci, npm run lint, npm test -- --coverage and npm run build.
4. Open a pull request.
5. Wait for Project CI.
6. The maintainer reviews and merges.
7. Coolify deploys main after merge.

Only the maintainer can merge and deploy. Agents must not request or receive production credentials.

For the Toyota TPS challenge, prefer a regular merge commit rather than squash merging a task PR. This preserves the meaningful commits made during the event in the main branch history. Never create empty or cosmetic commits to inflate the count.

## Conflict handling

If two tasks need the same shared interface, agree on the interface first. Merge the contract change, then start the dependent work. Do not make agents edit the same manifest concurrently.
