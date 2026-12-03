# Nuit de l'Info 2026

A public, multi-project workspace for the Nuit de l'Info 2026. The repository holds the event brief, partner challenge work, shared web platform and independent subject projects.

**The event workspace is the main project. DEMAIN is one optional experience module, not the repository's purpose.**

## Links

- Live site: https://nuit-info.est1.dev
- GitHub repository: https://github.com/Estcool9/nuit-de-l-info-2026
- Official event: https://www.nuitdelinfo.com/
- Official 2026 challenge list: https://www.nuitdelinfo.com/defis
- Original briefs and working files: [Nextcloud folder](https://nextcloud.est1.dev/apps/files/files/346656?dir=/Projet%20Perso/Nuit%20de%20l%27info)

## Projects

| Project | Purpose | Status |
|---|---|---|
| Nuit de l'Info 2026 | Event brief, challenge catalogue and partner integrations | Active |
| DEMAIN | A cinematic future-building experience | Prototype |
| New subjects | Separate project folders can be added without changing existing modules | Open |

See the project registry in projects/registry.json and the [deployment guide](docs/DEPLOYMENT.md).

## Start here

1. Read AGENTS.md.
2. Read docs/ARCHITECTURE.md.
3. Read docs/CONTRIBUTING.md and docs/AI-WORKFLOW.md before creating a branch.
4. For the Toyota challenge, read docs/TPS-CHALLENGE.md before registering or editing any workflow.
5. For Nuit de l'Info work, read projects/nuit-de-l-info/README.md and projects/nuit-de-l-info/AGENTS.md.

## Development

Requirements: Node.js 24 and npm.

~~~bash
npm ci
npm run dev
npm run lint
npm test -- --coverage
npm run build
~~~

The exact commands and current quality thresholds are documented in docs/QUALITY.md.

## How work is delivered

- Every task gets its own branch and pull request.
- Contributors work only in the folder assigned to them.
- GitHub Actions checks every pull request.
- The maintainer merges approved changes to main.
- Coolify deploys main. Contributors do not need Coolify, SSH or server access.

## Source material

The original subject PDF, warm-up brief and previous-year examples remain in Nextcloud. This repository contains short English summaries so public coding agents can start without access to the private Nextcloud account.

If an original PDF conflicts with a repository summary, the PDF is the source of truth. Update the summary through a pull request.

## Project structure

~~~text
.
├── src/                         # Shared web application
├── projects/
│   ├── registry.json            # Project index
│   ├── nuit-de-l-info/           # Main event project
│   │   ├── brief/                # English summaries of source material
│   │   ├── challenges/            # Independent partner challenge modules
│   │   └── integrations/          # Shared adapters: MCP, P2P, terminal, privacy
│   └── demain/                  # Optional standalone experience
├── packages/                    # Shared UI and contracts
├── docs/                        # Platform and delivery documentation
├── tests/                       # Platform-level tests
└── .github/                     # Pull request templates and CI
~~~

## Quality and eligibility

The Toyota TPS challenge has strict rules. Its registration bot generates a team-specific workflow file. That file must be copied exactly as returned and must never be edited. The full process, scoring and known workflow constraints are in docs/TPS-CHALLENGE.md.

Do not claim Toyota eligibility until the repository is public, the team is registered, the exact generated workflow is present, the SonarCloud token is configured and the required branch rules are in place.

## Documentation language

Repository and agent documentation is written in plain English. The visitor-facing application is French unless a challenge requires another language.

## License

MIT for original code and documentation in this repository. Third-party assets and challenge materials retain their own licenses and attribution requirements.
