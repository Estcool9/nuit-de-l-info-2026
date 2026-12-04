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
- The organizer corrected the registration and [regenerated the caller](https://github.com/Haingue/nuitdelinfo2026/issues/78#issuecomment-7395720711) for this repository. Its exact copy was installed by [PR #28](https://github.com/Estcool9/nuit-de-l-info-2026/pull/28), merged on 4 December at 01:07 UTC in [merge `3edde662`](https://github.com/Estcool9/nuit-de-l-info-2026/commit/3edde6625499f9b86e2d8ee55e8722dea9b0668d).
- The [analysis-mode transition](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235545458) succeeded using the existing secret. CI analysis now imports LCOV on trusted PRs.
- Toyota's generated workflow now runs on main pushes and manual dispatch. The first [official run 47240827080](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47240827080) and [run 47242424499](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47242424499) completed on `3edde662`, with passing tests and zero high/critical Trivy findings. Their Sonar reports predate the main exception review and preserve the earlier red gate.
- The Toyota workflow must remain identical to the file returned by its registration bot; never modify its identity or triggers.

The confirmed identity is team `esione`, repository `Estcool9/nuit-de-l-info-2026`, and SonarCloud organization `estcool9`. The [published snapshot at 01:31:14 UTC on 4 December 2026](https://github.com/Haingue/nuitdelinfo2026/blob/663a6e7277420dd7fd4f8b5f6e1722ae94d3f1e4/data/leaderboard.json) records eligibility, 88.45 points, rank 13 of 52 and full delivery quality points (60/60). Its measured coverage is 93.7%, with security A, maintainability A, passing tests and zero high/critical Trivy findings. Later analyses must be distinguished from this published score. The earlier [23:57:53 UTC baseline](https://github.com/Haingue/nuitdelinfo2026/blob/20a9c303766c398c0c3bb728c23c4c2e4d6e4c72/data/leaderboard.json) had 60.64 points, missing coverage and no official dependency report.

The subsequent [PR #28 CI analysis](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235664251) measured 93.6% SonarCloud coverage but returned a red gate for `githubactions:S7637` on the mandatory Toyota caller's `@v1` reference. The organizer [permits accepting that exact issue only](https://github.com/Haingue/nuitdelinfo2026/issues/80#issuecomment-7395102963); accepting or ignoring any other issue incurs the stated 100-point penalty. The [restricted review run](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47238119792) verified the exact source and accepted only that issue, with the organizer's approval recorded in Sonar. That review applied to the PR #28 finding. The [guarded main review](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47243015698) accepted the corresponding main finding `AaI-pA93B3P1WTvUDX9I` at 01:23:10 UTC on 4 December, against exact source `3edde662`. Subsequent SonarCloud API readback returned Quality Gate `OK`, 93.6% coverage, security A, maintainability A and zero open issues. The earlier report artifacts stay unchanged. Subsequent official reports independently confirm a green gate: [93.9% coverage for museum revision `b23a1bd2`](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244004919/artifacts/15792711217) and [94.1% for timeline revision `6a50d09c`](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244083362/artifacts/15794200511). See [SONAR-HANDOFF.md](SONAR-HANDOFF.md).

Inspect the actual SonarCloud Quality Gate result. The organizer's scanner can exit successfully after an analysis even if its gate is red, so a green workflow job alone cannot establish that the gate passed.

Do not add Sonar exclusions or manipulate coverage reports.

## Coverage

Use Vitest and the matching @vitest/coverage-v8 version. Keep both versions identical. Commit package-lock.json because Toyota's Node runner uses npm ci.

Current tested toolchain:

- Node.js 24 (the package engine also permits Node.js 22.x from 22.13)
- ESLint 10.16.0 and @eslint/js 10.0.1
- Vite 7.3.8
- Vitest 4.1.12
- @vitest/coverage-v8 4.1.12
- TypeScript 5.9.3
- typescript-eslint 8.74.0

Run coverage locally and publish the LCOV report as a CI artifact; do not commit generated coverage output.

### Verified final runtime — 4 December 2026

The final combined runtime revision [`550d2286`](https://github.com/Estcool9/nuit-de-l-info-2026/commit/550d22863318d3dc0277e534f2e9e46e9f10459e) passed [Project CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244982915) with 85 test cases in 14 files, 95.89% line coverage (210/219) and zero npm audit vulnerabilities. Its [official Toyota report](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244983300/artifacts/15792188616) records Quality Gate `OK`, 94.7% Sonar coverage, 96.4% new-code coverage, ratings A for maintainability/reliability/security, and zero bugs, vulnerabilities, code smells, duplication or issues. The [official test summary](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244983300/artifacts/15793801973) passed with zero failures; its `tests_run: 14` counts test files, not individual cases. The [Trivy report](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244983300/artifacts/15793522047) for the same source contains no vulnerabilities or secrets.

| Vitest measure | Covered / total | Percentage |
| --- | ---: | ---: |
| Lines | 210 / 219 | 95.89% |
| Statements | 230 / 246 | 93.49% |
| Branches | 165 / 178 | 92.69% |
| Functions | 66 / 72 | 91.66% |

Source: [Project CI quality evidence](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244982915/artifacts/15793157014) and [official LCOV](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244983300/artifacts/15794191152). The runtime was deployed at 01:38:37 UTC; HTTP asset hashes and focused production interactions are documented in [RELEASE-EVIDENCE.md](RELEASE-EVIDENCE.md).

### Historical measurements

Vitest coverage demonstrates test coverage within its configured scope. SonarCloud imports and evaluates coverage separately. The historical [main CI run for `05965329`](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235434034) passed 46 Vitest tests and one production HTTP smoke test, with 95.38% line coverage and zero npm audit vulnerabilities. The [first CI analysis of PR #28](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235664251) successfully imported LCOV and measured 93.6% SonarCloud coverage. These are different metrics and scopes, and neither alone proves a successful official Toyota main scan.

Historical deployment: revision `05965329` was deployed by the native GitHub webhook and observed healthy. Ten external HTTPS checks passed against the [live application](https://nuit-info.est1.dev/) at 00:23:50 UTC on 4 December 2026. This is a deployment verification snapshot, not an ongoing availability guarantee.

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
