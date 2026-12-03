import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Atom, AudioLines, Check, ChevronRight,
  CircleHelp, Compass, Cpu, Droplets, Globe2, HeartPulse, Leaf, Lightbulb,
  Menu, Orbit, Play, RotateCcw, ShieldCheck, Sparkles, Volume2, VolumeX, Wind, X, Zap
} from "lucide-react";
import {
  challenges, initialMetrics, scenarios, technologies, timeline,
  type MetricKey, type Metrics
} from "./data";
import { applyMetricDelta } from "./metrics.js";
import { useSound } from "./hooks/useSound";

const metricMeta: { key: MetricKey; label: string; icon: typeof Droplets; color: string }[] = [
  { key: "water", label: "Eau", icon: Droplets, color: "aqua" },
  { key: "energy", label: "Énergie", icon: Zap, color: "amber" },
  { key: "health", label: "Santé", icon: HeartPulse, color: "coral" },
  { key: "solidarity", label: "Lien humain", icon: Globe2, color: "violet" },
];

function App() {
  const reduceMotion = useReducedMotion();
  const { enabled: soundEnabled, toggle: toggleSound, play } = useSound();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [started, setStarted] = useState(false);
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [metrics, setMetrics] = useState<Metrics>(initialMetrics);
  const [choiceIndex, setChoiceIndex] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [timelineFilter, setTimelineFilter] = useState<"all" | "archive" | "horizon">("all");
  const [challenge, setChallenge] = useState("water");
  const [selectedTech, setSelectedTech] = useState<string[]>(["sensor", "open"]);
  const [invention, setInvention] = useState(false);

  const activeScenario = scenarios[scenarioIndex];
  const visibleTimeline = useMemo(
    () => timeline.filter((item) => timelineFilter === "all" || item.kind === timelineFilter),
    [timelineFilter],
  );

  const jumpTo = (id: string) => {
    setMobileMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  const startJourney = () => {
    setStarted(true);
    play(660, 0.16);
    window.setTimeout(() => jumpTo("simulation"), 160);
  };

  const choose = (index: number) => {
    if (choiceIndex !== null) return;
    const picked = activeScenario.choices[index];
    setChoiceIndex(index);
    setMetrics((current) => applyMetricDelta(current, picked.delta));
    play(520 + index * 110, 0.14, "triangle");
  };

  const continueSimulation = () => {
    if (scenarioIndex < scenarios.length - 1) {
      setScenarioIndex((current) => current + 1);
      setChoiceIndex(null);
      play(740, 0.12);
    } else {
      setFinished(true);
      play(880, 0.28);
    }
  };

  const resetSimulation = () => {
    setScenarioIndex(0);
    setMetrics(initialMetrics);
    setChoiceIndex(null);
    setFinished(false);
    setStarted(false);
    jumpTo("simulation");
  };

  const toggleTechnology = (id: string) => {
    setSelectedTech((current) => current.includes(id)
      ? current.filter((value) => value !== id)
      : [...current, id]);
    setInvention(false);
    play(390, 0.07);
  };

  const buildInvention = () => {
    if (selectedTech.length < 2) return;
    setInvention(true);
    play(780, 0.2, "sine");
  };

  const currentChallenge = challenges.find((item) => item.id === challenge) ?? challenges[0];
  const selectedNames = technologies.filter((item) => selectedTech.includes(item.id)).map((item) => item.name);
  const inventionTitle = challenge === "water"
    ? "AQUA / COMMUN"
    : challenge === "health"
      ? "VITAL / OPEN"
      : "FLUX / PARTAGÉ";

  return (
    <main>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top" onClick={(event) => { event.preventDefault(); jumpTo("top"); }}>
          <span className="brand-mark"><Orbit size={19} strokeWidth={1.7} /></span>
          <span>DEMAIN<small>LE FUTUR SE CHOISIT</small></span>
        </a>
        <button className="mobile-toggle" type="button" onClick={() => setMobileMenu((open) => !open)} aria-label={mobileMenu ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={mobileMenu}>
          {mobileMenu ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={mobileMenu ? "navigation is-open" : "navigation"} aria-label="Navigation principale">
          <a href="#simulation" onClick={(event) => { event.preventDefault(); jumpTo("simulation"); }}>Le voyage</a>
          <a href="#laboratoire" onClick={(event) => { event.preventDefault(); jumpTo("laboratoire"); }}>Invente 2046</a>
          <a href="#chronologie" onClick={(event) => { event.preventDefault(); jumpTo("chronologie"); }}>Chronologie</a>
          <button className="sound-toggle" type="button" onClick={toggleSound} aria-label={soundEnabled ? "Désactiver le son" : "Activer le son"}>
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            <span>{soundEnabled ? "SON ACTIVÉ" : "SON DÉSACTIVÉ"}</span>
          </button>
        </nav>
      </header>

      <section id="top" className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> MUSÉE DU FUTUR · 2026—2046</div>
          <h1>Le futur<br /><em>se choisit.</em></h1>
          <p>Tu viens de traverser vingt années de découvertes. Quarante autres t'attendent. Ce que tu vas en faire ne dépend que de nous.</p>
          <div className="hero-actions">
            <button type="button" className="button-primary" onClick={startJourney}>Commencer le voyage <ArrowRight size={17} /></button>
            <a className="button-secondary" href="#chronologie" onClick={(event) => { event.preventDefault(); jumpTo("chronologie"); }}>Explorer les archives <ArrowDown size={16} /></a>
          </div>
          <div className="hero-footnote"><span>40 ANS D'HISTOIRE</span><span>3 EXPÉRIENCES</span><span>UN FUTUR À CONSTRUIRE</span></div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="planet"><div className="planet-glow" /><div className="planet-land land-one" /><div className="planet-land land-two" /><div className="planet-land land-three" /><div className="planet-grid" /></div>
          <div className="visual-tag tag-top"><span>MISSION</span><strong>2046</strong></div>
          <div className="visual-tag tag-bottom"><span>HORIZON</span><strong>OPEN</strong></div>
          <div className="visual-coordinate">48°51'24.0"N<br />2°21'08.0"E</div>
        </div>
      </section>

      <section className="intro-strip" aria-label="Présentation">
        <div><span className="strip-index">01</span><p>COMPRENDRE LE CHEMIN<br /><strong>Les réussites qui nous ont menés ici.</strong></p></div>
        <div><span className="strip-index">02</span><p>CHOISIR UNE DIRECTION<br /><strong>Chaque décision dessine une trajectoire.</strong></p></div>
        <div><span className="strip-index">03</span><p>INVENTER LA SUITE<br /><strong>Le futur se construit ensemble.</strong></p></div>
      </section>

      <section id="simulation" className="simulation-section">
        <div className="section-heading">
          <div><span className="eyebrow">01 / SIMULATION</span><h2>Construis ton futur.</h2></div>
          <p>Trois décisions. Plusieurs chemins. Aucun avenir n'est écrit d'avance.</p>
        </div>

        {!started ? (
          <div className="simulation-start">
            <div className="start-symbol"><Compass size={34} strokeWidth={1.3} /></div>
            <div><span className="mini-label">TA PREMIÈRE DÉCISION</span><h3>Tu es aux commandes.</h3><p>En 2030, les ressources deviennent la priorité absolue. Tu peux choisir une solution rapide, durable ou collective.</p></div>
            <button type="button" className="button-primary" onClick={startJourney}>Lancer la simulation <ArrowRight size={17} /></button>
          </div>
        ) : !finished ? (
          <div className="simulation-layout">
            <div className="simulation-story">
              <div className="story-topline"><span>{activeScenario.chapter}</span><span>SCÉNARIO {scenarioIndex + 1} / {scenarios.length}</span></div>
              <span className="story-year">{activeScenario.year}</span>
              <h3>{activeScenario.title}</h3>
              <p>{activeScenario.intro}</p>
              <p className="story-context">{activeScenario.context}</p>
              {choiceIndex !== null && <div className="consequence-panel"><ShieldCheck size={18} /><div><span>CONSÉQUENCE</span><p>{activeScenario.choices[choiceIndex].consequence}</p></div></div>}
              <div className="story-controls">
                {choiceIndex !== null ? <button className="button-primary" type="button" onClick={continueSimulation}>{scenarioIndex < scenarios.length - 1 ? "Continuer" : "Voir ma trajectoire"} <ArrowRight size={17} /></button> : <span className="choice-hint">CHOISIS UNE VOIE POUR CONTINUER</span>}
              </div>
            </div>
            <div className="choice-column">
              <div className="choice-list">
                {activeScenario.choices.map((choice, index) => (
                  <button key={choice.title} type="button" className={choiceIndex === index ? "choice-card selected" : "choice-card"} onClick={() => choose(index)} disabled={choiceIndex !== null}>
                    <span className="choice-number">0{index + 1}</span><span className="choice-content"><strong>{choice.title}</strong><small>{choice.subtitle}</small></span><ChevronRight size={19} />
                  </button>
                ))}
              </div>
              <div className="metrics-panel">
                <div className="metrics-heading"><span>INDICATEURS COLLECTIFS</span><small>SIMULATION / 100</small></div>
                {metricMeta.map(({ key, label, icon: Icon, color }) => (
                  <div className="metric-row" key={key}>
                    <div className="metric-top"><span><Icon size={15} /> {label}</span><strong>{metrics[key]}</strong></div>
                    <div className="metric-track"><motion.div className={`metric-fill ${color}`} animate={{ width: `${metrics[key]}%` }} transition={{ duration: 0.7 }} /></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="simulation-result">
            <div className="result-symbol"><Sparkles size={31} /></div>
            <span className="eyebrow">TRAJECTOIRE TERMINÉE</span>
            <h3>Le futur que tu as choisi.</h3>
            <p>Ces indicateurs racontent une histoire, pas une vérité scientifique. Ils rendent visibles les compromis de tes décisions.</p>
            <div className="result-metrics">{metricMeta.map(({ key, label }) => <div key={key}><span>{label}</span><strong>{metrics[key]}<small>/100</small></strong></div>)}</div>
            <button className="button-secondary" type="button" onClick={resetSimulation}><RotateCcw size={15} /> Recommencer</button>
          </div>
        )}
      </section>

      <section id="laboratoire" className="lab-section">
        <div className="section-heading">
          <div><span className="eyebrow">02 / LABORATOIRE</span><h2>Invente 2046.</h2></div>
          <p>Les grandes avancées naissent parfois d'idées qui, au départ, n'avaient rien à faire ensemble.</p>
        </div>
        <div className="lab-layout">
          <div className="lab-challenges">
            <span className="mini-label">CHOISIS TON DÉFI</span>
            {challenges.map((item) => <button key={item.id} type="button" className={challenge === item.id ? "challenge-card active" : "challenge-card"} onClick={() => { setChallenge(item.id); setInvention(false); }}><span className="challenge-icon">{item.icon}</span><span><strong>{item.title}</strong><small>{item.text}</small></span><ChevronRight size={17} /></button>)}
          </div>
          <div className="lab-workspace">
            <div className="workspace-header"><span>ASSEMBLE TES BRIQUES</span><small>{selectedTech.length} SÉLECTIONNÉES</small></div>
            <div className="tech-grid">{technologies.map((tech) => <button key={tech.id} type="button" className={selectedTech.includes(tech.id) ? "tech-card selected" : "tech-card"} onClick={() => toggleTechnology(tech.id)}><span className="tech-symbol">{tech.symbol}</span><strong>{tech.name}</strong><small>{tech.detail}</small>{selectedTech.includes(tech.id) && <Check size={15} />}</button>)}</div>
            <div className="workspace-footer"><span>MINIMUM 2 BRIQUES</span><button type="button" className="button-primary" disabled={selectedTech.length < 2} onClick={buildInvention}>Générer une piste <Sparkles size={16} /></button></div>
            {invention && <div className="invention-result"><span className="eyebrow">PISTE D'INVENTION · {currentChallenge.title}</span><h3>{inventionTitle}</h3><p>Une proposition à explorer : combiner {selectedNames.join(" + ").toLowerCase()} pour répondre à « {currentChallenge.title.toLowerCase()} ». Cette piste est une invitation à expérimenter, pas une prédiction.</p></div>}
          </div>
        </div>
      </section>

      <section id="chronologie" className="timeline-section">
        <div className="section-heading">
          <div><span className="eyebrow">03 / CHRONOLOGIE</span><h2>Les 40 années qui ont tout changé.</h2></div>
          <p>Les archives racontent ce qui s'est passé. Les horizons ouvrent ce qui pourrait advenir.</p>
        </div>
        <div className="timeline-toolbar">
          <div className="timeline-legend"><span><i className="legend-dot archive" /> FAITS DOCUMENTÉS</span><span><i className="legend-dot horizon" /> HORIZONS POSSIBLES</span></div>
          <div className="filter-group" role="group" aria-label="Filtrer la chronologie">
            {([["all", "TOUT"], ["archive", "ARCHIVES"], ["horizon", "HORIZONS"]] as const).map(([value, label]) => <button key={value} type="button" className={timelineFilter === value ? "active" : ""} onClick={() => setTimelineFilter(value)}>{label}</button>)}
          </div>
        </div>
        <div className="timeline-list">
          {visibleTimeline.map((item) => (
            <article key={`${item.year}-${item.label}`} className={item.kind === "archive" ? "timeline-item archive" : "timeline-item horizon"}>
              <div className="timeline-year">{item.year}</div><div className="timeline-marker"><span /></div>
              <div className="timeline-content"><div className="timeline-meta"><span>{item.category}</span><span>{item.source}</span></div><h3>{item.label}</h3><p>{item.description}</p>{item.kind === "archive" && <a href={item.url} target="_blank" rel="noreferrer">Consulter la source <ArrowUpRight size={13} /></a>}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="closing-section">
        <div className="closing-orbit"><div /><div /><div /></div>
        <div className="closing-copy"><span className="eyebrow">LE FUTUR N'EST PAS UN LIEU</span><h2>Il est une<br /><em>décision.</em></h2><p>Ce musée n'a pas de dernière salle. À toi d'écrire la prochaine histoire.</p><button className="button-primary" type="button" onClick={resetSimulation}>Recommencer le voyage <RotateCcw size={16} /></button></div>
      </section>

      <footer className="site-footer">
        <div className="footer-top"><a className="footer-brand" href="#top" onClick={(event) => { event.preventDefault(); jumpTo("top"); }}><Orbit size={20} /> DEMAIN</a><p>Un musée pour se souvenir.<br />Un laboratoire pour choisir la suite.</p><div className="footer-links"><a href="https://www.nuitdelinfo.com/" target="_blank" rel="noreferrer">Nuit de l'Info <ArrowUpRight size={13} /></a><a href="https://github.com/Estcool9/DEMAIN" target="_blank" rel="noreferrer">Code source <ArrowUpRight size={13} /></a></div></div>
        <div className="footer-bottom"><span>© 2046 / DEMAIN — PROJET LIBRE</span><span>IMAGINÉ EN 2026 · CONSTRUIT POUR DEMAIN</span><span>FAIT AVEC CURIOSITÉ <Sparkles size={12} /></span></div>
      </footer>
    </main>
  );
}

export default App;
