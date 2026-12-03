# Jury demonstration — the Andon quality passport

The factory's product is a small museum of human achievements, covering documented events and an explicitly fictional 2046 scenario. The application is independent and dedicated to Toyota's challenge.

## Five-minute demonstration

1. Open the workshop and pick an exhibit. Read its linked primary source or its fiction notice.
2. Observe the Andon stop signal and the disabled publication button.
3. Review the three stations. The progress indicator and status text update; publication remains impossible until all checks pass.
4. Publish locally, then choose another exhibit. The production board retains independent passports during the session.
5. Return to the published exhibit and revoke a check. Publication is invalidated immediately (Jidoka). Revalidate and publish again.
6. Open the real CI and SonarCloud links. Explain that the visitor exercise is a model of production discipline, not the official scan or a real publishing service.

## TPS mapping

- Jidoka: the domain function refuses an incomplete release, even if the UI is bypassed.
- Poka-yoke: stable typed station IDs and a disabled release control prevent incomplete or duplicate publication.
- Kaizen: changes to reviewed content require revalidation; real engineering improvements are documented separately in Git.
- Heijunka: the visible production board supports reviewing one card at a time; official commit rhythm is measured by Toyota from actual history.

## Evidence and limits

The UI has regression tests for blocked, complete, revoked and independent passports. Pure domain tests also exercise direct invalid publication calls. The state lives in memory and is lost on reload; there is no user tracking, database, external script, or fabricated quality metric. Checking a box records the visitor's assertion, not automated fact verification.

Historical sources: CERN, LIGO, WHO and NASA (linked in each exhibit). No external media or third-party assets are bundled.
