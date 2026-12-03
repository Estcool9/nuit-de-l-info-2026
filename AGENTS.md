# Repository rules

Read this file before changing code.

## Purpose

This repository is the main Nuit de l'Info 2026 workspace. It contains several projects and partner challenge modules. DEMAIN is a sub-project, not the root application.

## Read before work

- docs/ARCHITECTURE.md
- docs/AI-WORKFLOW.md
- docs/QUALITY.md
- the README and AGENTS.md in the project folder you are changing
- docs/TPS-CHALLENGE.md before touching CI or Toyota-related files

Original source files are linked in the root README and docs/NEXTCLOUD.md. If you cannot access Nextcloud, use the summaries committed in projects/nuit-de-l-info/brief/.

## Git rules

- Never commit directly to main.
- Use one branch per task.
- Open a pull request for every change.
- Keep pull requests small and limited to one outcome.
- Do not force-push shared branches.
- Do not edit files outside your assigned folder.
- Do not create empty commits or artificial changes to increase the commit count.
- Use meaningful, regular commits. The Toyota challenge scores the quality of the delivery and the work pattern, not commit spam.

## Ownership

- src/ and packages/: shared platform. Change only when the task owns platform work.
- projects/nuit-de-l-info/challenges/<id>/: one independent challenge.
- projects/nuit-de-l-info/integrations/<id>/: one technical adapter.
- projects/demain/: the DEMAIN experience only.
- docs/: platform-level documentation.
- .github/workflows/: shared CI and the Toyota workflow. Coordinate before editing.
- projects/registry.json and the challenge catalogue are shared files. The maintainer updates them after module work is ready.

Do not let two agents work in the same folder at the same time.

## Module rules

- Each challenge must have its own folder, README, metadata and tests.
- A challenge module must not import another challenge's internal code.
- Shared code belongs in packages/ or a documented integration adapter.
- Optional services must not break the core website when unavailable.
- Use stable types and explicit interfaces between modules.
- Keep styles scoped to the module root.
- A module is not complete until it has a working route, acceptance tests and integration notes.

## Quality rules

- Use strict TypeScript.
- Keep dependencies small and justified.
- Add tests for behaviour, not only rendering snapshots.
- Keep line coverage at or above 60%; aim higher for core logic.
- Run lint, tests with coverage and production build before opening a PR.
- Fix high and critical dependency vulnerabilities.
- Do not add Sonar exclusions to hide uncovered code.
- Keep the Toyota-generated workflow untouched after registration.

## Security and privacy

- Never add tokens, passwords, private IPs, Coolify IDs or server details to this public repository.
- Do not ask contributors for deployment credentials.
- No tracking or personal data collection without a documented legal basis.
- No unsafe scanning or exploitation in cybersecurity game modules.
- Check every third-party asset license before adding it.

## Writing

- Keep documentation short, factual and in English.
- Use French for visitor-facing text unless the module brief says otherwise.
- Do not describe a feature as complete until it is implemented and tested.
- Label simulated data and fictional future events clearly.
- Link claims to primary sources.

## Deployment

The maintainer owns Coolify and production access. Contributors only need GitHub. A successful pull request is the delivery boundary for an agent.
