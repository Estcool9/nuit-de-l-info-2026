# Security and privacy

## GitHub Actions

Keep pull-request CI read-only. Project-controlled actions are pinned to reviewed immutable SHAs; checkout credentials are not persisted. Do not use `pull_request_target` to build or scan untrusted code or allow an untrusted workflow to read secrets.

The organizer's generated caller is checked by hash and must be preserved exactly, including its required `@v1` reference. The organizer's narrow exception for that reference is documented in [TPS-CHALLENGE.md](TPS-CHALLENGE.md#organizer-approved-exception-for-the-required-tag). Store the team token only as the Actions secret `SONAR_TOKEN`. Never expose token values.

The active [PR-only SonarCloud workflow](../.github/workflows/sonar-pr.yml) runs for trusted same-repository PRs and excludes Dependabot PRs. It reads the public analysis-mode setting without credentials and permits CI scanning only when automatic analysis is explicitly disabled. An unavailable or invalid setting blocks the scanner.

Coverage and analysis run in separate jobs against the same PR-head revision. Dependencies are installed with `npm ci --ignore-scripts`, and the coverage job has no Sonar token. The scanner downloads only the LCOV artifact from the current run and attempt, rejects digest mismatches, and keeps the report outside the source tree. Only the scanner step receives `SONAR_TOKEN`; it does not install project dependencies or execute project tests. It analyzes the complete repository and waits for the actual Quality Gate. Main retains its required `SonarCloud Code Analysis` check. See [SONAR-HANDOFF.md](SONAR-HANDOFF.md#important-ci-analysis-versus-automatic-analysis) for the verified CI-mode transition and recovery procedure.

CodeQL performs JavaScript/TypeScript static analysis. Project CI checks npm audit and exports a CycloneDX SBOM and audit JSON. Dependabot update configuration is present; alert activation is an owner-side repository setting.

## Runtime

The application is a read-only service. HTTP writes are rejected, unknown APIs return 404, malformed and escaping paths are rejected, and realpath containment prevents serving symlinks outside the build root. Registry errors do not disclose internal paths. Responses include a same-origin Content Security Policy, frame protection, MIME-sniff protection, referrer restrictions and disabled camera, microphone and geolocation permissions. Only fingerprinted assets receive immutable caching.

The visitor workshop stores review state only in memory. It does not collect personal data, send analytics, embed external scripts or load third-party fonts. Source links are direct links to primary references.

## Disclosure

Report reproducible issues with affected paths, steps and expected behavior. Do not put credentials, private infrastructure information or sensitive details in public issues. Never weaken quality controls to hide an actual defect.
