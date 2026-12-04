# TPS / 2026 — La qualité se construit

[![Project CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/workflows/project-ci.yml/badge.svg?branch=main)](https://github.com/Estcool9/nuit-de-l-info-2026/actions/workflows/project-ci.yml)
[![CodeQL](https://github.com/Estcool9/nuit-de-l-info-2026/actions/workflows/codeql.yml/badge.svg?branch=main)](https://github.com/Estcool9/nuit-de-l-info-2026/actions/workflows/codeql.yml)

**Équipe ESIONE · Nuit de l'Info 2026 · Défi Toyota Motor Manufacturing France — Développez façon TPS**

**[Ouvrir la démonstration](https://nuit-info.est1.dev/)** · [Santé du service](https://nuit-info.est1.dev/health) · [Preuves de livraison](docs/RELEASE-EVIDENCE.md)

Notre projet est une usine logicielle indépendante inspirée du Toyota Production System. Nous appliquons ses principes à la conception, aux tests, à la sécurité et à la livraison d'un logiciel : la qualité doit être construite à chaque étape, et non contrôlée uniquement à la fin.

## Le projet : Andon Quality Passport

Nous proposons un atelier interactif consacré aux réalisations humaines de 2006 à 2046, dans le cadre du thème national. Chaque visiteur peut examiner une fiche historique sourcée ou un scénario futur explicitement fictif, contrôler sa fiabilité, sa précision et sa clarté, puis publier son passeport qualité dans une simulation.

Le tableau de production permet de suivre les fiches indépendamment. Si un contrôle est retiré, la validation de la fiche est révoquée immédiatement : la ligne s'arrête jusqu'à correction.

Cette expérience illustre le fonctionnement d'une usine logicielle. La véritable chaîne de production repose sur GitHub, les tests automatisés, SonarCloud et les contrôles de sécurité. Le tableau pédagogique ne représente pas les résultats du classement officiel.

## Les quatre principes TPS

| Principe | Application dans notre projet |
| --- | --- |
| Jidoka — arrêter la ligne | Les contrôles CI et SonarCloud doivent réussir avant la fusion ; une fiche incomplète ne peut pas être validée. |
| Kaizen — amélioration continue | Petites améliorations vérifiables, tests de non-régression et historique documenté. |
| Heijunka — régularité | Contributions progressives et commits significatifs ; le rythme réel est mesuré par l'historique Git. |
| Poka-yoke — prévention des erreurs | TypeScript strict, installation reproductible, contrôles typés, couverture minimale et audit des dépendances. |

## Architecture et technologies

- React, TypeScript et Vite pour l'interface.
- Node.js pour le serveur HTTP en lecture seule.
- Vitest et couverture V8 avec export LCOV.
- ESLint, GitHub Actions, SonarCloud et CodeQL pour les contrôles automatisés.
- Dépendances verrouillées par `package-lock.json`, inventaire CycloneDX SBOM et audit npm.

L'atelier fonctionne sans compte, sans base de données et sans scripts tiers à l'exécution. Les passeports sont conservés en mémoire pendant la session, puis effacés au rechargement. Les liens vers les sources historiques restent accessibles depuis les fiches.

## Démarrer en local

Prérequis : Node.js 24, npm et Git.

```bash
git clone https://github.com/Estcool9/nuit-de-l-info-2026.git
cd nuit-de-l-info-2026
npm ci --ignore-scripts
npm run dev
```

Ouvrir l'adresse affichée dans le terminal (par défaut http://localhost:5173).

### Contrôles avant chaque contribution

```bash
npm run lint
npm test -- --coverage
npm run build
npm run test:smoke
npm audit --audit-level=high
```

La CI impose au minimum 80 % de couverture des lignes dans son périmètre de tests. Les résultats mesurés sont disponibles dans les artefacts GitHub Actions ; le seuil local ne doit pas être confondu avec la couverture officielle SonarCloud.

## Travailler à plusieurs

Le dépôt est destiné à être maintenu collectivement par l'équipe ESIONE. Le propriétaire invite les membres disposant d'un compte GitHub via [Settings > Collaborators](https://github.com/Estcool9/nuit-de-l-info-2026/settings/access). Les membres invités peuvent contribuer avec le droit d'écriture ; les autres peuvent proposer une contribution depuis un fork.

1. Créer ou choisir une [issue](https://github.com/Estcool9/nuit-de-l-info-2026/issues) et indiquer qui s'en charge.
2. Partir d'une branche `main` à jour, puis créer une branche dédiée.
3. Réaliser une amélioration ciblée avec les tests correspondants.
4. Exécuter les contrôles locaux et ouvrir une pull request.
5. Faire relire la modification par un autre membre lorsque possible.
6. Fusionner seulement après réussite des contrôles obligatoires. Ne jamais contourner la protection de `main`.

```bash
git switch main
git pull --ff-only origin main
git switch -c feat/nom-de-la-fonctionnalite
# Modifier les fichiers et lancer les tests.
git add chemin/du/fichier
git commit -m "feat: describe the improvement"
git push -u origin feat/nom-de-la-fonctionnalite
```

Utiliser des commits explicites, par exemple `feat:`, `fix:`, `test:`, `docs:`, `refactor:` ou `ci:`. Éviter les commits vides, les modifications artificielles et les changements simultanés non coordonnés. La documentation technique interne reste en anglais afin de garder une convention commune.

### Où contribuer ?

| Emplacement | Rôle |
| --- | --- |
| `src/` | Interface et composants React |
| `src/lib/` | Règles métier et logique des passeports qualité |
| `server/` et `server.js` | Serveur et services HTTP |
| `tests/` | Tests d'intégration et de composants |
| `docs/` | Documentation technique en anglais |
| `.github/workflows/` | Chaînes de contrôle et de livraison |

Ne jamais modifier le fichier d'appel personnalisé de Toyota une fois fourni par l'organisateur. Ne jamais publier de token, de secret ou de donnée privée.

## Qualité et preuves pour le jury

- [GitHub Actions — exécutions et artefacts](https://github.com/Estcool9/nuit-de-l-info-2026/actions)
- [SonarCloud — qualité et sécurité](https://sonarcloud.io/dashboard?id=Estcool9_nuit-de-l-info-2026)
- [Historique Git](https://github.com/Estcool9/nuit-de-l-info-2026/commits/main/)
- [Guide de démonstration](docs/DEMO.md)
- [Standards de qualité](docs/QUALITY.md)
- [Preuves de livraison et journal Kaizen](docs/RELEASE-EVIDENCE.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Sécurité](docs/SECURITY.md)

La CI contrôle l'installation, le lint, les tests, la couverture, la compilation, les réponses HTTP du build de production et les dépendances. Les tests de composants vérifient également la publication, sa révocation et la réinitialisation au clavier. CodeQL apporte une analyse de sécurité complémentaire. Les rapports LCOV, de couverture JSON, d'audit et SBOM sont conservés dans les artefacts CI.

## Inscription au défi Toyota

| Information | Valeur |
| --- | --- |
| Nom déclaré | esione |
| Dépôt de l'équipe | [Estcool9/nuit-de-l-info-2026](https://github.com/Estcool9/nuit-de-l-info-2026) |
| Organisation SonarCloud déclarée | estcool9 |
| Issue d'inscription | [Toyota #78](https://github.com/Haingue/nuitdelinfo2026/issues/78) |

**Inscription corrigée :** l'organisateur a associé `esione` à notre dépôt et [régénéré le fichier d'appel officiel](https://github.com/Haingue/nuitdelinfo2026/issues/78#issuecomment-7395720711) le 3 décembre 2026 à 23:34 UTC. Sa copie exacte est proposée dans la [PR #28](https://github.com/Estcool9/nuit-de-l-info-2026/pull/28), encore non fusionnée.

L'[instantané officiel du 3 décembre à 23:57 UTC](https://github.com/Haingue/nuitdelinfo2026/blob/20a9c303766c398c0c3bb728c23c4c2e4d6e4c72/data/leaderboard.json) référence le bon dépôt, indique l'équipe éligible et affiche **60,64 points, à la 25e place**. À cet instant, la couverture SonarCloud et le rapport officiel des dépendances manquaient, et la sécurité était notée C. Ce résultat est notre point de comparaison historique ; il ne constitue pas un classement actualisé après les corrections.

L'[instantané suivant, le 4 décembre à 00:34 UTC](https://github.com/Haingue/nuitdelinfo2026/blob/4851a7de19999f5724a9c3ee99e5575837647311/data/leaderboard.json), affiche **77,14 points, à la 21e place**, avec une note de sécurité A. La qualité atteint 45/60 ; la couverture et le rapport officiel des dépendances restent à comptabiliser.

**Analyse CI opérationnelle :** le [passage à l'analyse CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235545458) a réussi le 4 décembre à 00:21 UTC avec le secret existant, sans l'afficher et sans changer les protections de `main`. L'[analyse de la PR #28](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235664251) a importé le LCOV et mesuré **93,6 % de couverture SonarCloud**. Elle a signalé l'alerte sur le tag `@v1` imposé dans le fichier Toyota. L'organisateur [autorise explicitement l'acceptation de cette seule alerte](https://github.com/Haingue/nuitdelinfo2026/issues/80#issuecomment-7395102963) ; la [revue contrôlée](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47238119792) a vérifié le fichier exact et enregistré cette exception le 4 décembre à 00:43 UTC. Le nouveau Quality Gate doit réussir avant la fusion. Le fichier officiel reste inchangé.

La [CI de la révision publiée `05965329`](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235434034) valide 46 tests Vitest, un test HTTP de production, **95,38 % de lignes couvertes** et un audit npm sans vulnérabilité. Ces preuves restent distinctes du premier scan officiel Toyota sur `main`, encore à vérifier. La [procédure SonarCloud](docs/SONAR-HANDOFF.md) détaille les preuves, l'exception autorisée et les prochaines vérifications.

- [Règlement officiel](https://github.com/Haingue/nuitdelinfo2026)
- [Classement officiel](https://haingue.github.io/nuitdelinfo2026/)
- [Barème et exigences](docs/TPS-CHALLENGE.md)
- [Procédure technique SonarCloud](docs/SONAR-HANDOFF.md)
- [Suivi de l'inscription](https://github.com/Estcool9/nuit-de-l-info-2026/issues/17)

Notre objectif : livrer un logiciel fiable, maintenable, sécurisé et facile à améliorer ensemble, en démontrant la qualité de notre méthode de travail autant que celle du résultat.
