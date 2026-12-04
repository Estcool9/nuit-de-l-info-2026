# Deployment

## Public service

- Main site: https://nuit-info.est1.dev
- Health endpoint: https://nuit-info.est1.dev/health
- Repository: https://github.com/Estcool9/nuit-de-l-info-2026
- Deployment branch: main

Current revision, health and live verification are recorded in [RELEASE-EVIDENCE.md](RELEASE-EVIDENCE.md). Keep the deployed application revision separate from later documentation commits.

## Runtime

- Node.js 24
- npm
- Railpack build
- Install: npm ci --ignore-scripts
- Build: npm run build
- Start: npm start
- Runtime port: 3000
- Health check: GET /health

ANDON / 2046 is a single deployable museum application, built under the Toyota TPS quality process.

## Automatic deployment

The production application is connected to GitHub through the native Coolify GitHub App integration.

The deployment flow is:

1. A contributor opens a pull request.
2. Project CI runs install, lint, tests with coverage, build, the production HTTP smoke test and dependency audit. The required SonarCloud check must also pass.
3. The maintainer reviews and merges the pull request after required checks succeed.
4. A push to main starts Project CI again and delivers a webhook to the Coolify GitHub App.
5. Coolify builds and deploys the new main commit. This deployment and the post-merge CI run are separate operations; inspect both results.
6. Coolify checks /health before considering the application healthy.

A documentation-only change does not change the runtime assets. Keep the verified production revision recorded separately from the latest documentation commit.

The native webhook deployed commit `550d22863318d3dc0277e534f2e9e46e9f10459e` successfully at 01:38:37 UTC on 4 December 2026. The application reported `running:healthy`; ten external HTTPS checks and both asset fingerprints passed at 01:39:19 UTC. The [dated release record](RELEASE-EVIDENCE.md) and [machine-readable verification](evidence/2026-12-04-release.json) contain the exact revision, main CI runs, official artifact digests and browser observations.

## Contributor access

Contributors and coding agents need the public GitHub repository only.

They do not need:

- Coolify access
- SSH or server access
- reverse-proxy access
- deployment credentials
- production environment variables

The maintainer owns release and infrastructure operations. Never place private infrastructure details or credentials in this repository.

## Health and rollback

Use the public health endpoint to confirm service availability:

~~~bash
curl -fsS https://nuit-info.est1.dev/health
~~~

Expected shape:

~~~json
{"status":"ok","app":"Nuit de l'Info 2026","version":"0.1.0"}
~~~

Coolify retains deployment history. The maintainer can redeploy a previous known-good main commit if a release fails. Do not edit the production container manually to apply application changes.

## Configuration and secrets

The current web application does not require an application database or runtime API key.

The Toyota challenge has a separate owner-managed SonarCloud token. Store it only as the GitHub Actions secret SONAR_TOKEN after completing the official team registration. Never add it to source files, docs, screenshots or task prompts.

## Verification

Project CI runs `npm run test:smoke` after compiling the application. This exercises the actual generated HTML, JavaScript and stylesheet through the production HTTP server. The health endpoint returns HTTP 503 with status `unavailable` if the build or required registry is unavailable or invalid. Health is not a guarantee of the deployed commit identity: confirm that against the deployment history and generated asset fingerprints.

Check the exact release commit in GitHub Actions and SonarCloud. Do not reuse measurements from previous versions as current evidence.

### Historical recovery release — 3 December 2026

Release commit: `b25fa4be1c4b096185066722b0751718323a721c`.

- [Main Project CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47219629989) and [main CodeQL](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47219630138) passed.
- The application reported `running:healthy`, and public HTTPS was available at https://nuit-info.est1.dev/.
- Ten live HTTP checks passed at `2026-12-03T22:43:52.809Z`: home and health, generated assets, both registry APIs, terminal delivery, HEAD behavior, and expected missing-resource responses.
- Deployed JavaScript and CSS bytes matched the verified local production build. The [public verification JSON](evidence/2026-12-03-release.json) records endpoint responses and SHA-256 fingerprints.
- A production browser check covered blocked publication, successful keyboard publication with focus retained, duplicate-activation prevention, independent exhibit state, fiction labeling, publication revocation and reset. The desktop viewport showed no horizontal overflow at 1363 pixels wide.

See [RELEASE-EVIDENCE.md](RELEASE-EVIDENCE.md) for measured coverage, CI artifacts and verification limits. At this historical snapshot, registration correction and the official scan were still separate prerequisites; use the current release record for their subsequent status.

### Deployment recovery (3 December 2026 UTC)

Earlier, the production platform reported a healthy running instance from commit `4299bd73`. Subsequent deployments of commits `9d4cdac1`, `5de46ab9` and `43f34933` completed the application build but failed during image export/import with `no space left on device`.

An owner-authorized Docker cleanup completed successfully at 22:28:01 UTC. Its historical execution report recorded disk usage falling from 100% to 62%; these are the values at cleanup time, not a current disk reading. Volume and network deletion remained disabled, and image-retention settings were preserved.

During subsequent recovery, the previously configured application and proxy entry were absent. Their disappearance was observed, but its cause was not established. A dedicated application connected to the exact team repository and its public HTTPS route were restored. The successful deployments and live checks above establish the recovered service state.

[Issue #20](https://github.com/Estcool9/nuit-de-l-info-2026/issues/20#issuecomment-7394627908) was closed after the exact commit, health, assets and visitor flow were verified. Do not infer the cause of the missing configuration or claim that cleanup alone restored the service. This infrastructure recovery is distinct from the Toyota scoring pipeline.
