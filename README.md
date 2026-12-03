# Toyota TPS — Nuit de l'Info 2026

Independent software factory for the Toyota partner challenge: Jidoka, Kaizen, Heijunka and Poka-yoke. This repository owns only Toyota TPS.

The visitor application demonstrates a quality gate for a small museum of human achievements (2006–2046), the national theme. Its local publication simulation is not an official score or a production publishing system.

## Evidence

- [GitHub Actions](https://github.com/Estcool9/nuit-de-l-info-2026/actions)
- [SonarCloud](https://sonarcloud.io/dashboard?id=Estcool9_nuit-de-l-info-2026)
- [Official rules](https://github.com/Haingue/nuitdelinfo2026)
- [Official leaderboard](https://haingue.github.io/nuitdelinfo2026/)
- [TPS requirements](docs/TPS-CHALLENGE.md)

## Local development

Node.js 24 and npm.

```sh
npm ci
npm run lint
npm test -- --coverage
npm run build
npm audit --audit-level=high
npm run dev
```

All changes use focused pull requests. Preserve the organizer-generated workflow exactly; never commit secrets. The official leaderboard, not the educational simulation, determines the score. Do not invent failures or commits.

The historical exhibit sources are linked directly in the app. Fiction is explicitly marked.
