# Security and privacy

## GitHub Actions

Keep pull-request CI read-only. Actions are pinned to reviewed immutable SHAs; checkout credentials are not persisted. Do not use pull_request_target to build or scan untrusted code or allow an untrusted workflow to read secrets.

The organizer's generated caller is checked by hash and must be preserved exactly. Store its team token only as the Actions secret SONAR_TOKEN. The proposed PR CI scanner must use a separate SONAR_PR_TOKEN, run only for trusted same-repository branches, and separate the token-free coverage job from the scanner. The unverified initial implementation was withdrawn after a red PR gate. See SONAR-HANDOFF.md for the remaining prerequisites. Never expose token values.

CodeQL performs JavaScript/TypeScript static analysis. Project CI checks npm audit and exports a CycloneDX SBOM and audit JSON. Dependabot update configuration is present; alert activation is an owner-side repository setting.

## Runtime

The application is a read-only service. HTTP writes are rejected, unknown APIs return 404, malformed and escaping paths are rejected, and realpath containment prevents serving symlinks outside the build root. Registry errors do not disclose internal paths. Responses include a same-origin Content Security Policy, frame protection, MIME-sniff protection, referrer restrictions and disabled camera, microphone and geolocation permissions. Only fingerprinted assets receive immutable caching.

The visitor workshop stores review state only in memory. It does not collect personal data, send analytics, embed external scripts or load third-party fonts. Source links are direct links to primary references.

## Disclosure

Report reproducible issues with affected paths, steps and expected behavior. Do not put credentials, private infrastructure information or sensitive details in public issues. Never weaken quality controls to hide an actual defect.
