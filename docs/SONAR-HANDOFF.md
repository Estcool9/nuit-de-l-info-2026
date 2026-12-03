# Toyota registration and SonarCloud handoff

Observed on 3 December 2026 UTC. This document distinguishes the repository's internal quality gates from official Toyota scoring.

## Verified baseline

- The target repository is public: Estcool9/nuit-de-l-info-2026.
- Main requires pull requests, Project CI and SonarCloud Code Analysis; forced updates and deletion are prohibited.
- GitHub's SonarCloud PR decoration has returned successful checks. The public dashboard key observed in those checks is `Estcool9_nuit-de-l-info-2026`.
- The owner confirmed team `esione` and SonarCloud organization `estcool9`; the organizer's team record independently matches both values.
- The repository URL in the owner-authored [registration issue #78](https://github.com/Haingue/nuitdelinfo2026/issues/78) has been corrected to `Estcool9/nuit-de-l-info-2026`, preserving the other form fields. The issue remains marked registered, but the organizer's team record still binds the identity to the organizer's own repository. Editing the form does not regenerate that record or caller.
- The [initial correction request](https://github.com/Haingue/nuitdelinfo2026/issues/78#issuecomment-7393857163) is supplemented by [assistance issue #116](https://github.com/Haingue/nuitdelinfo2026/issues/116), created through the documented support route. The `entraide` label was not applied because the submitting account lacks label-management permissions. Organizer approval and identity regeneration remain pending; do not use the incorrectly bound caller.
- The personalized `.github/workflows/appeler-tps-challenge.yml` is absent from the inspected main branch. No official scan or score can be claimed.

## Owner actions and registration

1. Team and organization are confirmed: `esione` and `estcool9`.
2. Obtain organizer approval and a regenerated team record that references this exact repository. The form in issue #78 is corrected and assistance issue #116 tracks the remaining organizer action; do not create duplicate registrations or bypass the closing deadline.
3. Verify that the corrected team record and caller match before installing the caller.
4. Keep the team's official token in the GitHub Actions secret `SONAR_TOKEN` only. Never share its value.
5. Copy the bot's generated caller verbatim into `.github/workflows/appeler-tps-challenge.yml` via a pull request. Never guess or reconstruct an identity fingerprint, use another team's record, or edit the generated workflow.
6. Verify that the exact caller runs on main and that official conformity, tests, coverage, dependency scan and SonarCloud results are accepted. Check the organizer's leaderboard after publication.

## Important: CI analysis versus automatic analysis

SonarCloud automatic analysis cannot import JavaScript/TypeScript coverage. The organizer's scanner performs CI-based analysis and fails if automatic analysis remains enabled.

Sources:
- https://docs.sonarsource.com/sonarqube-cloud/analyzing-source-code/test-coverage/javascript-typescript-test-coverage
- https://github.com/Haingue/nuitdelinfo2026/blob/main/docs/DEBOGAGE.md

Do not disable automatic analysis prematurely: main already requires SonarCloud Code Analysis on every PR, and the organizer caller runs only on main pushes and manual dispatch.

A separate PR-only CI scanner is the intended transition. An initial inactive workflow proposal on PR #16 received a Security Rating C on new code; the exact issue detail was not accessible from the connected tools. The unverified workflow has been withdrawn rather than weakening the gate. The design below must be implemented and independently reviewed before switching analysis mode.

### Coordinated transition

1. Confirm the organization key; implement and review a PR-only scanner on trusted same-repository branches, with immutable action pins and minimal permissions.
2. Add a dedicated project-analysis token as Actions secret `SONAR_PR_TOKEN`. Use a separate token from the official main scanner. Do not paste either token into a PR or issue.
3. Configure the approved workflow to run only on trusted repository branches. Do not activate it until its security review is complete.
4. In the SonarCloud project, switch Administration > Analysis Method > Automatic Analysis to OFF.
5. Run the new PR workflow on a trusted same-repository branch. The coverage job has no Sonar secret; the scanner job uses only the dedicated token and imports its LCOV artifact.
6. Confirm the real `SonarCloud Code Analysis` status and the scanner job are successful and that a real red gate blocks merging. Do not bypass main protection or manufacture a red gate.
7. Merge the exact official caller and verify the official main scan. Do not enable a second competing main scanner.

Fork PRs never receive the analysis token. A maintainer can review a fork contribution and put it on a trusted repository branch for the protected check. The separate PR scanner is not installed. Its credentials, security review and actual execution remain prerequisites.

## Troubleshooting

Use the organizer's guide at https://github.com/Haingue/nuitdelinfo2026/blob/main/docs/DEBOGAGE.md. Report the exact failing step and run URL, never tokens or secret values. Never weaken the gate or exclude code to manufacture a green score.
