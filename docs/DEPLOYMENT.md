# Deployment

## Public service

- Main site: https://nuit-info.est1.dev
- Health endpoint: https://nuit-info.est1.dev/health
- Repository: https://github.com/Estcool9/nuit-de-l-info-2026
- Deployment branch: main

DEMAIN is a separate optional subject project. Its legacy standalone site remains available at https://nuit-info-demo.est1.dev.

## Runtime

- Node.js 24
- npm
- Railpack build
- Install: npm ci
- Build: npm run build
- Start: npm start
- Runtime port: 3000
- Health check: GET /health

The application is a single deployable web workspace. Project routes and challenge modules are included in the same build.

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

## Verification record

On 3 December 2026:
- Project CI passed on main.
- 21 tests passed; the verified line coverage run was about 79.9%.
- TypeScript and Vite production build passed.
- npm audit reported no high or critical vulnerability.
- The GitHub App push hook triggered a Coolify deployment with is_webhook=true.
- Public homepage, project routes, JSON APIs and health endpoint returned HTTP 200.
- The terminal representation returned text/plain, with every line limited to 80 UTF-8 bytes.
