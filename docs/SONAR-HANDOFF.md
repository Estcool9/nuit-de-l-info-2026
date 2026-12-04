# Toyota registration and SonarCloud handoff

Updated on 4 December 2026 UTC. Registration, official CI integration and the final museum runtime are verified. This document preserves their evidence and the checks required for subsequent deliveries.

## Verified baseline

- The target repository is public: Estcool9/nuit-de-l-info-2026.
- Main requires pull requests, Project CI and SonarCloud Code Analysis; forced updates and deletion are prohibited.
- GitHub's SonarCloud PR decoration has returned successful checks. The public dashboard key observed in those checks is `Estcool9_nuit-de-l-info-2026`.
- The [corrected organizer record](https://github.com/Haingue/nuitdelinfo2026/blob/20a9c303766c398c0c3bb728c23c4c2e4d6e4c72/teams/esione.yml) independently confirms team `esione`, repository `Estcool9/nuit-de-l-info-2026` and SonarCloud organization `estcool9`.
- The organizer [regenerated the caller in registration issue #78](https://github.com/Haingue/nuitdelinfo2026/issues/78#issuecomment-7395720711) on 3 December 2026 at 23:34:13 UTC, following [assistance issue #116](https://github.com/Haingue/nuitdelinfo2026/issues/116). No further identity correction is pending.
- The exact corrected caller was installed as `.github/workflows/appeler-tps-challenge.yml` by [PR #28](https://github.com/Estcool9/nuit-de-l-info-2026/pull/28), merged on 4 December at 01:07 UTC in [merge `3edde662`](https://github.com/Estcool9/nuit-de-l-info-2026/commit/3edde6625499f9b86e2d8ee55e8722dea9b0668d). The official Toyota runs [47240827080](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47240827080) and [47242424499](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47242424499) on `3edde662` completed successfully, with passing tests and zero high/critical Trivy findings. Their Sonar reports were generated before the main finding was reviewed and record the earlier red gate.
- The [official snapshot at 23:57:53 UTC on 3 December](https://github.com/Haingue/nuitdelinfo2026/blob/20a9c303766c398c0c3bb728c23c4c2e4d6e4c72/data/leaderboard.json) references the correct repository, with eligibility true, rank 25 and 60.64 points. Its security C, missing coverage and unavailable dependency report are the historical baseline.
- On main revision `05965329fae1135bab8d9536b371cb6447961f26`, [configuration run 47235545458](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235545458) changed automatic analysis from true to false at 00:21:23 UTC on 4 December. This confirmed that the existing `SONAR_TOKEN` was present and authorized for the project configuration operation. Its value was never printed.
- Main's last automatic scan after the source fixes reported maintainability A, reliability A, security A and zero issues. The [Project CI run](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235434034) and [CodeQL run](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235434089) passed for that revision.
- The [first CI scanner run on PR #28](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235664251) imported LCOV and measured 93.6% SonarCloud coverage. Its gate returned `ERROR`, security C, for the sole `githubactions:S7637` issue on line 11 of the required Toyota caller. This is separate from the corrected dependency-installation finding.

The [published leaderboard snapshot at 01:31:14 UTC on 4 December](https://github.com/Haingue/nuitdelinfo2026/blob/663a6e7277420dd7fd4f8b5f6e1722ae94d3f1e4/data/leaderboard.json) records 88.45 points, rank 13 of 52 and delivery quality 60/60, using 93.7% Sonar coverage and verified official test/dependency reports. This snapshot precedes the newer museum and timeline analysis results; it is not their final score.

## Verified final runtime

The final combined runtime revision [`550d2286`](https://github.com/Estcool9/nuit-de-l-info-2026/commit/550d22863318d3dc0277e534f2e9e46e9f10459e) passed [Project CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244982915) with 85 test cases in 14 files, 95.89% line coverage (210/219) and zero npm audit vulnerabilities. Its [official Toyota report](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244983300/artifacts/15792188616) records Quality Gate `OK`, 94.7% Sonar coverage, 96.4% new-code coverage, ratings A for maintainability/reliability/security, and zero bugs, vulnerabilities, code smells, duplication or issues. The [official test summary](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244983300/artifacts/15793801973) passed with zero failures; its `tests_run: 14` counts test files, not individual cases. The [Trivy report](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244983300/artifacts/15793522047) for the same source contains no vulnerabilities or secrets.

The Toyota run completed successfully at 01:39:47 UTC on 4 December 2026; the actual green gate was recorded at 01:39:17. The source matched the final runtime revision. The generated caller remained byte-for-byte unchanged. These results belong to the named revision and do not replace the separately published leaderboard snapshot above.

## Checks for subsequent deliveries

The PR-specific and main exception reviews, caller installation and first official executions are complete. Preserve main's required `SonarCloud Code Analysis` check for subsequent changes.

1. Preserve the verified green reports for the museum and timeline revisions. For each later code delivery, verify caller conformity, tests, LCOV import, dependency scan and the actual SonarCloud gate on that revision. A successful job alone is insufficient because the organizer's scanner can exit successfully with a red gate.
2. Keep the official `test-results`, `trivy-report` and Sonar report matched to the delivered source revision. The museum post-review Sonar report is verified; Project CI's npm audit report alone does not fill the leaderboard's official supply-chain field.
3. Check the next published leaderboard snapshot and record the source revision and timestamp. Never guess or reconstruct an identity fingerprint, edit the generated workflow or disclose the secret.

## Organizer-approved review of the mandatory caller

The caller must use `Haingue/nuitdelinfo2026/.github/workflows/quality.yml@v1` exactly as supplied. SonarCloud correctly flags the mutable tag under `githubactions:S7637`. The organizer [explicitly permits accepting this one issue](https://github.com/Haingue/nuitdelinfo2026/issues/80#issuecomment-7395102963), explaining that the tag supports maintenance of the shared workflow. The same instruction says any other accepted or ignored issue incurs a 100-point penalty.

The reviewed `.github/workflows/review-toyota-caller.yml` is a manually dispatched, protected-main review operation using the existing secret. It must reject any mismatch in project, rule, caller path, line, PR context or the verified GitHub source revision and content hash. It is not a general issue-dismissal mechanism.

Review procedure used for PR #28:

1. Inspect the exact Sonar issue and the caller at the PR's current source revision. Confirm `githubactions:S7637` identifies the mandatory `@v1` reference on line 11, and compare the file with the organizer's regenerated block.
2. Confirm the organizer's approval linked above applies to this issue. Stop if the issue refers to another workflow, rule or finding.
3. Review the workflow and merge it through the ordinary protected process. Dispatch only from main with the exact issue and PR context required by its guards.
4. Add the source approval as the issue's review reason and use the accepted transition for that one issue. Never classify it as a false positive, exclude source files, change the quality profile or accept unrelated findings.
5. Read back the issue state and rerun the analysis. Record the review run, source revision, gate and resulting Sonar checks before merging PR #28. Acceptance alone is not evidence that the gate has passed.

The [first review run](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47238119792) succeeded on 4 December 2026. At 00:43:02 UTC, Sonar recorded issue `AaI-byGq5kABDzA2vRxI` as `ACCEPTED`, with the organizer's approval and verified PR #28 source revision `f756378be70a2c89b7a2e596eb7ab48b5e82908e` in its audit comment. The API independently confirmed that state. No other finding was changed. The official caller remained unchanged and was subsequently merged in `3edde662` at 01:07 UTC. Acceptance of that PR finding did not transfer to the main finding.

The [guarded main review](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47243015698) accepted the corresponding main finding `AaI-pA93B3P1WTvUDX9I` at 01:23:10 UTC on 4 December, against exact source `3edde662`. Subsequent SonarCloud API readback returned Quality Gate `OK`, 93.6% coverage, security A, maintainability A and zero open issues. The earlier report artifacts stay unchanged. Subsequent official reports independently confirm a green gate: [93.9% coverage for museum revision `b23a1bd2`](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244004919/artifacts/15792711217) and [94.1% for timeline revision `6a50d09c`](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244083362/artifacts/15794200511).

## Important: CI analysis versus automatic analysis

SonarCloud automatic analysis cannot import JavaScript/TypeScript coverage. The organizer's scanner performs CI-based analysis and fails if automatic analysis remains enabled.

Sources:

- https://docs.sonarsource.com/sonarqube-cloud/analyzing-source-code/test-coverage/javascript-typescript-test-coverage
- https://docs.sonarsource.com/sonarqube-cloud/advanced-setup/automatic-analysis/
- https://github.com/Haingue/nuitdelinfo2026/blob/main/docs/DEBOGAGE.md

Automatic analysis is now off, after the reviewed configuration operation above. Main continues to require SonarCloud Code Analysis on every PR, and the installed organizer caller runs only on main pushes and manual dispatch.

A separate PR-only CI scanner at `.github/workflows/sonar-pr.yml` checks the project's public `sonar.autoscan.enabled` setting. It remains dormant while automatic analysis is enabled and runs CI analysis only when that setting is explicitly false. No additional GitHub activation variable is required. The current false setting activates this scanner for eligible trusted PRs.

The issue behind the earlier inactive PR #16 proposal was `githubactions:S6505`: `npm ci` allowed dependency lifecycle scripts to execute. Project-controlled installation steps now use `npm ci --ignore-scripts`, and main's last automatic scan after the fix reported zero issues. The retired PR #16 proposal is not evidence that the isolation between test and scanner jobs was unsafe.

The LCOV contract is already compatible with Toyota's Node runner: the test command is Vitest, the matching V8 provider is installed, and repository-relative source paths are emitted. The factory supplies its own report directory and scanner configuration. Keep the official caller unchanged and add no source or coverage exclusions. Sonar's measured combined coverage may differ from Vitest's line percentage.

### Configuration and rollback reference

The initial configuration steps below have been completed. Keep this sequence as a recovery reference; do not repeat the mode change merely to rerun an analysis.

1. Review and merge the dormant PR scanner and `.github/workflows/configure-sonar.yml` through the existing protected process. The scanner accepts trusted same-repository PR heads, uses immutable action pins and minimal permissions, and installs dependencies with `npm ci --ignore-scripts`. It does not use `pull_request_target`.
2. Use the existing Actions secret `SONAR_TOKEN`. Analysis jobs need analysis permission; changing automatic analysis through Sonar's `/api/autoscan/activation` endpoint additionally requires the token's principal to have project Administer permission. The successful configuration run and PR analysis confirmed both operations for the current secret. A second token and a GitHub activation variable are not prerequisites.
3. Prepare a trusted same-repository PR to verify the replacement analysis. Keep main's protection rules unchanged throughout the transition.
4. Manually dispatch `configure-sonar.yml` on protected main to set automatic analysis to false. This workflow uses the existing secret without printing it and performs no checkout, action download, dependency installation or project execution. Verify the API result and observed setting before proceeding. A missing secret or insufficient project permission is a real blocker, not a reason to bypass protection.
5. Run the PR workflow on the trusted same-repository PR. Its mode check permits scanning only when automatic analysis is false. The coverage job has no Sonar secret; the separate scanner job receives `SONAR_TOKEN` and imports the LCOV artifact without running the project dependency installation or tests.
6. Confirm the real `SonarCloud Code Analysis` status and scanner job are successful. Keep the required status enforced; do not manufacture a red gate to test it.
7. Merge the exact official caller through a protected PR, then verify its main scan, actual gate and artifacts. Do not enable a second competing main scanner.

If the replacement cannot produce the required check, use the same reviewed configuration workflow to set automatic analysis back to true. The PR scanner then stays dormant again. Verify the restored automatic analysis before continuing; rollback does not change branch protection.

Fork and Dependabot PRs never receive the analysis token through this scanner. A maintainer can review a contribution and put it on a trusted repository branch for the protected check. CI analysis supplies the required SonarCloud PR result. Its initial failing caller result and the subsequent organizer-authorized review are preserved above; no protection was bypassed.

## Troubleshooting

Use the organizer's guide at https://github.com/Haingue/nuitdelinfo2026/blob/main/docs/DEBOGAGE.md. Report the exact failing step and run URL, never tokens or secret values. Never weaken the gate or exclude code to manufacture a green score.
