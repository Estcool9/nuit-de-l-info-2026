# Andon / 2046 — Le futur mérite une mémoire

[![Project CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/workflows/project-ci.yml/badge.svg?branch=main)](https://github.com/Estcool9/nuit-de-l-info-2026/actions/workflows/project-ci.yml)
[![CodeQL](https://github.com/Estcool9/nuit-de-l-info-2026/actions/workflows/codeql.yml/badge.svg?branch=main)](https://github.com/Estcool9/nuit-de-l-info-2026/actions/workflows/codeql.yml)

**Équipe `esione` · Nuit de l'Info 2026 · Défi Toyota Motor Manufacturing France — Développez façon TPS**

**[Ouvrir la démonstration](https://nuit-info.est1.dev/)** · [Santé du service](https://nuit-info.est1.dev/health) · [Preuves de livraison](docs/RELEASE-EVIDENCE.md)

Notre musée interactif invite le visiteur à transmettre des récits fiables aux générations futures. Sa conception, ses tests et sa livraison s'appuient sur les principes du Toyota Production System : la qualité se construit à chaque étape.

## Le projet : Andon / 2046

Le [sujet national](https://www.nuitdelinfo.com/materiel_communication/2026/sujets/LaNuitDeLInfo2026-Sujet-1-Musee-2026.pdf) propose un musée des réussites humaines de 2006 à 2046. De retour d'un futur dont les souvenirs s'effacent, chaque visiteur devient conservatrice ou conservateur : quatre réalisations historiques sourcées et une salle de 2046 explicitement fictive l'invitent à découvrir, comprendre et transmettre.

L'atelier permet de contrôler la fiabilité, la précision et la clarté d'une fiche, puis de publier son passeport qualité dans une simulation.

Les archives suivent les fiches indépendamment. Sélectionner une carte ramène au titre de son histoire, avec une navigation utilisable au clavier. Si un contrôle est retiré, la validation de la fiche est révoquée immédiatement.

Une chronologie distingue les réalisations documentées des récits imaginés et permet de consulter leurs sources. Le quiz « Fait ou fiction ? » invite à reconnaître chaque récit, puis révèle sa date, son explication et sa source ou son statut fictif. Les réponses restent dans la session du navigateur.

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

Le dépôt est destiné à être maintenu collectivement par l'équipe `esione`. Le propriétaire invite les membres disposant d'un compte GitHub via [Settings > Collaborators](https://github.com/Estcool9/nuit-de-l-info-2026/settings/access). Les membres invités peuvent contribuer avec le droit d'écriture ; les autres peuvent proposer une contribution depuis un fork.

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

**Livraison vérifiée du 4 décembre 2026 — [`bbd9a547`](https://github.com/Estcool9/nuit-de-l-info-2026/commit/bbd9a547a4d030a2363fd115ed260c39ab242752) :** le quiz mélange les fiches à chaque nouvelle partie, et le carnet de transmission prépare les fiches validées et publiées dans un fichier texte lisible hors connexion. La [CI de cette version](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47249091022) réussit **94 tests dans 18 fichiers**, avec **96,29 % de lignes couvertes**, **93,08 % de branches couvertes** et aucune vulnérabilité à l'audit npm. [CodeQL](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47249090819) réussit. Le [rapport officiel Toyota](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47249092293/artifacts/15797370911) confirme un **Quality Gate vert, 95,1 % de couverture SonarCloud, 96,7 % sur le nouveau code et les notes A en maintenabilité, sécurité et fiabilité** ; les tests officiels passent et Trivy ne relève ni vulnérabilité ni secret. Le déploiement a terminé à **02:08:41 UTC**. Dix contrôles HTTPS ont vérifié les réponses et les empreintes exactes du HTML, du JavaScript et du CSS à **02:11:42 UTC**. Les contrôles du quiz mélangé, du contenu du carnet et de sa révocation ont terminé avant **02:14:21 UTC** ; la sauvegarde effective du fichier n'a pas pu être confirmée dans le navigateur automatisé. Le [relevé structuré](docs/evidence/2026-12-04-bbd9a547.json) rattache ces résultats et cette limite à la révision ; les jalons précédents restent documentés ci-dessous.

**Jalon vérifié du 4 décembre 2026 :** la révision [`ee109c04`](https://github.com/Estcool9/nuit-de-l-info-2026/commit/ee109c042c173f33209715223e126a4a28016bfe) a été déployée par webhook à **01:53:31 UTC**. Sa [CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47247083228) réussit **88 tests dans 15 fichiers**, avec **96,06 % de lignes couvertes** et aucune vulnérabilité à l'audit npm ; [CodeQL](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47247083187) réussit également. Le [rapport officiel Toyota](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47247084116/artifacts/15794279837) confirme un **Quality Gate vert, 94,9 % de couverture SonarCloud et les notes A en maintenabilité, fiabilité et sécurité**. Les [tests officiels](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47247084116/artifacts/15792528591) passent et [Trivy](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47247084116/artifacts/15794827179) ne détecte ni vulnérabilité ni secret. Dix contrôles HTTPS et les empreintes des fichiers servis ont été vérifiés ; les parcours au clavier, les filtres de la chronologie, le score et la réinitialisation du quiz ont été contrôlés avant **01:56:51 UTC**. Le [relevé structuré](docs/evidence/2026-12-04-ee109c04.json) et le [journal de livraison](docs/RELEASE-EVIDENCE.md) rattachent ces observations à cette version et à ces horaires ; ils ne présument pas de la version servie ultérieurement.

**Complément vérifié du 4 décembre :** la révision [`4aba3f89`](https://github.com/Estcool9/nuit-de-l-info-2026/commit/4aba3f89ad6283b6f76be17ac4c1941e5248b19b) ajoute un message en français pour les visiteurs sans JavaScript et des contrôles des liens sources. Sa [CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47248339660) passe **91 tests dans 17 fichiers**, avec **96,06 % de couverture des lignes**. Son [scan Toyota](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47248340282) confirme le gate vert, **94,9 % de couverture SonarCloud**, les notes **A/A/A** et un audit Trivy sans vulnérabilité. Le déploiement a terminé à **02:02:59 UTC** ; dix contrôles HTTPS ont vérifié le HTML et les fichiers servis à **02:03:42 UTC**. Les bundles JavaScript et CSS sont identiques à ceux des parcours interactifs vérifiés ci-dessus. Le [relevé de ce complément](docs/evidence/2026-12-04-4aba3f89.json) conserve ses propres preuves.

## Inscription au défi Toyota

| Information | Valeur |
| --- | --- |
| Nom déclaré | esione |
| Dépôt de l'équipe | [Estcool9/nuit-de-l-info-2026](https://github.com/Estcool9/nuit-de-l-info-2026) |
| Organisation SonarCloud déclarée | estcool9 |
| Issue d'inscription | [Toyota #78](https://github.com/Haingue/nuitdelinfo2026/issues/78) |

**Inscription corrigée :** l'organisateur a associé `esione` à notre dépôt et [régénéré le fichier d'appel officiel](https://github.com/Haingue/nuitdelinfo2026/issues/78#issuecomment-7395720711) le 3 décembre 2026 à 23:34 UTC. Sa copie exacte a été intégrée par la [PR #28](https://github.com/Estcool9/nuit-de-l-info-2026/pull/28), fusionnée le 4 décembre à 01:07 UTC dans le [commit `3edde662`](https://github.com/Estcool9/nuit-de-l-info-2026/commit/3edde6625499f9b86e2d8ee55e8722dea9b0668d). Les exécutions officielles [47240827080](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47240827080) et [47242424499](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47242424499) sont terminées : tests réussis, aucune vulnérabilité haute ou critique dans Trivy. Leurs rapports Sonar ont été produits avant la revue de l'alerte sur `main` et conservent le résultat rouge de cette étape.

**Classement publié vérifié :** l'[instantané du 4 décembre à 01:31:14 UTC](https://github.com/Haingue/nuitdelinfo2026/blob/663a6e7277420dd7fd4f8b5f6e1722ae94d3f1e4/data/leaderboard.json) place `esione` **13e sur 52 équipes, avec 88,45 points et 60/60 en qualité**. Il comptabilise un Quality Gate vert, les notes A en maintenabilité et sécurité, 93,7 % de couverture SonarCloud et aucune vulnérabilité haute ou critique dans Trivy. Les mesures plus récentes ne deviennent un classement qu'une fois publiées par l'organisateur.

| Instantané officiel (UTC) | Score | Rang | Qualité |
| --- | ---: | ---: | ---: |
| [3 décembre, 23:57:53](https://github.com/Haingue/nuitdelinfo2026/blob/20a9c303766c398c0c3bb728c23c4c2e4d6e4c72/data/leaderboard.json) | 60,64 | 25 | 38/60 |
| [4 décembre, 00:34](https://github.com/Haingue/nuitdelinfo2026/blob/4851a7de19999f5724a9c3ee99e5575837647311/data/leaderboard.json) | 77,14 | 21 | 45/60 |
| [4 décembre, 01:31:14](https://github.com/Haingue/nuitdelinfo2026/blob/663a6e7277420dd7fd4f8b5f6e1722ae94d3f1e4/data/leaderboard.json) | 88,45 | 13/52 | 60/60 |

Ces instantanés datés constituent l'historique publié. Ils ne promettent ni un rang final ni la prise en compte immédiate de chaque livraison. Les [observations sur le calcul du score](docs/SCORING-OBSERVATIONS.md) expliquent le décalage de la pénalité historique et la question de résilience transmise à l'organisateur.

**Analyse CI opérationnelle :** le [passage à l'analyse CI](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235545458) a réussi le 4 décembre à 00:21 UTC avec le secret existant, sans l'afficher et sans changer les protections de `main`. L'[analyse de la PR #28](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47235664251) a importé le LCOV et mesuré **93,6 % de couverture SonarCloud**. Elle a signalé l'alerte sur le tag `@v1` imposé dans le fichier Toyota. L'organisateur [autorise explicitement l'acceptation de cette seule alerte](https://github.com/Haingue/nuitdelinfo2026/issues/80#issuecomment-7395102963) ; la [revue contrôlée](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47238119792) a vérifié le fichier exact et enregistré cette exception le 4 décembre à 00:43 UTC. Cette revue concernait l'alerte de la PR #28. Une [revue distincte de la même exception sur `main`](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47243015698) l'a acceptée à 01:23:10 UTC. La lecture ultérieure de l'API SonarCloud indiquait un Quality Gate `OK`, 93,6 % de couverture, les notes A en sécurité et maintenabilité et aucune alerte ouverte. Les rapports Toyota suivants confirment le rétablissement du gate : 93,9 % de couverture pour le musée `b23a1bd2`, 94,1 % pour la frise `6a50d09c`, puis **94,7 % pour la [livraison vérifiée `550d2286`](https://github.com/Estcool9/nuit-de-l-info-2026/actions/runs/47244983300/artifacts/15792188616)**. Les rapports de chaque étape sont liés dans les [preuves de livraison](docs/RELEASE-EVIDENCE.md). Le fichier officiel reste inchangé.

Les mesures des révisions antérieures restent disponibles dans les [standards de qualité](docs/QUALITY.md) et le [journal de livraison](docs/RELEASE-EVIDENCE.md). La [procédure SonarCloud](docs/SONAR-HANDOFF.md) conserve les preuves des deux revues autorisées et décrit les vérifications à maintenir lors des prochaines contributions.

- [Règlement officiel](https://github.com/Haingue/nuitdelinfo2026)
- [Classement officiel](https://haingue.github.io/nuitdelinfo2026/)
- [Barème et exigences](docs/TPS-CHALLENGE.md)
- [Procédure technique SonarCloud](docs/SONAR-HANDOFF.md)
- [Suivi de l'inscription](https://github.com/Estcool9/nuit-de-l-info-2026/issues/17)

Notre objectif : livrer un logiciel fiable, maintenable, sécurisé et facile à améliorer ensemble, en démontrant la qualité de notre méthode de travail autant que celle du résultat.
