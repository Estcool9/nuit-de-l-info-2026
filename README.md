# TPS / 2026 — Build quality into every release

[![Project CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/workflows/project-ci.yml/badge.svg?branch=main)](https://github.com/Estcool9/nuit-de-l-info-2026/actions/workflows/project-ci.yml)
[![CodeQL](https://github.com/Estcool9/nuit-de-l-info-2026/actions/workflows/codeql.yml/badge.svg?branch=main)](https://github.com/Estcool9/nuit-de-l-info-2026/actions/workflows/codeql.yml)

Independent software factory for the Toyota Motor Manufacturing France challenge, Nuit de l'Info 2026. Quality is a property of the production process, not an inspection at the end.

## What we built

**Andon Quality Passport** is an interactive workshop for a museum of human achievements (2006–2046), the national theme. Visitors inspect a sourced historical or explicitly fictional exhibit, validate three stations, publish its simulated quality passport, and stop the line by revoking a check. The production board preserves independent review state in memory.

The real software factory is the protected Git repository and its delivery pipeline:

| TPS principle | Implementation |
| --- | --- |
| Jidoka | Mandatory CI and SonarCloud PR checks; fail-closed publication and HTTP handling |
| Kaizen | Small, reviewable improvements backed by tests and recorded evidence |
| Heijunka | Meaningful delivery increments; actual Git history is the source of commit rhythm |
| Poka-yoke | Strict TypeScript, repeatable installs, lint, test coverage gate, dependency checks and typed publication controls |

The simulation is not an official score or a production publishing service. No personal data, tracking, external runtime scripts or databases are required.

## Jury quick start

- [Five-minute demonstration](docs/DEMO.md)
- [Quality gates and engineering standards](docs/QUALITY.md)
- [Release evidence and Kaizen record](docs/RELEASE-EVIDENCE.md)
- [Official registration and SonarCloud transition](docs/SONAR-HANDOFF.md)
- [Architecture](docs/ARCHITECTURE.md) and [security](docs/SECURITY.md)

## Live engineering evidence

- [GitHub Actions](https://github.com/Estcool9/nuit-de-l-info-2026/actions)
- [SonarCloud project](https://sonarcloud.io/dashboard?id=Estcool9_nuit-de-l-info-2026)
- [Official Toyota rules](https://github.com/Haingue/nuitdelinfo2026)
- [Official leaderboard](https://haingue.github.io/nuitdelinfo2026/)
- [Requirements and scoring](docs/TPS-CHALLENGE.md)

The local CI enforces at least 80% line coverage, generates LCOV and JSON summaries, builds the application, audits dependencies and publishes a CycloneDX SBOM. CodeQL provides an additional static-analysis check. Only the organizer's scans and leaderboard establish official score and eligibility.

## Development

Use Node.js 24 and npm.

```sh
npm ci
npm run lint
npm test -- --coverage
npm run build
npm audit --audit-level=high
npm run dev
```

All changes use focused pull requests. Preserve the organizer-generated workflow exactly; never commit secrets. Do not invent failures, scores or commits. The historical exhibit sources are linked directly in the app. Fiction is explicitly marked.

## Registration status

See [the handoff](docs/SONAR-HANDOFF.md). A successful GitHub SonarCloud PR check is not proof of official Toyota registration.
