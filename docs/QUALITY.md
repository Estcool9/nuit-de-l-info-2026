# Quality gates

## Local checks

~~~bash
npm ci --ignore-scripts
npm run lint
npm test -- --coverage
npm run build
npm run test:smoke
npm audit --audit-level=high
~~~

All checks must pass before a pull request is ready. Dependency lifecycle scripts are disabled during installation; the application is built explicitly in the subsequent build step. Run the production smoke test after the build: it starts the real HTTP server and checks the generated HTML, JavaScript and CSS assets, readiness and API responses.

## Targets

| Measure | Minimum | Target |
|---|---:|---:|
| Test line coverage | 80% (Project CI) | 80%+ |
| Critical dependency vulnerabilities | 0 | 0 |
| High dependency vulnerabilities | 0 | 0 |
| TypeScript strict errors | 0 | 0 |
| Lint errors | 0 | 0 |
| Production build | pass | pass |
| Production HTTP smoke test | pass | pass |
| Open accessibility blockers | 0 | 0 |

The local Vitest gate enforces 80% line coverage across the application and server. The JSON summary and LCOV reports are uploaded for review, together with a CycloneDX SBOM and npm audit JSON. CodeQL runs as an additional security check. Do not lower thresholds to make a failing build green. Fix the issue or document a justified exception in a pull request.

## Toyota TPS scoring

SonarCloud is the scored source for the official Quality Gate, maintainability, security and coverage. Local tests are a guardrail, not a substitute for SonarCloud.

The project CI is separate from the Toyota-generated workflow:

- Project CI runs on pull requests and pushes to main.
- The organizer corrected the registration and [regenerated the caller](https://github.com/Haingue/nuitdelinfo2026/issues/78#issuecomment-7395720711) for this repository. Its exact copy is proposed in [PR #28](https://github.com/Estcool9/nuit-de-l-info-2026/pull/28), not yet merged.
- The [analysis-mode transition](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235545458) succeeded using the existing secret. CI analysis now imports LCOV on trusted PRs.
- Toyota's generated workflow runs on main pushes and manual dispatch once installed. Its first accepted main execution and official artifacts remain to be verified.
- The Toyota workflow must remain identical to the file returned by its registration bot; never modify its identity or triggers.

The confirmed identity is team `esione`, repository `Estcool9/nuit-de-l-info-2026`, and SonarCloud organization `estcool9`. The [official 3 December 2026, 23:57:53 UTC snapshot](https://github.com/Haingue/nuitdelinfo2026/blob/20a9c303766c398c0c3bb728c23c4c2e4d6e4c72/data/leaderboard.json) lists the team as eligible with 60.64 points. That historical snapshot had no SonarCloud coverage measure and no official dependency report. It must not be presented as the result after the CI transition.

The subsequent [PR #28 CI analysis](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235664251) measured 93.6% SonarCloud coverage but returned a red gate for `githubactions:S7637` on the mandatory Toyota caller's `@v1` reference. The organizer [permits accepting that exact issue only](https://github.com/Haingue/nuitdelinfo2026/issues/80#issuecomment-7395102963); accepting or ignoring any other issue incurs the stated 100-point penalty. The [restricted review run](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47238119792) verified the exact source and accepted only that issue, with the organizer's approval recorded in Sonar. The required gate must succeed on the current PR revision before merging. See [SONAR-HANDOFF.md](SONAR-HANDOFF.md).

Inspect the actual SonarCloud Quality Gate result. The organizer's scanner can exit successfully after an analysis even if its gate is red, so a green workflow job alone cannot establish that the gate passed.

Do not add Sonar exclusions or manipulate coverage reports.

## Coverage

Use Vitest and the matching @vitest/coverage-v8 version. Keep both versions identical. Commit package-lock.json because Toyota's Node runner uses npm ci.

Current tested toolchain:

- Node.js 24
- Vite 7.3.8
- Vitest 4.1.12
- @vitest/coverage-v8 4.1.12
- TypeScript 5.9.3
- typescript-eslint 8.74.0

Run coverage locally and publish the LCOV report as a CI artifact; do not commit generated coverage output.

Vitest coverage demonstrates test coverage within its configured scope. SonarCloud imports and evaluates coverage separately. The [main CI run for `05965329`](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235434034) passed 46 Vitest tests and one production HTTP smoke test, with 95.38% line coverage and zero npm audit vulnerabilities. The [first CI analysis of PR #28](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235664251) successfully imported LCOV and measured 93.6% SonarCloud coverage. These are different metrics and scopes, and neither alone proves a successful official Toyota main scan.

Revision `05965329` was deployed by the native GitHub webhook and observed healthy. Ten external HTTPS checks passed against the [live application](https://nuit-info.est1.dev/) at 00:23:50 UTC on 4 December 2026. This is a deployment verification snapshot, not an ongoing availability guarantee.

The earlier [PR #19 result](https://github.com/Estcool9/nuit-de-l-info-2026/pull/19#issuecomment-7394024530), with 0.0% coverage on new code, remains historical evidence of the automatic-analysis limitation. The required SonarCloud PR check remains enforced after switching to CI analysis.

## Dependency policy

- Keep runtime dependencies small.
- Review direct and transitive packages before adding them.
- Use exact lockfile resolution.
- Disable dependency lifecycle scripts with `npm ci --ignore-scripts` in project-controlled CI jobs. Validate builds and tests after dependency changes.
- Run npm audit and fix high/critical findings.
- Recheck audit after changing the lockfile.
- Do not use packages with abandoned or unclear maintenance when a standard API is sufficient.
- Avoid unpinned action versions in security-sensitive workflows when a reviewed SHA pin is available.

## Pull request checks

Every pull request must run:

- dependency install
- lint
- TypeScript check
- unit and component tests with coverage
- production build
- production HTTP smoke test against the generated HTML and assets
- dependency audit

Require these checks before merging main.
