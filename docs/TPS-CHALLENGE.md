# Toyota TPS challenge

Official source: https://www.nuitdelinfo.com/defis/01a22d66-47a5-78af-bc8f-61b1e59273e3  
Challenge repository: https://github.com/Haingue/nuitdelinfo2026  
Leaderboard: https://haingue.github.io/nuitdelinfo2026/

Research date: 4 December 2026 UTC.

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

The organizer corrected the [team record](https://github.com/Haingue/nuitdelinfo2026/blob/20a9c303766c398c0c3bb728c23c4c2e4d6e4c72/teams/esione.yml) to this repository and [regenerated the personalized caller](https://github.com/Haingue/nuitdelinfo2026/issues/78#issuecomment-7395720711) on 3 December 2026 at 23:34:13 UTC. An exact copy is proposed in [PR #28](https://github.com/Estcool9/nuit-de-l-info-2026/pull/28) for `.github/workflows/appeler-tps-challenge.yml`, not yet merged. The earlier caller bound to the organizer's repository must never be used.

The [official snapshot at 23:57:53 UTC](https://github.com/Haingue/nuitdelinfo2026/blob/20a9c303766c398c0c3bb728c23c4c2e4d6e4c72/data/leaderboard.json) references the correct repository and reports `eligible: true`, rank 25, 60.64 points and 61 commits. This verifies the published entry, not completion of every integration prerequisite. Installation and successful official execution of the caller remain to be verified.

### Measured gaps in that snapshot

| Quality criterion | Measured result | Points | Maximum |
|---|---|---:|---:|
| SonarCloud Quality Gate | Green | 20 | 20 |
| Maintainability | A | 15 | 15 |
| Security | C | 3 | 10 |
| SonarCloud coverage | No measure | 0 | 10 |
| Official dependency report | Unavailable | 0 | 5 |
| **Quality total** | | **38** | **60** |

The official dependency fields were `critical: -1` and `high: -1`, indicating missing evidence, not detected vulnerabilities. The scorer reads `test-results` and `trivy-report` artifacts from the exact official workflow name; our Project CI artifacts do not replace them. The 22 missing quality points identified the immediate engineering priorities. This table is the historical baseline, not a current ranking after the corrections.

The [configuration run on 4 December at 00:21 UTC](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235545458) confirmed the existing token's authorization and disabled automatic analysis. The [PR #28 scanner](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235664251) then imported LCOV and measured 93.6% SonarCloud coverage. Its red gate is limited to the mandatory caller's `@v1` reference; the organizer-approved exception below must be reviewed before merging.

Remaining integration checks:

1. Complete the narrowly scoped, organizer-approved issue review described in [SONAR-HANDOFF.md](SONAR-HANDOFF.md), preserving main's required SonarCloud check.
2. Verify a fresh successful PR analysis, then merge the exact corrected caller through the protected process.
3. Inspect the official run on main: caller conformity, tests, LCOV import, dependency audit and the actual SonarCloud Quality Gate.
4. Verify the next published leaderboard entry and keep its timestamp with any reported score.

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

### Organizer-approved exception for the required tag

The generated caller deliberately references the organizer's workflow with `@v1`. SonarCloud flags this as `githubactions:S7637` because a mutable tag is not an immutable commit pin. In [Toyota issue #80](https://github.com/Haingue/nuitdelinfo2026/issues/80#issuecomment-7395102963), the organizer explicitly permits accepting this one issue so that the required caller can remain unchanged. The same comment states that accepting or ignoring any other issue will incur a 100-point penalty.

The [review run](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47238119792) verified that rule, project, caller file and line, PR context and exact source content before accepting the single authorized issue at 00:43 UTC on 4 December. Its Sonar comment records the organizer's approval and verified source revision. No other issue was accepted, and no false-positive classification, source exclusion or quality-profile change was used. The gate remains required, and a fresh analysis must confirm its actual result. The procedure and evidence are in [SONAR-HANDOFF.md](SONAR-HANDOFF.md).

The organizer's scanner can finish successfully even when the Quality Gate is red. A successful process exit or workflow job is not proof of a green gate. Inspect the actual SonarCloud gate result and official scoring evidence for the relevant main revision.

The current public README and reusable workflow were reviewed. The caller template shown by the registration bot contains only:

- push to main
- workflow_dispatch

The challenge prose also says main must be protected so a red Quality Gate blocks a merge. A push-only caller runs after a merge to main, so that caller alone cannot provide a pre-merge status check. Do not change the generated workflow. The repository requires Project CI and the SonarCloud Code Analysis PR check. The active PR-only CI scanner is documented in [SONAR-HANDOFF.md](SONAR-HANDOFF.md); it must not replace or alter the organizer's main caller.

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

Vitest's LCOV coverage and SonarCloud's measured coverage are separate evidence. The [PR #19 SonarCloud result](https://github.com/Estcool9/nuit-de-l-info-2026/pull/19#issuecomment-7394024530) historically reported 0.0% coverage on new code under automatic analysis. The [PR #28 CI analysis](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235664251) now imports LCOV and measures 93.6% SonarCloud coverage. A verified official main scan and updated leaderboard are still required before claiming Toyota coverage points.

The existing Vitest script accepts the factory's coverage arguments, and the matching V8 provider generates LCOV. Project CI installs dependencies with `npm ci --ignore-scripts` to prevent dependency lifecycle scripts from executing. This does not alter the organizer's workflow or its own installation policy.

## Commit strategy

The brief requires at least 20 commits during the night and awards Heijunka points for regular distribution. Do not create empty commits or change formatting only to inflate the count.

Use small, meaningful steps:

- one tested module or improvement per commit;
- keep commits spread across the event;
- record the first Sonar baseline early;
- after a regression, fix it in the next meaningful commit;
- keep the final scan green.

The Toyota rhythm script currently counts reachable commits with git rev-list --count HEAD and exports the full git log. The eligibility text specifically says 20 commits during the night. Treat the eligibility wording as authoritative; do not rely on an old repository history to satisfy it.

The [current scoring implementation](https://github.com/Haingue/nuitdelinfo2026/blob/20a9c303766c398c0c3bb728c23c4c2e4d6e4c72/scoring/scoring.py) calculates progression from the difference in delivery-quality points, capped at 20 points for a gain of 30. The team history retains snapshots from before the repository correction. Those earlier entries describe the wrong repository, so the entire computed progression must not be presented as improvement measured on our source code. Never manufacture a regression, alter history or inflate commits to increase Kaizen points.

## Branch protection

Main is protected by mandatory pull requests, Project CI and SonarCloud Code Analysis with strict up-to-date checks. The local CI enforces the 80% line coverage threshold.

The Toyota caller's push-only trigger means its own status is not available before merge. Confirm the expected branch-protection setup with the organiser before claiming the Toyota Quality Gate itself blocks PR merges.

## Safety

Do not put the SonarCloud token in code, logs, screenshots or issues. Store it only as GitHub Actions secret SONAR_TOKEN. Never share the registration hash outside the generated workflow.
