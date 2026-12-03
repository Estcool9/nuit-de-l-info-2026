# Release evidence and Kaizen record

Evidence snapshot: 3 December 2026 UTC, for release commit `b25fa4be1c4b096185066722b0751718323a721c`. Production verification completed at 22:43:52.809 UTC. These are engineering and deployment checks, not a Toyota leaderboard score.

## Verified release

The release is available at https://nuit-info.est1.dev/. The native GitHub App webhook deployed the exact release commit successfully at 22:40:54 UTC; an explicitly requested recovery deployment of the same commit also finished at 22:41:01 UTC. The application reported `running:healthy`.

| Check | Result | Evidence |
| --- | --- | --- |
| Main Project CI | Passed | [Run 47219629989](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47219629989) |
| Main CodeQL | Passed | [Run 47219630138](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47219630138) |
| Vitest suite | 46 tests passed | Project CI run and [quality artifact](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47219629989/artifacts/15782145067) |
| Production HTTP smoke test | 1 test passed | Project CI runs `npm run test:smoke` after building |
| npm dependency audit | 0 reported vulnerabilities | Audit JSON in the quality artifact |
| Public HTTP verification | 10 checks passed | [Release verification JSON](evidence/2026-12-03-release.json) |
| Deployed JavaScript and CSS | SHA-256 fingerprints matched the verified local build | Release verification JSON |
| Production recovery | Verified and closed | [Issue #20 evidence](https://github.com/Estcool9/nuit-de-l-info-2026/issues/20#issuecomment-7394627908) |

The same quality artifact contains LCOV, the coverage summary, the CycloneDX SBOM and npm audit JSON. Its retention period is 30 days. The committed release verification JSON preserves public endpoint results and asset fingerprints; it does not replace the CI reports.

### Measured Vitest coverage

| Measure | Covered / total | Coverage |
| --- | ---: | ---: |
| Lines | 180 / 189 | 95.23% |
| Statements | 198 / 214 | 92.52% |
| Branches | 133 / 146 | 91.09% |
| Functions | 52 / 58 | 89.65% |

These are the measured values for the tested application and server scope at the release commit. They are separate from SonarCloud's imported coverage. The [PR #21 SonarCloud comment](https://github.com/Estcool9/nuit-de-l-info-2026/pull/21#issuecomment-7394495213) reports a passed Quality Gate with **0.0% coverage on new code** under the current automatic analysis. That PR metric is not overall coverage, and no official Toyota coverage score is claimed.

### Public service and browser checks

Live HTTP checks verified `/health`, the home page, the generated JavaScript and CSS, both registry APIs, `/terminal`, the expected 404 responses for an unknown API and missing asset, and a HEAD request to the home page. The asset bytes matched the local build of the deployed revision.

The actual production browser session verified these visitor behaviors:

- Publication remained blocked until all three checks were selected.
- Keyboard publication retained focus; repeated activation did not create a duplicate publication.
- Switching to the future exhibit showed the fiction label, no historical source link and independent review state.
- Returning to a previously published exhibit preserved its state.
- Removing a required check revoked publication; resetting cleared the workshop state.
- The desktop page had no horizontal overflow at a viewport width of 1363 pixels.

This is a focused production interaction check. A mobile-device audit and a full assistive-technology audit were not performed and are not claimed.

## Delivered improvements

| Change | Concrete improvement | Verified evidence |
| --- | --- | --- |
| #10 | Dedicated Toyota application, removed legacy module, added behavioral and HTTP tests | [PR #10](https://github.com/Estcool9/nuit-de-l-info-2026/pull/10) |
| #11 | Enforced 80% line coverage; published LCOV and coverage summary | [PR #11](https://github.com/Estcool9/nuit-de-l-info-2026/pull/11) |
| #12 | Removed unused runtime dependencies and exclusively referenced transitives | [PR #12](https://github.com/Estcool9/nuit-de-l-info-2026/pull/12) |
| #13 | Andon passports; rejected incomplete direct publication; revoked invalidated releases; independent review state | [PR #13](https://github.com/Estcool9/nuit-de-l-info-2026/pull/13), [CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47212540625) |
| #14 | Consistent security headers, safe asset containment, malformed path handling and tested failure responses | [PR #14](https://github.com/Estcool9/nuit-de-l-info-2026/pull/14), [CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47212899056) |
| #15 | Immutable action pins, coverage-artifact verification, CycloneDX SBOM, audit JSON, CodeQL and Dependabot configuration | [PR #15](https://github.com/Estcool9/nuit-de-l-info-2026/pull/15), [CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47213243246), [CodeQL](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47213244063) |
| #18 | French README with the confirmed team identity, contributor workflow and registration correction status | [PR #18](https://github.com/Estcool9/nuit-de-l-info-2026/pull/18) |
| #19 | Readiness rejects missing production files; real HTTP smoke test checks generated assets | [PR #19](https://github.com/Estcool9/nuit-de-l-info-2026/pull/19), [main CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47216036386) |
| #21 | Fail-closed registry contracts, keyboard focus continuity, duplicate-publication protection and expanded regression coverage | [PR #21](https://github.com/Estcool9/nuit-de-l-info-2026/pull/21), [main CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47219629989), [main CodeQL](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47219630138) |

Each listed PR had successful Project CI and SonarCloud Code Analysis checks before merging. The latest release also passed CodeQL. The 80% line threshold is a guardrail; the measured coverage for the release is reported above.

## Production rhythm

The inspected GitHub main history contained 57 reachable commits as of release commit `b25fa4be1c4b096185066722b0751718323a721c`, from 19:51:47 to 22:39:19 UTC on 3 December. This includes merge commits. The official batch determines event eligibility and the Heijunka score using its own window and calculation. Do not manufacture timestamps, empty commits or artificial regressions. The initial official score and official recovery count are unknown.

## Main protection

Verified rules on main:

- Pull requests required, strict up-to-date status checks.
- Project CI and SonarCloud Code Analysis required.
- No branch deletion or non-fast-forward update.
- No bypass was configured for the SonarCloud ruleset.

## Scorecard: target versus evidence

| Official criterion | Target | Current evidence |
| --- | --- | --- |
| Quality Gate | Green on main | PR decoration successful; official main scan not verified |
| Maintainability | A | Official metric not verified |
| Security | A | npm audit gate and CodeQL successful; official metric not verified |
| Coverage | At least 60% | Vitest measured 95.23% line coverage; official Sonar coverage not verified |
| Dependencies | 0 high/critical | npm audit reported 0 vulnerabilities; organizer Trivy report not verified |
| Kaizen slope | Genuine improvement | PR history above; official first/final scores missing |
| Jidoka recovery | Prompt fixes | No official recovery count available |
| Heijunka | Regular meaningful commits | Actual history exists; official score not verified |

## Remaining Toyota prerequisites and verification limits

- The organizer record still binds `esione` to the wrong repository. The correction and exact regenerated Toyota caller remain pending in [issue #17](https://github.com/Estcool9/nuit-de-l-info-2026/issues/17); see [SONAR-HANDOFF.md](SONAR-HANDOFF.md).
- SonarCloud CI transition: ensure LCOV reaches the official scanner and PR decoration remains mandatory.
- GitHub reported Dependabot alerts disabled. The repository administration browser was signed out, so the setting was not changed. Enable alerts through an authenticated owner session; the committed update configuration alone does not enable them.
- No final official score, official main Sonar ratings or Toyota eligibility is asserted. Successful production delivery does not resolve registration or scoring prerequisites.
- The focused keyboard and desktop checks above passed. Mobile-device and full assistive-technology verification remain outside the completed evidence.

## Jidoka incident — PR #16

The proposed inactive PR scanner received a real [SonarCloud red gate](https://github.com/Estcool9/nuit-de-l-info-2026/pull/16#issuecomment-7393743167): Security Rating C on new code, required A. The exact underlying issue was not available via the connected tools. The branch was kept out of main and the unverified scanner was withdrawn. The documentation retains the migration plan without executable secret-handling code. Required checks remain unchanged. This is a local PR incident; it is not evidence of an official Toyota recovery or bonus.
