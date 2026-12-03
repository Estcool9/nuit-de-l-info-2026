# Quality gates

## Local checks

~~~bash
npm ci
npm run lint
npm test -- --coverage
npm run build
npm audit --audit-level=high
~~~

All checks must pass before a pull request is ready.

## Targets

| Measure | Minimum | Target |
|---|---:|---:|
| Test line coverage | 80% (Project CI) | 80%+ |
| Critical dependency vulnerabilities | 0 | 0 |
| High dependency vulnerabilities | 0 | 0 |
| TypeScript strict errors | 0 | 0 |
| Lint errors | 0 | 0 |
| Production build | pass | pass |
| Open accessibility blockers | 0 | 0 |

The local Vitest gate enforces 80% line coverage across the application and server. The JSON summary and LCOV reports are uploaded for review, together with a CycloneDX SBOM and npm audit JSON. CodeQL runs as an additional security check. Do not lower thresholds to make a failing build green. Fix the issue or document a justified exception in a pull request.

## Toyota TPS scoring

SonarCloud is the scored source for the official Quality Gate, maintainability, security and coverage. Local tests are a guardrail, not a substitute for SonarCloud.

The project CI is separate from the Toyota-generated workflow:
- Project CI runs on pull requests and pushes to main.
- Toyota's generated workflow runs its official checks on main.
- The Toyota workflow must remain byte-for-byte identical to the file returned by its registration bot.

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

Run coverage locally and commit the LCOV report only as a CI artifact; do not commit generated coverage output.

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
