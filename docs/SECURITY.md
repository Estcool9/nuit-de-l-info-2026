# Security and privacy

## GitHub Actions

Pull-request jobs run untrusted code. They must not receive production secrets or privileged tokens.

- Keep pull-request CI read-only.
- Do not use pull_request_target to build or scan untrusted pull-request code with repository secrets.
- Do not check out and execute a fork's code in a workflow_run job that has access to SONAR_TOKEN.
- Do not interpolate untrusted branch names, PR titles or issue bodies into shell commands.
- Keep permissions minimal and set them explicitly.

Security references:
- https://securitylab.github.com/advisories/GHSL-2026-207_kptdev_kpt_repository/
- https://securitylab.github.com/advisories/GHSL-2026-208_kptdev_kpt_repository/

## Toyota workflow

The Toyota registration caller is generated for one team and checked by hash. Keep it untouched. The official Sonar token is used only by the generated workflow on its configured main-branch trigger.

Do not copy the token into another workflow or pass it to PR code.

## Application

- Validate all external input.
- Keep module actions narrow and typed.
- Add rate limits to public write endpoints.
- Avoid storing personal data unless required.
- Do not add analytics until the legal basis, retention and notice are defined.
- Keep social sharing links free of embedded trackers.
- Do not load third-party fonts, video embeds or scripts without documenting the request and its privacy impact.

## Challenge safety

Cybersecurity games must use local puzzle data. They must not scan, exploit or probe real services.

P2P features must explain that peers can be untrusted and that shared content is not guaranteed to persist.
