# Jury demonstration — ANDON / 2046

ANDON / 2046 is a museum of human achievements built by team `esione` for the national subject and the Toyota TPS challenge. The visitor returns from an imagined journey to 2046 and becomes a curator, preserving stories for future generations. Four exhibits describe documented achievements; the fifth is clearly fictional.

## Five-minute demonstration

1. Open the museum and read the curator's mission. With the keyboard, press Tab to reveal **Aller au contenu**, then Enter to reach the main content. Continue to **Ouvrir le musée** and the exhibit selector.
2. Choose a historical exhibit. Read **Pourquoi cela compte**, open its primary source, and consider the **À transmettre** question. The museum connects each achievement to people and its wider significance.
3. Observe the blocked publication button. Review the three controls: source or fictional status, factual accuracy, and public clarity. Only a complete review permits publication in the simulation.
4. Publish a passport, switch exhibits, and return. Its state is preserved independently. Opening a passport from the archives moves keyboard focus to its story heading. Remove one check: publication is revoked immediately. Reset clears only the current passport.
5. Open the 2046 exhibit. Its fiction label, conditional narrative and explicit non-prediction notice distinguish imagination from history. It has no historical-source link. In **Chronologie 2006–2046**, compare the dated **Histoire documentée** list and its primary-source links with the separate **Récits imaginés** list.
6. Try **Fait ou fiction ?**. Each unanswered quiz card shows its title, then reveals the year, context and primary source or explicit fiction notice after the first answer. Answer with the keyboard: focus stays on the chosen button. Trying the other answer does not replace the first choice. The fictional entry has no historical-source link and remains explicitly a non-prediction.
7. Explain the TPS method below the collection. Open the real CI, SonarCloud and leaderboard links, then use the [dated release record](RELEASE-EVIDENCE.md) to distinguish the deployed revision, local coverage, official analysis and published score.

## TPS mapping

| Principle | Visitor experience | Engineering evidence |
| --- | --- | --- |
| Jidoka | An incomplete or revoked passport cannot be published | Required CI and SonarCloud checks block merges |
| Poka-yoke | Native controls, stable IDs and duplicate-publication prevention | Strict TypeScript, reproducible installation and automated regression checks |
| Kaizen | A changed review requires revalidation | Focused improvements, tests and documented PR history |
| Heijunka | Review one exhibit at a time | Toyota measures actual commit distribution; the UI does not calculate this score |

## Sources and limits

Historical content links to [CERN](https://home.cern/science/physics/higgs-boson), [LIGO](https://www.ligo.caltech.edu/page/press-release-gw150914), [WHO](https://www.who.int/news/item/06-10-2021-who-recommends-groundbreaking-malaria-vaccine-for-children-at-risk) and [NASA](https://science.nasa.gov/mission/webb/). The [national museum brief](https://www.nuitdelinfo.com/materiel_communication/2026/sujets/LaNuitDeLInfo2026-Sujet-1-Musee-2026.pdf) supplies the framing.

Checking a box records the visitor's review; it is not automated fact checking. Publication is a local simulation. State is held in memory and cleared by a reload; there is no account, database, user tracking or third-party runtime script. The application is independent of Toyota.

The release record states which keyboard and browser behaviors were actually verified. The presence of accessibility features does not establish full WCAG or assistive-technology conformance.
