# Scoring observations

These observations explain the published `esione` snapshot at **2026-12-04 01:31:14 UTC**, using organizer revision [`663a6e7`](https://github.com/Haingue/nuitdelinfo2026/tree/663a6e7277420dd7fd4f8b5f6e1722ae94d3f1e4). They do not award points or predict a later rank. The [published data](https://github.com/Haingue/nuitdelinfo2026/blob/663a6e7277420dd7fd4f8b5f6e1722ae94d3f1e4/data/leaderboard.json) records **88.45 points, rank 13 of 52, eligibility true and delivery quality 60/60**.

## Why the published net bonus is zero

The [scorer](https://github.com/Haingue/nuitdelinfo2026/blob/663a6e7277420dd7fd4f8b5f6e1722ae94d3f1e4/scoring/scoring.py#L361-L369) adds five points when none of the selected completed official workflows failed. It then subtracts five when the last two **already archived totals** show a decrease. The new result is [appended to history](https://github.com/Haingue/nuitdelinfo2026/blob/663a6e7277420dd7fd4f8b5f6e1722ae94d3f1e4/scoring/scoring.py#L521-L531) only after this calculation.

| Archived snapshot, UTC | Total |
| --- | ---: |
| 00:43:16 | 77.45 |
| 01:15:54 | 77.41 |
| 01:31:14, the new published result | 88.45 |

Source: [pinned score history](https://github.com/Haingue/nuitdelinfo2026/blob/663a6e7277420dd7fd4f8b5f6e1722ae94d3f1e4/data/scores-history.json). When calculating the 01:31 result, the code compared **77.41 with 77.45**. That earlier decrease triggered the historical-drop penalty, offsetting the five-point clean-run bonus: **+5 − 5 = 0**. This explains the published component even though delivery quality had reached 60/60. It is an implementation observation, not a claim that another score has already been published.

## Why resilience remains zero after a red gate

The [published criterion](https://github.com/Haingue/nuitdelinfo2026/blob/663a6e7277420dd7fd4f8b5f6e1722ae94d3f1e4/README.md#L205-L210) describes a red Sonar Quality Gate returning green. The [implementation](https://github.com/Haingue/nuitdelinfo2026/blob/663a6e7277420dd7fd4f8b5f6e1722ae94d3f1e4/scoring/scoring.py#L339-L350) instead looks for GitHub workflow conclusions equal to `failure`, followed by a completed conclusion other than `failure`. Each such sequence contributes 2.5 points, capped at ten. It selects the exact official caller workflow name and does not inspect Sonar gate artifacts for this calculation.

The executed [organizer scanner](https://github.com/Haingue/nuitdelinfo2026/blob/58c41caac5ddb670f5406758241da9e24a8191cb/quality_factory/sonar.py#L340-L357) checks and exports the gate, but returns success when the scanner process succeeds, independently of the gate result. Our immutable reports demonstrate the distinction:

| Official main run | GitHub conclusion | Sonar report |
| --- | --- | --- |
| [47240827080](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47240827080), `3edde662` | success | [ERROR](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47240827080/artifacts/15790814971) |
| [47243533287](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47243533287), `1ef2a015` | success | [OK](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47243533287/artifacts/15793800334) |

Both workflow conclusions were successful, so this real gate transition contributes zero recoveries under the inspected algorithm. The episode was resolved by the [explicitly authorized review](https://github.com/Haingue/nuitdelinfo2026/issues/80#issuecomment-7395102963) of the mandatory caller warning, not by changing the generated caller. Whether that administrative recovery qualifies for resilience credit is an organizer decision; no entitlement or corrected total is claimed.

## Organizer clarification

The team raised [Toyota issue #131](https://github.com/Haingue/nuitdelinfo2026/issues/131) on **4 December 2026 at 01:53:41 UTC**, asking whether the intended recovery signal is the workflow conclusion or the actual Quality Gate. The issue includes the source references, both report artifacts and the authorized-exception context.

No intentional failure, rewritten history or altered official caller was introduced. Published rankings remain separate from newer scans and from any unresolved scoring clarification. See [release evidence](RELEASE-EVIDENCE.md) for the measured software-quality results.
