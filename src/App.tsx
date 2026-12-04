import CollectionExport from "./CollectionExport";
import Quiz from "./Quiz";
import Timeline from "./Timeline";
import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import {
  countPublished, evaluateGate, exhibits, getPassport, stations, updatePassport,
  type Exhibit, type ExhibitId, type FactoryAction, type Passport, type Passports,
} from "./lib/factory";

const repo = "https://github.com/Estcool9/nuit-de-l-info-2026";
const sonar = "https://sonarcloud.io/dashboard?id=Estcool9_nuit-de-l-info-2026";
const principles = [
  ["Jidoka", "Suspendre la publication dès qu'un défaut est détecté."],
  ["Kaizen", "Enrichir les récits et corriger leurs imprécisions."],
  ["Heijunka", "Vérifier une fiche après l'autre, à un rythme régulier."],
  ["Poka-yoke", "Empêcher qu'une fiche incomplète soit exposée."],
];

function ExhibitCard({ exhibit, headingRef }: Readonly<{
  exhibit: Exhibit;
  headingRef: RefObject<HTMLHeadingElement | null>;
}>) {
  return (
    <article className="exhibit">
      <p className="kicker">{exhibit.year} · {exhibit.kind}</p>
      <h3 ref={headingRef} tabIndex={-1}>{exhibit.title}</h3>
      <p>{exhibit.summary}</p>
      <h4>Pourquoi cela compte</h4>
      <p>{exhibit.story}</p>
      <p className="curator-question"><strong>À transmettre</strong>{exhibit.question}</p>
      {exhibit.source
        ? <a href={exhibit.source}>Consulter la source officielle</a>
        : <p>Aucune source historique : scénario explicitement fictif. Ce scénario n'est pas une prédiction.</p>}
    </article>
  );
}

function QualityGate({ passport, dispatch }: Readonly<{
  passport: Passport;
  dispatch: (action: FactoryAction) => void;
}>) {
  const gate = evaluateGate(passport.checked);
  const completed = stations.length - gate.missing.length;
  const message = passport.published
    ? "Fiche publiée dans la simulation."
    : gate.ready
      ? "Ligne prête — tous les contrôles sont validés."
      : `Ligne arrêtée — ${gate.missing.length} contrôle(s) restant(s).`;
  return (
    <div className="gate">
      <p className="kicker">ANDON · ÉTAT DE LA LIGNE</p>
      <p id="gate-status" role="status" className={gate.ready ? "ready" : "blocked"}>{message}</p>
      <label htmlFor="gate-progress">Contrôles validés : {completed}/{stations.length}</label>
      <progress id="gate-progress" value={completed} max={stations.length} />
      <h3>Contrôles avant publication</h3>
      <fieldset>
        <legend>Critères à examiner</legend>
        {stations.map(station => (
          <label className="check" key={station.id}>
            <input type="checkbox" checked={passport.checked.includes(station.id)}
              onChange={() => dispatch({ type: "toggle", station: station.id })} />
            <span>{station.label}<small>{station.principle}</small></span>
          </label>
        ))}
      </fieldset>
      <div className="actions">
        <button type="button" disabled={!gate.ready} aria-disabled={passport.published || undefined}
          aria-describedby="gate-status"
          onClick={() => { if (!passport.published) dispatch({ type: "publish" }); }}>Publier la fiche (simulation)</button>
        <button type="button" className="secondary"
          onClick={() => dispatch({ type: "reset" })}>Réinitialiser</button>
      </div>
    </div>
  );
}

function ProductionBoard({ passports, selected, select }: Readonly<{
  passports: Passports;
  selected: ExhibitId;
  select: (id: ExhibitId) => void;
}>) {
  return (
    <section aria-labelledby="board-title">
      <p className="kicker">LES ARCHIVES DU MUSÉE</p>
      <h2 id="board-title">Passeports qualité</h2>
      <p>{countPublished(passports)} / {exhibits.length} fiches publiées dans cette session.
        Chaque fiche possède ses propres contrôles. Modifier un contrôle annule sa validation.</p>
      <ul className="production-board">
        {exhibits.map(exhibit => {
          const passport = getPassport(passports, exhibit.id);
          const completed = stations.length - evaluateGate(passport.checked).missing.length;
          return (
            <li key={exhibit.id}>
              <button type="button" className="passport" aria-pressed={selected === exhibit.id}
                onClick={() => select(exhibit.id)}>
                <span className="kicker">{exhibit.year}</span>
                <strong>{exhibit.title}</strong>
                <span>{passport.published ? "Publiée" : `À contrôler · ${completed}/${stations.length}`}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="muted">Données de démonstration en mémoire, effacées au rechargement. Aucun classement officiel n'est calculé.</p>
    </section>
  );
}

export default function App() {
  const [selected, setSelected] = useState<ExhibitId>(exhibits[0].id);
  const [passports, setPassports] = useState<Passports>({});
  const exhibitHeading = useRef<HTMLHeadingElement>(null);
  const focusRequested = useRef(false);
  const exhibit = exhibits.find(item => item.id === selected) ?? exhibits[0];

  useLayoutEffect(() => {
    if (focusRequested.current) {
      exhibitHeading.current?.focus();
      focusRequested.current = false;
    }
  }, [selected]);

  function selectFromBoard(id: ExhibitId) {
    if (id === selected) {
      exhibitHeading.current?.focus();
      return;
    }
    // Archive navigation moves focus after the new story has rendered.
    focusRequested.current = true;
    setSelected(id);
  }

  function dispatch(action: FactoryAction) {
    setPassports(previous => updatePassport(previous, selected, action));
  }

  return (
    <div className="factory">
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <header>
        <a className="brand" href="/">ANDON<span> / </span>2046</a>
        <nav aria-label="Navigation principale">
          <a href={repo}>GitHub</a><a href={sonar}>SonarCloud</a>
          <a href="https://haingue.github.io/nuitdelinfo2026/">Classement</a>
        </nav>
      </header>
      <main id="contenu" tabIndex={-1}>
        <section className="hero">
          <p className="kicker">LE MUSÉE DES RÉUSSITES HUMAINES · 2006–2046</p>
          <h1>Le futur mérite une mémoire.</h1>
          <p>Imaginez : vous revenez de 2046, mais vos souvenirs s'effacent.
            Devenez conservatrice ou conservateur de ce musée et choisissez ce qui mérite d'être transmis aux prochaines générations.</p>
          <p>Quatre réalisations documentées et une salle du futur imaginée vous attendent.
            Explorez leurs histoires, vérifiez leurs sources, puis préparez leurs passeports qualité.</p>
          <a className="primary" href="#atelier">Ouvrir le musée</a>
          <nav className="shortcuts links" aria-label="Accès rapide">
            <a href="#timeline-title">Voir la chronologie</a>
            <a href="#quiz-title">Jouer à fait ou fiction</a>
          </nav>
        </section>
        <section id="atelier" aria-labelledby="atelier-title">
          <p className="kicker">L'ATELIER DE CONSERVATION</p>
          <h2 id="atelier-title">Préparer une fiche pour le musée</h2>
          <p>Une réussite mérite d'être comprise autant que conservée. Lisez son histoire, distinguez les faits de la fiction,
            puis validez les trois contrôles avant sa publication simulée.</p>
          <div className="workbench">
            <div>
              <label htmlFor="exhibit">Réalisation à contrôler</label>
              <select id="exhibit" value={selected} onChange={event => {
                const next = exhibits.find(item => item.id === event.target.value);
                if (next) setSelected(next.id);
              }}>
                {exhibits.map(item => <option key={item.id} value={item.id}>{item.year} — {item.title}</option>)}
              </select>
              <ExhibitCard exhibit={exhibit} headingRef={exhibitHeading} />
            </div>
            <QualityGate passport={getPassport(passports, selected)} dispatch={dispatch} />
          </div>
        </section>
        <ProductionBoard passports={passports} selected={selected} select={selectFromBoard} />
        <CollectionExport passports={passports} />
        <section aria-labelledby="principes">
          <h2 id="principes">La qualité au service de la mémoire</h2>
          <p>Pour transmettre des récits fiables, l'atelier s'inspire des quatre principes du Toyota Production System.
            Le contrôle des fiches est une simulation pédagogique ; les résultats réels du projet restent consultables ci-dessous.</p>
          <div className="principles">
            {principles.map(([name, description]) => <article key={name}><h3>{name}</h3><p>{description}</p></article>)}
          </div>
        </section>
        <Timeline />
        <Quiz />
        <section aria-labelledby="evidence">
          <h2 id="evidence">Preuves de production</h2>
          <p>Les résultats réels restent consultables auprès de leurs sources. Aucun score n'est simulé ici.</p>
          <div className="links">
            <a href={repo + "/actions"}>Exécutions CI</a>
            <a href={repo + "/commits/main/"}>Historique Git</a>
            <a href={sonar}>Quality Gate SonarCloud</a>
            <a href="https://github.com/Haingue/nuitdelinfo2026">Règlement Toyota</a>
            <a href="https://www.nuitdelinfo.com/materiel_communication/2026/sujets/LaNuitDeLInfo2026-Sujet-1-Musee-2026.pdf">Sujet national : le musée (PDF)</a>
          </div>
        </section>
      </main>
      <footer>Projet indépendant · Défi Toyota TPS · Nuit de l'Info 2026</footer>
    </div>
  );
}
