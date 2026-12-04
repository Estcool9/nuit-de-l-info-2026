# Release evidence and Kaizen record

## Verified delivery checkpoint — `bbd9a547`, 4 December 2026

This checkpoint covers [`bbd9a547a4d030a2363fd115ed260c39ab242752`](https://github.com/Estcool9/nuit-de-l-info-2026/commit/bbd9a547a4d030a2363fd115ed260c39ab242752), including the shuffled quiz from [PR #49](https://github.com/Estcool9/nuit-de-l-info-2026/pull/49) and the offline collection export from [PR #50](https://github.com/Estcool9/nuit-de-l-info-2026/pull/50). The reviewed PR #50 head `ba4cdf17cd8945edf053d93ae259ef4a7f63819c` and merged main share tree `2ae6ba13bc715b4ffe17fc8a8b833ed527a7d726`. The [structured receipt](evidence/2026-12-04-bbd9a547.json) ties the observations to this source and their own timestamps; it does not presume which revision a later deployment serves.

| Evidence | Verified result |
| --- | --- |
| [Main Project CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47249091022) | **94 test cases in 18 files**; installation with `npm ci --ignore-scripts`, lint, type checking, production build, one production smoke test and npm audit passed |
| [Main CodeQL](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47249090819) | Success on exact `bbd9a547` |
| [Official Toyota run](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47249092293) | Completed successfully at **02:10:08 UTC**; the actual Sonar artifact records **gate OK, all six conditions passed, 95.1% overall coverage and 96.7% new-code coverage** |
| [Sonar report](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47249092293/artifacts/15797370911) | Maintainability, security and reliability **A**; zero bugs, code smells, vulnerabilities, debt, duplicated-line density and report errors |
| [Official tests](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47249092293/artifacts/15798835322) and [Trivy](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47249092293/artifacts/15798880329) | Tests passed; zero critical, high or total dependency vulnerabilities and zero secrets |
| Native deployment | GitHub webhook deployment finished at **02:08:41 UTC** for `bbd9a547` |
| External HTTPS observation | **Ten checks passed at 02:11:42.149837 UTC**; served HTML, JavaScript and CSS matched the separately rebuilt source byte for byte by SHA-256 |
| Focused desktop browser observation | Ten quiz, export-payload and passport checks completed **before 02:14:21 UTC**; saved-file completion remains unverified as detailed below |

All five official artifact ZIP digests and the [Project CI evidence digest](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47249091022/artifacts/15798205558) were verified against GitHub metadata. Public Sonar analysis `1ca77740-0b50-4765-9351-f7896ea23dba`, dated **02:08:54 UTC**, names this exact revision. The official test report's `tests_run: 18` counts test files; the 94 individual cases are verified in the Project CI log.

### Coverage and delivered files

| Vitest measure | Exact count | Reported percentage |
| --- | ---: | ---: |
| Lines | 234/243 | 96.29% |
| Branches | 175/188 | 93.08% |
| Statements | 260/276 | 94.20% |
| Functions | 83/89 | 93.25% |

The percentages preserve the tool's displayed values. SonarCloud's coverage measure is recorded separately above. The npm audit reports zero vulnerabilities at every severity.

| Served file | Bytes | SHA-256 |
| --- | ---: | --- |
| `/` | 1149 | `eda374e1e876c0a410a7f60f8e3e4cd906fa2a5c7add35600bf818e2d4f7cd46` |
| `/assets/index-D_0PrcEw.js` | 238922 | `b698ac88dc2c336b712a36ecd46c1d74f069324becac74adc08ff8d304a22ce9` |
| `/assets/index-BxGPtGDG.css` | 3645 | `a4b9fa284980c79cb1f68f7194854f194cb6f7842ff5a4fd868dd53cfd6b1dbf` |

The collection is generated as plain text in the browser from published cards whose quality checks remain valid. It preserves their source links, transmission questions and explicit fiction label; the file describes publication as a simulation, not a certification. The quiz chooses an order at the start of a session and again on restart; a particular reshuffle is not guaranteed to produce a different order.

### Browser observations and export limit

The final production session observed all five exhibits in the shuffled quiz, a stable order while answering, a fresh permutation and cleared score after restart, and correct fiction feedback after identifying the fictional exhibit by name. Keyboard publication made the export link available; revoking a required check removed it when no valid publication remained. The rendered historical payload retained the CERN source, narrative and question. The separately inspected fictional payload retained its non-prediction notice and excluded the invalidated CERN card. Returning home cleared both quiz and passport state.

The rendered export uses `data:text/plain;charset=utf-8` and filename `andon-2046-carnet.txt`. **Saved-file completion was not verified.** No native download event was observed within 15 seconds after Enter; the supported direct-download helper then rejected the `data:` URL because its protocol policy permits only HTTP(S). No workaround was attempted. These observations establish the payload, MIME type, filename, publication eligibility and revocation behavior; they do not establish that a file was saved.

No application-origin console errors were observed in this desktop session; 36 browser-extension errors were excluded. This focused check is not a mobile or full WCAG audit. The clean homepage was left available for review.

The later dependency-grouping change in [PR #51](https://github.com/Estcool9/nuit-de-l-info-2026/pull/51) is a separate configuration follow-up, described below. The recorded software-quality measurements do not establish a new leaderboard position; [scoring observations](SCORING-OBSERVATIONS.md) keep the published snapshot and organizer clarification separate.

## Verified HTML follow-up — `4aba3f89`, 4 December 2026

[PR #44](https://github.com/Estcool9/nuit-de-l-info-2026/pull/44) added two source-link regression checks. [PR #48](https://github.com/Estcool9/nuit-de-l-info-2026/pull/48) added a French noscript explanation and its source-presence check. Their integrated main revision is [`4aba3f89`](https://github.com/Estcool9/nuit-de-l-info-2026/commit/4aba3f89ad6283b6f76be17ac4c1941e5248b19b). The [structured receipt](evidence/2026-12-04-4aba3f89.json) binds the following observations to that exact source.

| Evidence | Verified result |
| --- | --- |
| [Project CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47248339660) | 91 tests in 17 files; 96.06% reported line coverage (220/229); 92.77% branches; install, lint, typecheck, build and one production smoke test passed; npm audit zero vulnerabilities |
| [CodeQL](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47248339788) | Success on exact `4aba3f89` |
| [Official Toyota run](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47248340282) | Completed successfully at 02:04:26 UTC; actual Sonar gate OK, all six conditions passed, overall coverage 94.9%, new-code coverage 96.5%, maintainability/security/reliability A, zero bugs, smells, vulnerabilities and debt |
| Official tests and Trivy | Tests passed; zero high, critical or total dependency vulnerabilities and zero secrets; all five artifact ZIP digests verified |
| Production | Native deployment finished at 02:02:59 UTC; ten external HTTPS checks passed at 02:03:42.358240 UTC |

The served HTML is **1149 bytes**, SHA-256 `ab7a0e31dcd1c66ee15765112068ed5adce296d6dee301a7256d049e3988983e`, and includes the noscript message. Its bytes match the separately rebuilt revision. Served JavaScript and CSS retain exactly the paths and hashes documented in the `ee109c04` milestone below. The earlier interactive browser observations therefore cover the same JavaScript/CSS; no new browser session with JavaScript disabled is claimed.

### Dependency-update prevention

Standalone major updates [#45](https://github.com/Estcool9/nuit-de-l-info-2026/pull/45), [#46](https://github.com/Estcool9/nuit-de-l-info-2026/pull/46) and [#47](https://github.com/Estcool9/nuit-de-l-info-2026/pull/47) were closed after their existing Project CI runs failed installation with peer-version conflicts. The subsequent [PR #51](https://github.com/Estcool9/nuit-de-l-info-2026/pull/51), merged at 02:09:35 UTC, groups Vite, its React plugin, Vitest and `@vitest/*` in one `build-test-toolchain` group for joint major, minor and patch update review. These packages are excluded from the generic development-update group. The change does not upgrade installed packages, change the lockfile or disable security updates. Ordinary validation gates still determine whether each proposed toolchain upgrade is compatible; the exact mandatory Toyota caller remains protected from Dependabot edits and remains scanned by SonarCloud.

## Verified milestone — `ee109c04`, 4 December 2026

This record covers source [`ee109c042c173f33209715223e126a4a28016bfe`](https://github.com/Estcool9/nuit-de-l-info-2026/commit/ee109c042c173f33209715223e126a4a28016bfe) at the observation times below. Its reviewed [PR #43](https://github.com/Estcool9/nuit-de-l-info-2026/pull/43) head was `b70dc0f4e86562a69ef9e80e70570d7d1aa18371`; both revisions have tree `2eadbde7b94e171607b0c29461ff0fe2394067a7`. Later commits and deployments require their own evidence. The [structured receipt](evidence/2026-12-04-ee109c04.json) preserves the CI, official reports, deployment, HTTPS hashes and browser observations for this milestone.

| Evidence | Verified result | Source |
| --- | --- | --- |
| Main Project CI | 88 test cases in 15 files; install, lint, type checking, build, one production smoke test and npm audit passed | [Run 47247083228](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47247083228), [verified quality artifact](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47247083228/artifacts/15794827070) |
| Main CodeQL | Success on exact `ee109c04` | [Run 47247083187](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47247083187) |
| Official Toyota analysis | Gate OK, all six conditions passed; 94.9% overall coverage and 96.5% new-code coverage; maintainability, security and reliability A; zero bugs, code smells, vulnerabilities, debt and report errors | [Sonar artifact](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47247084116/artifacts/15794279837) |
| Official tests and dependencies | Test report passed; Trivy found zero critical, high or total vulnerabilities and zero secrets | [Tests](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47247084116/artifacts/15792528591), [Trivy](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47247084116/artifacts/15794827179) |
| Production observation | Native deployment completed at 01:53:31 UTC; ten external HTTPS checks passed at 01:54:44.444020 UTC; both served asset hashes matched the verified build | [Structured receipt](evidence/2026-12-04-ee109c04.json) |
| Desktop browser observation | Thirteen focused navigation, filter, quiz and passport checks completed before 01:56:51 UTC at 1363 × 936 CSS pixels | [Structured receipt](evidence/2026-12-04-ee109c04.json) |

The [official run](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47247084116) completed at **01:54:47 UTC**. Its public Sonar analysis `ace86da8-e66c-42e9-8201-83cc0952b270`, dated **01:53:35 UTC**, confirms the exact source revision. All five official artifact ZIP digests and the Project CI artifact digest were verified against GitHub metadata. The official test report's `tests_run: 15` counts Vitest test files; the 88 individual cases come from the Project CI log.

### Coverage and production assets

| Vitest measure | Covered / total | Reported percentage |
| --- | ---: | ---: |
| Lines | 220 / 229 | 96.06% |
| Statements | 244 / 260 | 93.84% |
| Branches | 167 / 180 | 92.77% |
| Functions | 74 / 80 | 92.50% |

These percentages preserve the tool's report. Official LCOV contains the same line, branch and function counts; Sonar coverage is a separate measure. The quality artifact includes LCOV, coverage JSON, the CycloneDX SBOM and an npm audit with zero vulnerabilities. Built assets are verified separately through the HTTPS receipt:

| Served asset | Bytes | SHA-256 |
| --- | ---: | --- |
| `/assets/index-BCeXG_o6.js` | 237439 | `88ef3c3a831bd88b6ea973f49dd09e99df4f87109daab1100a69be823de695db` |
| `/assets/index-BxGPtGDG.css` | 3645 | `a4b9fa284980c79cb1f68f7194854f194cb6f7842ff5a4fd868dd53cfd6b1dbf` |

### Observed visitor behavior

The final browser state was a clean homepage. The timestamp **01:56:51 UTC is an upper bound on completion**, not an invented exact interaction time.

- Enter on each section shortcut moved to its heading; the following Tab reached the **Tout** filter or the first **Fait** answer.
- Documented, imagined and all timeline filters showed their expected groups. The selected filter retained its pressed state and visible yellow border.
- Two correct quiz answers produced two points and two answers. A locked answer could not be changed. Restart cleared score, answers, revealed sources, pressed and disabled states while retaining focus.
- A fresh attempt with an incorrect historical answer and a correct future-fiction answer displayed **1/5 and two answers**, with independent feedback. Fiction remained explicitly a non-prediction without a historical-source link.
- The skip link focused `main#contenu`. Keyboard passport publication and immediate revocation worked independently of quiz state. Reload cleared the session state.
- No horizontal overflow was observed: document scroll width 1348 pixels, viewport 1363 pixels. Captured application-origin console errors: zero; 42 unrelated browser-extension errors were excluded.

This is a focused desktop check. No mobile-device, full assistive-technology or WCAG conformance audit is claimed.

### Published score remains a separately dated observation

The [published 01:31:14 UTC snapshot](https://github.com/Haingue/nuitdelinfo2026/blob/663a6e7277420dd7fd4f8b5f6e1722ae94d3f1e4/data/leaderboard.json) records **13th of 52, 88.45 points, eligibility true and delivery quality 60/60**. It predates this release and uses 93.7% Sonar coverage. No new score is derived from the newer 94.9% analysis. [Scoring observations](SCORING-OBSERVATIONS.md) explain the historical-drop penalty and the workflow-versus-gate question raised in [Toyota issue #131](https://github.com/Haingue/nuitdelinfo2026/issues/131), without claiming additional points.

Subsequent contributions were merged separately: test-only [PR #44](https://github.com/Estcool9/nuit-de-l-info-2026/pull/44) at `1de335a526e46d16522e4febd05d1be93008d28a`, and the no-JavaScript HTML fallback in [PR #48](https://github.com/Estcool9/nuit-de-l-info-2026/pull/48) at `4aba3f89ad6283b6f76be17ac4c1941e5248b19b`. The 88-test result above belongs to `ee109c04`; verification of later main revisions must be recorded separately.

---

## Earlier verification records — preserved history

The remaining record is retained unchanged from the preceding documentation baseline. Its descriptions of a current or final release refer to those earlier dated observations, including `550d2286`; they do not describe every later deployment.

Updated on 4 December 2026 UTC. Each result below belongs to a named source revision and observation time. Local checks, official Toyota analysis and published leaderboard snapshots are separate evidence.

## Current verified status — 4 December 2026

| Evidence | Latest verified result | Source |
| --- | --- | --- |
| Published leaderboard | **88.45 points; rank 13 of 52; eligibility true; delivery quality 60/60**, snapshot 01:31:14 UTC | [Pinned official snapshot](https://github.com/Haingue/nuitdelinfo2026/blob/663a6e7277420dd7fd4f8b5f6e1722ae94d3f1e4/data/leaderboard.json) |
| Latest inspected official main report | **Quality Gate `OK`, 94.7% Sonar coverage, ratings A/A/A and zero issues**, final runtime source `550d2286`; Toyota run completed at 01:39:47 UTC | [Toyota report](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244983300/artifacts/15792188616) |
| Final runtime verified in production | Source `550d2286`, deployed at 01:38:37 UTC; HTTP page, health and assets returned 200; archive focus, native selector and quiz verified at 01:38–01:39 UTC | [Application](https://nuit-info.est1.dev/), detailed evidence below |
| Final runtime integration | PRs #31, #34, #35, #36 and #37 are integrated; combined source `550d22863318d3dc0277e534f2e9e46e9f10459e` includes the museum, focus navigation, readiness fix, regression suite, timeline and quiz | [Final source](https://github.com/Estcool9/nuit-de-l-info-2026/commit/550d22863318d3dc0277e534f2e9e46e9f10459e) |

The published score, the latest inspected analysis and the browser-verified source are intentionally identified separately. A red result in the historical record below does not describe the current verified gate.

## Final runtime release — `550d2286`

The final combined runtime revision includes the museum, source links, archive focus, chronological view, fact-or-fiction quiz and expanded regression coverage. Every result in the following table belongs to source `550d22863318d3dc0277e534f2e9e46e9f10459e`.

| Evidence | Verified result | Source |
| --- | --- | --- |
| Project CI | 85 test cases in 14 files; lint, type checking, build, production HTTP smoke test and npm audit passed | [Run](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244982915), [quality-evidence](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244982915/artifacts/15793157014) |
| Vitest coverage | Lines 95.89% (210/219); statements 93.49% (230/246); branches 92.69% (165/178); functions 91.66% (66/72) | [CI evidence](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244982915/artifacts/15793157014), [official LCOV](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244983300/artifacts/15794191152) |
| Official Toyota Sonar | Gate `OK` at 01:39:17 UTC; coverage 94.7%; new-code coverage 96.4%; maintainability, reliability and security A; zero bugs, vulnerabilities, code smells, duplication and issues | [sonar-analysis-report](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244983300/artifacts/15792188616) |
| Official tests and dependency scan | Test result `passed`, zero failures; Trivy found zero vulnerabilities and zero secrets on exact source `550d2286` | [test-results](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244983300/artifacts/15793801973), [trivy-report](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244983300/artifacts/15793522047) |
| Native webhook deployment | Finished at 01:38:37 UTC; production source `550d22863318d3dc0277e534f2e9e46e9f10459e` | [Source](https://github.com/Estcool9/nuit-de-l-info-2026/commit/550d22863318d3dc0277e534f2e9e46e9f10459e), deployment `qvocokeby9rusmojp87nbspr` |

The official test artifact's `tests_run: 14` counts test files, whereas Project CI records 85 individual cases. The official run finished successfully at 01:39:47 UTC. The actual Sonar report was inspected independently of that workflow status, and the caller remained byte-for-byte unchanged. The official coverage and Sonar report artifacts are configured to expire on 5 December; this document preserves the observed results and source references without claiming those temporary downloads are permanent.

### Production verification

The page, `/health` and both referenced assets returned HTTP 200. The served assets matched the final CI build:

| Asset | Bytes | SHA-256 |
| --- | ---: | --- |
| `/assets/index-hyct2W6Z.js` | 207039 | `b8373b88a0a7b7a115aa1d735764f9ca86c94eff5bcf475587d894093932efaa` |
| `/assets/index-DAeSkY3A.css` | 3449 | `175b3eca2ece45fded62d9b90bbc77c9b9650848a2e488f705860d0f7e9ee81b` |

Browser checks at 01:38–01:39 UTC confirmed archive selection focuses and scrolls the new story heading into view, Tab continues to its source, and keyboard selection in the native selector retains focus on the selector. The new quiz accepted a correct historical answer and displayed its source, retained keyboard focus, rejected changing an already answered item, displayed a correction and source after a wrong answer, and explicitly identified the future story as fiction without a historical source link. Its polite live feedback, pressed state and disabled state were verified in the DOM. The timeline groups historical sources separately from fiction; its source links were navigable by keyboard. At the observed 1348 px desktop width, the page did not overflow horizontally.

The earlier production check at `b23a1bd2` verified publication blocking before three checks, immediate revocation after removing a check, and independent state between stories; the final focused check verified navigation after the timeline and quiz were integrated. These are targeted desktop checks. No mobile-device or complete assistive-technology audit is claimed.

## Integration history — 4 December 2026

| Item | Verified state | Evidence |
| --- | --- | --- |
| Registration | Team `esione` is bound to `Estcool9/nuit-de-l-info-2026`, organization `estcool9` | [Organizer confirmation](https://github.com/Haingue/nuitdelinfo2026/issues/78#issuecomment-7395720711) |
| CI analysis mode | Automatic analysis disabled at 00:21 UTC; PR analysis imports LCOV | [Configuration run](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235545458), [first coverage-aware PR scan](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235664251) |
| Required caller exception | The organizer-authorized `githubactions:S7637` issue on PR #28 was reviewed at 00:43 UTC; caller content stayed unchanged | [Scoped review run](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47238119792) |
| Official caller installation | PR #28 merged at 01:07 UTC as `3edde6625499f9b86e2d8ee55e8722dea9b0668d` | [Merge commit](https://github.com/Estcool9/nuit-de-l-info-2026/commit/3edde6625499f9b86e2d8ee55e8722dea9b0668d) |
| Initial official main execution (historical) | Completed successfully on `3edde662` after caller installation; report predates main exception acceptance | [Toyota run 47240827080](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47240827080) |
| Museum changes merged | PR #31 merged at 01:30:02 UTC as `b23a1bd21a173f0682143c389e2163c22a5d17f4`; includes PRs #30, #32, #33 and preserves the readiness fix from #34 | [Merge commit](https://github.com/Estcool9/nuit-de-l-info-2026/commit/b23a1bd21a173f0682143c389e2163c22a5d17f4) |
| Protected PR checks | Project CI, SonarCloud Code Analysis, scanner Quality Gate and CodeQL all passed on exact head `585e0347d4402133d8dc29eeee305e5b6794eb80` | [Project CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47243574468), [Sonar](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47243574369), [CodeQL](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47243574281) |
| Initial official main analysis before the approved review (historical) | 93.6% coverage; maintainability A and reliability A; security C and Quality Gate `ERROR` for the sole required-caller `githubactions:S7637` finding. Superseded by the verified green reports above | [Toyota run 47242424499](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47242424499) |
| Official tests and dependency scan | Tests passed; Trivy reported 0 high and 0 critical vulnerabilities | [Toyota run 47242424499](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47242424499) |

The caller exception reviewed on PR #28 did not transfer to the main analysis. The separate [guarded main review](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47243015698) accepted finding `AaI-pA93B3P1WTvUDX9I`, against exact source `3edde662`, at 01:23:10 UTC. A subsequent SonarCloud API readback returned Quality Gate `OK`, 93.6% coverage, security A, maintainability A and zero open issues. Both official runs above completed successfully and their test/Trivy artifacts are usable. Their Sonar reports were generated before acceptance and still record the earlier red gate. The fresh [museum Toyota report](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244004919/artifacts/15792711217), generated for `b23a1bd2`, subsequently records a green gate and 93.9% Sonar coverage.

## Earlier museum release evidence — `b23a1bd2`

The [museum delivery in PR #31](https://github.com/Estcool9/nuit-de-l-info-2026/pull/31) combines the compatible tooling update, French terminal text and accessible archive navigation, with the independently merged readiness fix from PR #34.

| Evidence | Verified result | Source |
| --- | --- | --- |
| Project CI | 54 tests in 8 files; lint, type checking, build, HTTP smoke test and npm audit passed; zero audit vulnerabilities | [Run 47244004559](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244004559), [quality-evidence](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244004559/artifacts/15793090957) |
| Vitest coverage | Lines 95.60% (196/205); statements 93.07%; branches 91.25%; functions 90.16% | [CI job](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244004559/job/144742288081), [official LCOV](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244004919/artifacts/15794410288) |
| Official Toyota Sonar report | Gate `OK`; coverage 93.9%; new-code coverage 95.6%; maintainability, reliability and security A; zero issues and duplication | [Report](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244004919/artifacts/15792711217) |
| Production deployment | Native webhook deployment finished at 01:31:49 UTC; HTTP health check 200; browser loaded JavaScript `index-Cwzx5Uw-.js` and CSS `index-CpZ508kE.css` | [Application](https://nuit-info.est1.dev/), source `b23a1bd21a173f0682143c389e2163c22a5d17f4` |

Between 01:32 and 01:33 UTC, the production browser confirmed that selecting an archive card moves focus to the new story heading and brings it into view. Tab continues to its official source; selecting the active card works too. Keyboard changes in the native selector keep focus on that selector. Returning to a story preserves its checked criteria independently of the others. Publication stays disabled before all three checks, increments the published count after validation, and is revoked immediately when a check is removed. The 2046 story is clearly identified as fiction. No application error was observed in the consulted browser logs; the only recorded messages came from the browser extension. This is a focused desktop interaction check, not a full mobile or assistive-technology audit.

## Published leaderboard evidence

The [01:31:14 UTC snapshot](https://github.com/Haingue/nuitdelinfo2026/blob/663a6e7277420dd7fd4f8b5f6e1722ae94d3f1e4/data/leaderboard.json) records **88.45 points, rank 13 of 52, eligibility true and quality 60/60**. Its coverage measure is 93.7%, before the newer museum report above. Progression contributes 20 points, recoveries 0, regularity 8.45 and net bonuses/penalties 0. Keep this score tied to its published timestamp and source revision; a newer successful scan alone is not a newer ranking.

The later combined runtime is verified separately in the final release section above.

## Historical release — 3 December 2026

Evidence snapshot for commit `b25fa4be1c4b096185066722b0751718323a721c`. Production verification completed at 22:43:52.809 UTC. The following measurements describe that earlier revision; they are retained for the improvement history.

### Verified deployment

The native GitHub App webhook deployed that release to https://nuit-info.est1.dev/ successfully at 22:40:54 UTC; an explicitly requested recovery deployment of the same commit also finished at 22:41:01 UTC. The application reported `running:healthy` at that observation.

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

These are the measured values for the tested application and server scope at the release commit. They are separate from SonarCloud's imported coverage. The [PR #21 SonarCloud comment](https://github.com/Estcool9/nuit-de-l-info-2026/pull/21#issuecomment-7394495213) reports a passed Quality Gate with **0.0% coverage on new code** under the automatic analysis active at that time. That PR metric is not overall coverage, and no official Toyota coverage score is claimed.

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

## Earlier delivered improvements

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

Each listed PR had successful Project CI and SonarCloud Code Analysis checks before merging. That release also passed CodeQL. The 80% line threshold is a guardrail; the measured coverage for the release is reported above.

## Production rhythm

The inspected GitHub main history contained 57 reachable commits as of release commit `b25fa4be1c4b096185066722b0751718323a721c`, from 19:51:47 to 22:39:19 UTC on 3 December. This includes merge commits. The official batch determines event eligibility and the Heijunka score using its own window and calculation. Do not manufacture timestamps, empty commits or artificial regressions. The initial official score and official recovery count were not available at that historical observation.

## Main protection

Verified rules on main:

- Pull requests required, strict up-to-date status checks.
- Project CI and SonarCloud Code Analysis required.
- No branch deletion or non-fast-forward update.
- No bypass was configured for the SonarCloud ruleset.

## Historical scorecard — 3 December 2026, 22:43 UTC

This table preserves what was known at the earlier release. The current integration state is recorded at the top of this document.

| Official criterion | Target | Evidence at that timestamp |
| --- | --- | --- |
| Quality Gate | Green on main | PR decoration successful; official main scan not verified |
| Maintainability | A | Official metric not verified |
| Security | A | npm audit gate and CodeQL successful; official metric not verified |
| Coverage | At least 60% | Vitest measured 95.23% line coverage; official Sonar coverage not verified |
| Dependencies | 0 high/critical | npm audit reported 0 vulnerabilities; organizer Trivy report not verified |
| Kaizen slope | Genuine improvement | PR history above; official first/final scores missing |
| Jidoka recovery | Prompt fixes | No official recovery count available |
| Heijunka | Regular meaningful commits | Actual history exists; official score not verified |

## Verification limits and follow-up

- Registration, CI mode, caller installation, official analysis and leaderboard verification are complete for the revisions documented above. [Issue #17](https://github.com/Estcool9/nuit-de-l-info-2026/issues/17) records that integration; see [SONAR-HANDOFF.md](SONAR-HANDOFF.md).
- Inspect the actual main Quality Gate and the organizer's `test-results` and `trivy-report` artifacts before reporting official coverage or dependency points. Successful process exit and local npm audit are not substitutes for that evidence.
- The published history already includes corrected-repository snapshots at [23:57 UTC on 3 December](https://github.com/Haingue/nuitdelinfo2026/blob/20a9c303766c398c0c3bb728c23c4c2e4d6e4c72/data/leaderboard.json) (60.64 points, rank 25) and [00:34 UTC on 4 December](https://github.com/Haingue/nuitdelinfo2026/blob/4851a7de19999f5724a9c3ee99e5575837647311/data/leaderboard.json) (77.14 points, rank 21). They precede the installed official caller and are not scores for the later candidate.
- Dependabot alerts were reported disabled during the historical release review. Their current setting has not been reverified here; the committed update configuration alone does not prove they are enabled.
- The historical focused keyboard and desktop checks passed. They do not establish mobile-device or full assistive-technology certification.

## Jidoka incident — PR #16

The proposed inactive PR scanner received a real [SonarCloud red gate](https://github.com/Estcool9/nuit-de-l-info-2026/pull/16#issuecomment-7393743167): Security Rating C on new code, required A. At that time the exact underlying issue was not available via the connected tools. The branch was kept out of main and the unverified scanner was withdrawn. The documentation retains the migration plan without executable secret-handling code. Required checks remain unchanged. This is a local PR incident; it is not evidence of an official Toyota recovery or bonus.
