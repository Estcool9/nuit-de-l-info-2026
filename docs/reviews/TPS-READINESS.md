# Toyota TPS readiness review

Reviewed 4 December 2026. Scope: Estcool9/nuit-de-l-info-2026 only. The older Nextcloud hand-off refers to DEMAIN-TPS and must not be used as evidence for this repository.

## Observed baseline

- Main is reported protected; effective required checks have not been verified.
- package-lock.json is present; Vitest and its V8 provider are both pinned to 4.1.12.
- Project CI installs locked dependencies, lints, runs tests with coverage, builds, audits and uploads LCOV.
- The only observed workflow on main is project-ci.yml. The personalized Toyota caller is not present.
- No matching registration issue was returned by the organizer issue search; this is not proof of non-registration.
- Local clone failed because GitHub DNS is unavailable in the execution environment. No build, test, audit or coverage result is asserted here.

## Release acceptance checklist

| Priority | Evidence required | Owner |
| --- | --- | --- |
| P0 | Confirm public visibility and team registration against this exact repository URL | Maintainer |
| P0 | Import this repository into SonarCloud; record the actual organization key | Maintainer |
| P0 | Store team token as SONAR_TOKEN in GitHub Actions secrets | Maintainer |
| P0 | Copy the registration bot caller verbatim; preserve its identity fingerprint | Maintainer |
| P0 | Verify first official scan, leaderboard entry and effective branch protection | Maintainer |
| P1 | Obtain passing Project CI and inspect LCOV; enforce at least 60% line coverage and aim for 80% | Quality owner |
| P1 | Review coverage scope as modules are added; do not introduce Sonar source exclusions | Quality owner |
| P1 | Resolve high/critical dependency findings without blind force upgrades | Quality owner |
| P1 | Verify national-theme acceptance on the actual deployed application | Product owner |
| P1 | Verify final official Quality Gate, maintainability and security ratings | Maintainer |
| P1 | Verify at least 20 meaningful commits during the official event window | Maintainer |

## Jidoka and Kaizen

For each real defect, record the observed failed check, corrective commit, subsequent check result and timestamp. Never manufacture a failure or inflate commit counts. Record the initial and final official scan links and scores, not estimates. The local Project CI is not a substitute for the official SonarCloud gate. Ask the organizer how to enforce the gate before merge when the personalized caller only runs on main pushes; do not modify that caller.

## Sources

- https://github.com/Haingue/nuitdelinfo2026#-proc%C3%A9dure-sonarcloud-obligatoire
- https://haingue.github.io/nuitdelinfo2026/
- ../TPS-CHALLENGE.md
- ../QUALITY.md
- ../../.github/workflows/project-ci.yml
