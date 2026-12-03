# Quality gates

## Local checks

~~~bash
npm ci
npm run lint
npm test -- --coverage
npm run build
npm run test:smoke
npm audit --audit-level=high
~~~

All checks must pass before a pull request is ready. Run the production smoke test after the build: it starts the real HTTP server and checks the generated HTML, JavaScript and CSS assets, readiness and API responses.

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
- The Toyota caller is not installed yet. The [existing registration](https://github.com/Haingue/nuitdelinfo2026/issues/78) is bound to the wrong repository, and the [organizer correction request](https://github.com/Haingue/nuitdelinfo2026/issues/78#issuecomment-7393857163) is pending.
- Once supplied for the correct repository and installed verbatim, Toyota's generated workflow is intended to run the official checks on main pushes and manual dispatch.
- The Toyota workflow must remain identical to the file returned by its registration bot; never modify its identity or triggers.

The confirmed identity is team `esione`, repository `Estcool9/nuit-de-l-info-2026`, and SonarCloud organization `estcool9`. There is currently no verified official Toyota scan or score for this repository. See [SONAR-HANDOFF.md](SONAR-HANDOFF.md) for the required transition.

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

Vitest coverage demonstrates the repository's test coverage within its configured scope. SonarCloud imports and evaluates coverage separately. The [PR #19 SonarCloud comment](https://github.com/Estcool9/nuit-de-l-info-2026/pull/19#issuecomment-7394024530) reports a passed Quality Gate with **0.0% coverage on new code**. That is a historical PR metric, not overall coverage or an official Toyota score. Automatic analysis does not import LCOV; a verified CI analysis is required to make the test report visible to SonarCloud. Preserve the current required PR check until a secure replacement has been validated.

## Dependency policy

- Keep runtime dependencies small.
- Review direct and transitive packages before adding them.
- Use exact lockfile resolution.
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
