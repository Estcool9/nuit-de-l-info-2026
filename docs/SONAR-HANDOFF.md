# Toyota registration and SonarCloud handoff

Updated on 4 December 2026 UTC. This document distinguishes verified registration, internal quality gates and the remaining official CI integration.

## Verified baseline

- The target repository is public: Estcool9/nuit-de-l-info-2026.
- Main requires pull requests, Project CI and SonarCloud Code Analysis; forced updates and deletion are prohibited.
- GitHub's SonarCloud PR decoration has returned successful checks. The public dashboard key observed in those checks is `Estcool9_nuit-de-l-info-2026`.
- The [corrected organizer record](https://github.com/Haingue/nuitdelinfo2026/blob/20a9c303766c398c0c3bb728c23c4c2e4d6e4c72/teams/esione.yml) independently confirms team `esione`, repository `Estcool9/nuit-de-l-info-2026` and SonarCloud organization `estcool9`.
- The organizer [regenerated the caller in registration issue #78](https://github.com/Haingue/nuitdelinfo2026/issues/78#issuecomment-7395720711) on 3 December 2026 at 23:34:13 UTC, following [assistance issue #116](https://github.com/Haingue/nuitdelinfo2026/issues/116). No further identity correction is pending.
- An exact copy of the corrected caller is verified for `.github/workflows/appeler-tps-challenge.yml`. Installation on main is deferred until the coordinated transition below; running it with automatic analysis enabled would create a known analysis conflict.
- The [official snapshot at 23:57:53 UTC](https://github.com/Haingue/nuitdelinfo2026/blob/20a9c303766c398c0c3bb728c23c4c2e4d6e4c72/data/leaderboard.json) references the correct repository, with eligibility true, rank 25 and 60.64 points. It reports security C, no coverage measure and no dependency report.
- The existence of the team's Actions secret `SONAR_TOKEN` has not been verified. SonarCloud automatic analysis is still the observed analysis method; no imported CI coverage has been established.

## Remaining owner and CI checks

1. Verify that `SONAR_TOKEN` exists and is suitable for the project through the reviewed configuration workflow below. If unavailable, the repository owner must add the team token in GitHub Settings > Secrets and variables > Actions. Never reveal its value in chat, logs, screenshots or issues.
2. Coordinate the analysis-method transition below. Preserve main's required `SonarCloud Code Analysis` check throughout the change.
3. Verify the official main execution: caller conformity, tests, LCOV import, dependency scan and the actual SonarCloud gate. A successful job alone is insufficient because the organizer's scanner can exit successfully with a red gate.
4. Inspect the official `test-results` and `trivy-report` artifacts, which the leaderboard consumes. The Project CI npm audit report is useful evidence but does not fill the official supply-chain field.
5. Check the next published leaderboard snapshot and record the revision and timestamp. Never guess or reconstruct an identity fingerprint or edit the generated workflow.

## Important: CI analysis versus automatic analysis

SonarCloud automatic analysis cannot import JavaScript/TypeScript coverage. The organizer's scanner performs CI-based analysis and fails if automatic analysis remains enabled.

Sources:

- https://docs.sonarsource.com/sonarqube-cloud/analyzing-source-code/test-coverage/javascript-typescript-test-coverage
- https://docs.sonarsource.com/sonarqube-cloud/advanced-setup/automatic-analysis/
- https://github.com/Haingue/nuitdelinfo2026/blob/main/docs/DEBOGAGE.md

Do not disable automatic analysis prematurely: main already requires SonarCloud Code Analysis on every PR, and the organizer caller runs only on main pushes and manual dispatch.

A separate PR-only CI scanner at `.github/workflows/sonar-pr.yml` checks the project's public `sonar.autoscan.enabled` setting. It remains dormant while automatic analysis is enabled and runs CI analysis only when that setting is explicitly false. No additional GitHub activation variable is required. The Sonar issue behind the earlier inactive PR #16 proposal has now been identified as `githubactions:S6505`: `npm ci` allowed dependency lifecycle scripts to execute. The same rule explains the current main security finding in Project CI. Project-controlled installation steps now use `npm ci --ignore-scripts`; a fresh scan must confirm resolution. The retired PR #16 proposal is not evidence that the planned isolation between test and scanner jobs was unsafe.

The LCOV contract is already compatible with Toyota's Node runner: the test command is Vitest, the matching V8 provider is installed, and repository-relative source paths are emitted. The factory supplies its own report directory and scanner configuration. Keep the official caller unchanged and add no source or coverage exclusions. Sonar's measured combined coverage may differ from Vitest's line percentage.

### Coordinated transition

1. Review and merge the dormant PR scanner and `.github/workflows/configure-sonar.yml` through the existing protected process. The scanner accepts trusted same-repository PR heads, uses immutable action pins and minimal permissions, and installs dependencies with `npm ci --ignore-scripts`. It does not use `pull_request_target`.
2. Verify the existing Actions secret `SONAR_TOKEN` is suitable for the project. Analysis jobs need analysis permission; changing `sonar.autoscan.enabled` through Sonar's settings API additionally requires the token's principal to have project Administer permission. A second token and a GitHub activation variable are not prerequisites.
3. Prepare a trusted same-repository PR to verify the replacement analysis. Keep main's protection rules unchanged throughout the transition.
4. Manually dispatch `configure-sonar.yml` on protected main to set automatic analysis to false. This workflow uses the existing secret without printing it and performs no checkout, action download, dependency installation or project execution. Verify the API result and observed setting before proceeding. A missing secret or insufficient project permission is a real blocker, not a reason to bypass protection.
5. Run the PR workflow on the trusted same-repository PR. Its mode check permits scanning only when automatic analysis is false. The coverage job has no Sonar secret; the separate scanner job receives `SONAR_TOKEN` and imports the LCOV artifact without running the project dependency installation or tests.
6. Confirm the real `SonarCloud Code Analysis` status and scanner job are successful. Keep the required status enforced; do not manufacture a red gate to test it.
7. Merge the exact official caller through a protected PR, then verify its main scan, actual gate and artifacts. Do not enable a second competing main scanner.

If the replacement cannot produce the required check, use the same reviewed configuration workflow to set automatic analysis back to true. The PR scanner then stays dormant again. Verify the restored automatic analysis before continuing; rollback does not change branch protection.

Fork PRs never receive the analysis token. A maintainer can review a fork contribution and put it on a trusted repository branch for the protected check. The scanner is dormant; credential availability, authorization to change the analysis method and an actual successful CI analysis remain unverified. Automatic analysis currently supplies the required PR check.

## Troubleshooting

Use the organizer's guide at https://github.com/Haingue/nuitdelinfo2026/blob/main/docs/DEBOGAGE.md. Report the exact failing step and run URL, never tokens or secret values. Never weaken the gate or exclude code to manufacture a green score.
