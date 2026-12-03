import { useState } from "react";
import {
  countPublished, evaluateGate, exhibits, getPassport, stations, updatePassport,
  type Exhibit, type ExhibitId, type FactoryAction, type Passport, type Passports,
} from "./lib/factory";

const repo = "https://github.com/Estcool9/nuit-de-l-info-2026";
const sonar = "https://sonarcloud.io/dashboard?id=Estcool9_nuit-de-l-info-2026";
const principles = [
  ["Jidoka", "Arrêter la production dès qu'un défaut est détecté."],
  ["Kaizen", "Améliorer progressivement le produit et sa fabrication."],
  ["Heijunka", "Livrer à un rythme régulier, sans précipitation finale."],
  ["Poka-yoke", "Empêcher les erreurs grâce à des contrôles simples."],
];

function ExhibitCard({ exhibit }: Readonly<{ exhibit: Exhibit }>) {
  return (
    <article className="exhibit">
      <p className="kicker">{exhibit.year} · {exhibit.kind}</p>
      <h3>{exhibit.title}</h3>
      <p>{exhibit.summary}</p>
      {exhibit.source
        ? <a href={exhibit.source}>Consulter la source officielle</a>
        : <p>Aucune source historique : scénario explicitement fictif.</p>}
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
      <p className="kicker">HEIJUNKA · TABLEAU DE PRODUCTION</p>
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
  const exhibit = exhibits.find(item => item.id === selected) ?? exhibits[0];

  function dispatch(action: FactoryAction) {
    setPassports(previous => updatePassport(previous, selected, action));
  }

  return (
    <div className="factory">
      <header>
        <a className="brand" href="/">TPS<span> / </span>2026</a>
        <nav aria-label="Navigation principale">
          <a href={repo}>GitHub</a><a href={sonar}>SonarCloud</a>
          <a href="https://haingue.github.io/nuitdelinfo2026/">Classement</a>
        </nav>
      </header>
      <main>
        <section className="hero">
          <p className="kicker">NUIT DE L'INFO · DÉFI TOYOTA</p>
          <h1>La qualité se construit.</h1>
          <p>Une usine logicielle inspirée du Toyota Production System : chaque défaut arrête la ligne, chaque amélioration compte.</p>
          <a className="primary" href="#atelier">Entrer dans l'atelier</a>
        </section>
        <section aria-labelledby="principes">
          <h2 id="principes">Les quatre principes</h2>
          <div className="principles">
            {principles.map(([name, description]) => <article key={name}><h3>{name}</h3><p>{description}</p></article>)}
          </div>
        </section>
        <section id="atelier" aria-labelledby="atelier-title">
          <p className="kicker">ATELIER DU MUSÉE · 2006–2046</p>
          <h2 id="atelier-title">Construire une fiche de qualité</h2>
          <p>Vérifiez les sources, les faits et la clarté d'une réalisation humaine avant sa publication fictive.
            Ce contrôle pédagogique local ne représente pas un scan SonarCloud.</p>
          <div className="workbench">
            <div>
              <label htmlFor="exhibit">Réalisation à contrôler</label>
              <select id="exhibit" value={selected} onChange={event => {
                const next = exhibits.find(item => item.id === event.target.value);
                if (next) setSelected(next.id);
              }}>
                {exhibits.map(item => <option key={item.id} value={item.id}>{item.year} — {item.title}</option>)}
              </select>
              <ExhibitCard exhibit={exhibit} />
            </div>
            <QualityGate passport={getPassport(passports, selected)} dispatch={dispatch} />
          </div>
        </section>
        <ProductionBoard passports={passports} selected={selected} select={setSelected} />
        <section aria-labelledby="evidence">
          <h2 id="evidence">Preuves de production</h2>
          <p>Les résultats réels restent consultables auprès de leurs sources. Aucun score n'est simulé ici.</p>
          <div className="links">
            <a href={repo + "/actions"}>Exécutions CI</a>
            <a href={repo + "/commits/main/"}>Historique Git</a>
            <a href={sonar}>Quality Gate SonarCloud</a>
            <a href="https://github.com/Haingue/nuitdelinfo2026">Règlement Toyota</a>
          </div>
        </section>
      </main>
      <footer>Projet indépendant · Défi Toyota TPS · Nuit de l'Info 2026</footer>
    </div>
  );
}
