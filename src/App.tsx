import { useState } from "react";
import { evaluateGate, exhibits, stations, type StationId } from "./lib/factory";

const repo = "https://github.com/Estcool9/nuit-de-l-info-2026";
const sonar = "https://sonarcloud.io/dashboard?id=Estcool9_nuit-de-l-info-2026";

export default function App() {
  const [selected, setSelected] = useState<string>(exhibits[0].id);
  const [checked, setChecked] = useState<StationId[]>([]);
  const [published, setPublished] = useState(false);
  const exhibit = exhibits.find(item => item.id === selected) ?? exhibits[0];
  const gate = evaluateGate(checked);
  function selectExhibit(id: string) {
    setSelected(id);
    setChecked([]);
    setPublished(false);
  }
  function toggle(id: StationId) {
    setChecked(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id]);
    setPublished(false);
  }
  return (
    <div className="factory">
      <header><a className="brand" href="/">TPS<span> / </span>2026</a><nav aria-label="Navigation principale"><a href={repo}>GitHub</a><a href={sonar}>SonarCloud</a><a href="https://haingue.github.io/nuitdelinfo2026/">Classement</a></nav></header>
      <main>
        <section className="hero"><p className="kicker">NUIT DE L'INFO · DÉFI TOYOTA</p><h1>La qualité se construit.</h1><p>Une usine logicielle inspirée du Toyota Production System : chaque défaut arrête la ligne, chaque amélioration compte.</p><a className="primary" href="#atelier">Entrer dans l'atelier</a></section>
        <section aria-labelledby="principes"><h2 id="principes">Les quatre principes</h2><div className="principles">
          <article><h3>Jidoka</h3><p>Arrêter la production dès qu'un défaut est détecté.</p></article>
          <article><h3>Kaizen</h3><p>Améliorer progressivement le produit et sa fabrication.</p></article>
          <article><h3>Heijunka</h3><p>Livrer à un rythme régulier, sans précipitation finale.</p></article>
          <article><h3>Poka-yoke</h3><p>Empêcher les erreurs grâce à des contrôles simples.</p></article>
        </div></section>
        <section id="atelier" aria-labelledby="atelier-title"><p className="kicker">ATELIER DU MUSÉE · 2006–2046</p><h2 id="atelier-title">Construire une fiche de qualité</h2><p>Simulation pédagogique locale : choisissez une réalisation humaine, vérifiez les critères et autorisez sa publication fictive. Ce résultat ne représente pas un scan SonarCloud.</p>
          <div className="workbench"><div><label htmlFor="exhibit">Réalisation à contrôler</label><select id="exhibit" value={selected} onChange={event => selectExhibit(event.target.value)}>{exhibits.map(item => <option key={item.id} value={item.id}>{item.year} — {item.title}</option>)}</select>
            <article className="exhibit"><p className="kicker">{exhibit.year} · {exhibit.kind}</p><h3>{exhibit.title}</h3><p>{exhibit.summary}</p>{exhibit.source ? <a href={exhibit.source}>Consulter la source officielle</a> : <p>Aucune source historique : scénario explicitement fictif.</p>}</article></div>
            <div className="gate"><h3>Contrôles avant publication</h3><fieldset><legend>Critères à examiner</legend>{stations.map(station => <label className="check" key={station.id}><input type="checkbox" checked={checked.includes(station.id)} onChange={() => toggle(station.id)}/><span>{station.label}<small>{station.principle}</small></span></label>)}</fieldset>
              <p role="status" className={gate.ready ? "ready" : "blocked"}>{published ? "Fiche publiée dans la simulation." : gate.ready ? "Ligne prête — tous les contrôles sont validés." : `Ligne arrêtée — ${gate.missing.length} contrôle(s) restant(s).`}</p>
              <button type="button" disabled={!gate.ready || published} onClick={() => setPublished(true)}>Publier la fiche (simulation)</button><button type="button" className="secondary" onClick={() => selectExhibit(selected)}>Réinitialiser</button>
            </div></div>
        </section>
        <section aria-labelledby="evidence"><h2 id="evidence">Preuves de production</h2><p>Les résultats réels restent consultables auprès de leurs sources. Aucun score n'est simulé ici.</p><div className="links"><a href={repo + "/actions"}>Exécutions CI</a><a href={repo + "/commits/main/"}>Historique Git</a><a href={sonar}>Quality Gate SonarCloud</a><a href="https://github.com/Haingue/nuitdelinfo2026">Règlement Toyota</a></div></section>
      </main><footer>Projet indépendant · Défi Toyota TPS · Nuit de l'Info 2026</footer>
    </div>
  );
}
