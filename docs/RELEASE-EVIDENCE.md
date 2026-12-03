# Release evidence and Kaizen record

Evidence snapshot: 3 December 2026 UTC. All links point to this repository or its official SonarCloud project. These are engineering checks, not a Toyota leaderboard score.

## Delivered improvements

| Change | Concrete improvement | Verified evidence |
| --- | --- | --- |
| #10 | Dedicated Toyota application, removed legacy module, added behavioral and HTTP tests | [PR #10](https://github.com/Estcool9/nuit-de-l-info-2026/pull/10) |
| #11 | Enforced 80% line coverage; published LCOV and coverage summary | [PR #11](https://github.com/Estcool9/nuit-de-l-info-2026/pull/11) |
| #12 | Removed unused runtime dependencies and exclusively referenced transitives | [PR #12](https://github.com/Estcool9/nuit-de-l-info-2026/pull/12) |
| #13 | Andon passports; rejected incomplete direct publication; revoked invalidated releases; independent review state | [PR #13](https://github.com/Estcool9/nuit-de-l-info-2026/pull/13), [CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47212540625) |
| #14 | Consistent security headers, safe asset containment, malformed path handling and tested failure responses | [PR #14](https://github.com/Estcool9/nuit-de-l-info-2026/pull/14), [CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47212899056) |
| #15 | Immutable action pins, coverage-artifact verification, CycloneDX SBOM, audit JSON, CodeQL and Dependabot configuration | [PR #15](https://github.com/Estcool9/nuit-de-l-info-2026/pull/15), [CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47213243246), [CodeQL](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47213244063) |

Each listed PR had successful Project CI and SonarCloud Code Analysis checks before merging. CodeQL also succeeded on PR #15. The actual coverage percentage is available in CI artifacts; do not substitute the minimum threshold for the measured value.

## Production rhythm

The inspected main history contained 47 reachable commits as of commit `ececc362728a904f689d3dd94cef9d24baeac2c3`, from 19:51:47 to 22:04:16 UTC on 3 December. This includes merge commits. The official batch determines event eligibility and the Heijunka score using its own window and calculation. Do not manufacture timestamps, empty commits or artificial regressions. The initial official score and official recovery count are unknown.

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
| Coverage | At least 60% | Internal 80% line gate passed; official Sonar coverage not verified |
| Dependencies | 0 high/critical | npm audit gate passed; organizer Trivy report not verified |
| Kaizen slope | Genuine improvement | PR history above; official first/final scores missing |
| Jidoka recovery | Prompt fixes | No official recovery count available |
| Heijunka | Regular meaningful commits | Actual history exists; official score not verified |

## Remaining release blockers

- Exact Toyota caller and registration evidence: see [SONAR-HANDOFF.md](SONAR-HANDOFF.md).
- SonarCloud CI transition: ensure LCOV reaches the official scanner and PR decoration remains mandatory.
- GitHub reported Dependabot alerts disabled; the owner must enable alerts in repository Security settings. The committed update configuration alone does not enable them.
- No final official score, main Sonar ratings or deployment verification is asserted.
- Verify the live demo with keyboard and mobile viewport before submitting.

## Jidoka incident — PR #16

The proposed inactive PR scanner received a real [SonarCloud red gate](https://github.com/Estcool9/nuit-de-l-info-2026/pull/16#issuecomment-7393743167): Security Rating C on new code, required A. The exact underlying issue was not available via the connected tools. The branch was kept out of main and the unverified scanner was withdrawn. The documentation retains the migration plan without executable secret-handling code. Required checks remain unchanged. This is a local PR incident; it is not evidence of an official Toyota recovery or bonus.
