# Toyota TPS challenge

Official source: https://www.nuitdelinfo.com/defis/01a22d66-47a5-78af-bc8f-61b1e59273e3  
Challenge repository: https://github.com/Haingue/nuitdelinfo2026  
Leaderboard: https://haingue.github.io/nuitdelinfo2026/

Research date: 3 December 2026.

## Goal

The challenge rewards software delivery discipline. The product is judged both by its quality and by how the team builds it.

The four ideas are:

- Jidoka: stop when a defect appears.
- Kaizen: improve from one scan to the next.
- Heijunka: keep a steady delivery rhythm.
- Poka-yoke: prevent known mistakes with automated checks.

## Score

The published scoring is 100 points plus bonuses and penalties.

### Delivery quality — 60 points

| Criterion | Points |
|---|---:|
| Last SonarCloud Quality Gate is green | 20 |
| Maintainability rating A/B/C/D-E | 15 / 10 / 5 / 0 |
| Security rating A/B/C/D-E | 10 / 6 / 3 / 0 |
| Coverage, proportional up to 60% | 10 |
| No critical or high dependency vulnerability | 5 |

### Kaizen — 40 points

| Criterion | Points |
|---|---:|
| Improvement from first to last total score | 20 |
| Red Quality Gates fixed back to green | 10 |
| Regular commit distribution during the night | 10 |

### Bonuses and penalties

| Event | Points |
|---|---:|
| No red Quality Gate remains red for more than 30 minutes | +5 |
| A regression is fixed in the next commit | +3 |
| Last scan regresses from the previous scan | -5 |
| Last Quality Gate is red | -10 |
| Project is outside the national theme | -50 |

## Eligibility checklist

The published brief requires:

- public GitHub repository;
- the exact workflow file returned by the Toyota registration bot;
- protected main branch;
- at least 20 commits during the night;
- SonarCloud scans the full codebase, with no source exclusions;
- a SonarCloud token owned by the team;
- the registration identity hash embedded in the generated workflow.

## Registration

The owner confirmed the following identity:

| Field | Value |
|---|---|
| Exact team name | `esione` |
| Team repository | `Estcool9/nuit-de-l-info-2026` |
| SonarCloud organization key | `estcool9` |
| Existing registration | [Toyota issue #78](https://github.com/Haingue/nuitdelinfo2026/issues/78) |

The repository URL in the owner-authored registration issue #78 has been corrected to `Estcool9/nuit-de-l-info-2026`; all other form fields were preserved. Editing the form does not regenerate the identity. The [organizer team record](https://github.com/Haingue/nuitdelinfo2026/blob/main/teams/esione.yml) still incorrectly references `Haingue/nuitdelinfo2026`. The [initial correction request](https://github.com/Haingue/nuitdelinfo2026/issues/78#issuecomment-7393857163) is now supplemented by [assistance issue #116](https://github.com/Haingue/nuitdelinfo2026/issues/116). The organizer must approve the correction and regenerate the identity and personalized caller for this repository. Do not create a duplicate registration or reuse the incorrectly bound caller.

The official `.github/workflows/appeler-tps-challenge.yml` is **not installed**. Until the corrected caller is accepted and an official scan succeeds for this repository, neither official eligibility nor a Toyota score is verified. Any leaderboard entry associated with the organizer's repository is not evidence about this application.

After the organizer supplies the corrected record:

1. Check that the team, repository and organization match the table above.
2. Verify that the team's SonarCloud token is stored only as the GitHub Actions secret `SONAR_TOKEN`.
3. Complete the coordinated PR analysis transition described in [SONAR-HANDOFF.md](SONAR-HANDOFF.md), preserving main's required SonarCloud check.
4. Add the returned caller as `.github/workflows/appeler-tps-challenge.yml`, exactly as supplied, through a protected pull request.
5. After merging, inspect the official run on main: conformity, tests, coverage import, dependency audit and the actual SonarCloud Quality Gate.
6. Confirm that the published leaderboard record refers to this repository before reporting a score.

Never guess or reconstruct an identity hash, expose a token, or disable a required check to complete registration.

## Critical workflow rule

The Toyota registration bot generates a team-specific workflow file. The reusable workflow performs these checks:

- fetches the team record from the Toyota repository;
- validates the identity hash and SonarCloud organization;
- extracts and compares the generated caller block;
- checks that the repository is public;
- runs tests and generates coverage;
- submits a SonarCloud analysis and records the Quality Gate result;
- audits dependencies;
- exports commit history for Heijunka.

**Never edit, reformat, rename or add triggers to the generated caller workflow.** The conformance script hashes the normalized content and rejects a mismatch.

The organizer's scanner can finish successfully even when the Quality Gate is red. A successful process exit or workflow job is not proof of a green gate. Inspect the actual SonarCloud gate result and official scoring evidence for the relevant main revision.

The current public README and reusable workflow were reviewed. The caller template shown by the registration bot contains only:

- push to main
- workflow_dispatch

The challenge prose also says main must be protected so a red Quality Gate blocks a merge. A push-only caller runs after a merge to main, so that caller alone cannot provide a pre-merge status check. Do not change the generated workflow. The repository now requires Project CI and the SonarCloud Code Analysis PR check. The proposed PR-only CI scanner transition is documented in [SONAR-HANDOFF.md](SONAR-HANDOFF.md); it must not replace or alter the organizer's main caller.

## Node.js requirements

The Toyota Quality Factory Node runner:

- runs npm ci;
- detects Vitest;
- uses @vitest/coverage-v8 or @vitest/coverage-istanbul when installed;
- runs Vitest with LCOV output.

Therefore:

- commit package-lock.json;
- use Vitest;
- install the matching coverage provider at the exact same version;
- keep a test script that accepts the runner's --coverage arguments;
- do not hide files with Sonar exclusions.

Vitest's LCOV coverage and SonarCloud's measured coverage are separate evidence. The [PR #19 SonarCloud result](https://github.com/Estcool9/nuit-de-l-info-2026/pull/19#issuecomment-7394024530) passed its gate but reported **0.0% coverage on new code**; this is not an overall coverage value. Automatic analysis does not import the CI LCOV report. A coverage-aware CI analysis and a verified official main scan are still required before claiming Toyota coverage points.

## Commit strategy

The brief requires at least 20 commits during the night and awards Heijunka points for regular distribution. Do not create empty commits or change formatting only to inflate the count.

Use small, meaningful steps:

- one tested module or improvement per commit;
- keep commits spread across the event;
- record the first Sonar baseline early;
- after a regression, fix it in the next meaningful commit;
- keep the final scan green.

The Toyota rhythm script currently counts reachable commits with git rev-list --count HEAD and exports the full git log. The eligibility text specifically says 20 commits during the night. Treat the eligibility wording as authoritative; do not rely on an old repository history to satisfy it.

## Branch protection

Main is protected by mandatory pull requests, Project CI and SonarCloud Code Analysis with strict up-to-date checks. The local CI enforces the 80% line coverage threshold.

The Toyota caller's push-only trigger means its own status is not available before merge. Confirm the expected branch-protection setup with the organiser before claiming the Toyota Quality Gate itself blocks PR merges.

## Safety

Do not put the SonarCloud token in code, logs, screenshots or issues. Store it only as GitHub Actions secret SONAR_TOKEN. Never share the registration hash outside the generated workflow.
