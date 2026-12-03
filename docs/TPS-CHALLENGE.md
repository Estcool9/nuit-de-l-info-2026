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

1. Create a SonarCloud account using GitHub.
2. Import this public repository into SonarCloud.
3. Record the exact SonarCloud organization key shown in the URL.
4. Generate a SonarCloud access token.
5. Open the Toyota registration issue: https://github.com/Haingue/nuitdelinfo2026/issues/new?template=inscription.yml
6. Enter the team name, this repository URL and the SonarCloud organization key.
7. Wait for the registration bot to reply with the personalized caller workflow.
8. Add the returned block as .github/workflows/appeler-tps-challenge.yml, exactly as supplied.
9. Add the repository secret SONAR_TOKEN.
10. Push to main and verify the first official scan.

The exact team name and SonarCloud organization key remain unverified. Do not guess them or create a fake identity hash. See [SONAR-HANDOFF.md](SONAR-HANDOFF.md) for the current registration status and CI transition.

## Critical workflow rule

The Toyota registration bot generates a team-specific workflow file. The reusable workflow performs these checks:

- fetches the team record from the Toyota repository;
- validates the identity hash and SonarCloud organization;
- extracts and compares the generated caller block;
- checks that the repository is public;
- runs tests and generates coverage;
- scans with SonarCloud and enforces the Quality Gate;
- audits dependencies;
- exports commit history for Heijunka.

**Never edit, reformat, rename or add triggers to the generated caller workflow.** The conformance script hashes the normalized content and rejects a mismatch.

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
