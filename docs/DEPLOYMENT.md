# Deployment

## Public service

- Main site: https://nuit-info.est1.dev
- Health endpoint: https://nuit-info.est1.dev/health
- Repository: https://github.com/Estcool9/nuit-de-l-info-2026
- Deployment branch: main

## Runtime

- Node.js 24
- npm
- Railpack build
- Install: npm ci
- Build: npm run build
- Start: npm start
- Runtime port: 3000
- Health check: GET /health

The application is a single deployable Toyota TPS application.

## Automatic deployment

The production application is connected to GitHub through the native Coolify GitHub App integration.

The deployment flow is:

1. A contributor opens a pull request.
2. Project CI runs install, lint, tests with coverage, build and dependency audit.
3. The maintainer reviews and merges the pull request.
4. A push to main runs Project CI again.
5. The Coolify GitHub App receives the push event and deploys the new main commit.
6. Coolify checks /health before considering the application healthy.

The Coolify application uses path filters for runtime files. Documentation-only changes do not need a new production build.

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

Project CI runs `node --test tests/production.smoke.js` after compiling the application. This exercises the actual generated HTML, JavaScript and stylesheet through the production HTTP server. The health endpoint returns HTTP 503 with status `unavailable` if the build or required registry is unavailable. Health is not a guarantee of the deployed commit identity: confirm that against the deployment history.

Check the exact release commit in GitHub Actions and SonarCloud. Do not reuse measurements from previous versions as current evidence.

### Deployment incident (3 December 2026 UTC)

The production platform reported a healthy running instance from commit `4299bd73`. Subsequent deployments of commits `9d4cdac1` and `5de46ab9` failed. The latest inspected deployment completed the application build but failed during image export/import with `no space left on device`.

The maintainer must investigate disk capacity, safely recover sufficient build storage, then deploy the current validated main commit and check the health endpoint and visitor workflow. Do not prune volumes or images blindly, and do not claim a new deployment until it succeeds. This infrastructure incident is distinct from the Toyota scoring pipeline.
