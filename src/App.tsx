import { useMemo, useState } from "react";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Blocks, BookOpen, CheckCircle2,
  ChevronRight, ExternalLink, GitBranch, Layers3, Search, ShieldCheck,
  Workflow, X
} from "lucide-react";
import projects from "../projects/registry.json";
import catalog from "../projects/nuit-de-l-info/challenges/catalog.json";
import {
  countByResearchStatus, filterChallenges, getChallengeById,
  type ChallengeFilter
} from "./lib/catalog";

const NEXTCLOUD_URL = "https://nextcloud.est1.dev/apps/files/files/346656?dir=/Projet%20Perso/Nuit%20de%20l%27info";
const challenges = catalog.challenges;
const researchCounts = countByResearchStatus(challenges);

function Header({ back = false }: { back?: boolean }) {
  return (
    <header className="site-header">
      <a className="wordmark" href="/" aria-label="Retour à l'accueil">
        <span className="wordmark-symbol"><Layers3 size={19} /></span>
        <span>NUIT DE L'INFO<span className="wordmark-accent">/</span>2026</span>
      </a>
      <nav className="header-nav" aria-label="Navigation principale">
        <a href="/projects/nuit-de-l-info">Défis</a>
        <a href="/projects/demain">DEMAIN</a>
        <a href="https://github.com/Estcool9/nuit-de-l-info-2026" target="_blank" rel="noreferrer">GitHub <ExternalLink size={13} /></a>
      </nav>
      {back && <a className="back-link" href="/"><ArrowLeft size={15} /> Tous les projets</a>}
    </header>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const isEvent = project.id === "nuit-de-l-info-2026";
  return (
    <a className={`project-card ${isEvent ? "project-card-featured" : ""}`} href={project.route}>
      <div className="card-topline">
        <span className="mono-label">{isEvent ? "EVENT WORKSPACE / 2026" : "SUBJECT MODULE"}</span>
        <span className={`status-pill status-${project.status}`}>{project.status}</span>
      </div>
      <div className="project-icon">{isEvent ? <Workflow size={25} /> : <Blocks size={25} />}</div>
      <div className="project-content">
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
      </div>
      <div className="card-bottom">
        <span>{isEvent ? "Brief · partner challenges · integrations" : "Independent experience · optional subject"}</span>
        <ArrowUpRight size={18} />
      </div>
    </a>
  );
}

function WorkspaceHome() {
  return (
    <div className="workspace-app">
      <Header />
      <main className="workspace-main">
        <section className="workspace-hero">
          <div className="eyebrow"><span className="pulse-dot" /> PROJECT WORKSPACE <span className="eyebrow-divider" /> OPEN SOURCE</div>
          <h1>One workspace.<br /><em>Several projects.</em></h1>
          <p className="hero-copy">
            Le projet principal est l'espace Nuit de l'Info. Les sujets et défis vivent dans des modules indépendants,
            chacun avec sa documentation, ses tests et sa propre équipe de contributeurs.
          </p>
          <div className="hero-meta">
            <span><GitBranch size={14} /> GitHub-first</span>
            <span><ShieldCheck size={14} /> Pull requests required</span>
            <span><Blocks size={14} /> Modular architecture</span>
          </div>
        </section>

        <section className="section-block">
          <div className="section-heading">
            <div><span className="section-kicker">01 / PROJECT INDEX</span><h2>Projets actifs</h2></div>
            <span className="counter">{projects.length.toString().padStart(2, "0")} PROJECTS</span>
          </div>
          <div className="project-grid">
            {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
            <article className="project-card project-card-placeholder">
              <div className="card-topline"><span className="mono-label">NEXT SUBJECT</span><span className="status-pill status-planned">ready for brief</span></div>
              <div className="project-icon"><Blocks size={25} /></div>
              <div className="project-content">
                <h3>Un nouveau sujet</h3>
                <p>Ajoute un dossier sous projects/, sa fiche README et une entrée dans le registre. Les autres projets restent indépendants.</p>
              </div>
              <div className="card-bottom"><span>See the project rules</span><a href="https://github.com/Estcool9/nuit-de-l-info-2026/blob/main/docs/ARCHITECTURE.md" aria-label="Architecture"><ArrowUpRight size={18} /></a></div>
            </article>
          </div>
        </section>

        <section className="section-block">
          <div className="section-heading">
            <div><span className="section-kicker">02 / CONTRIBUTOR FLOW</span><h2>Agents in parallel</h2></div>
            <span className="counter">NO DEPLOY ACCESS</span>
          </div>
          <div className="workflow-grid">
            <article className="workflow-step"><span>01</span><GitBranch size={20} /><h3>One branch per task</h3><p>Give each agent one folder and one outcome. Avoid shared files and overlapping edits.</p></article>
            <article className="workflow-step"><span>02</span><Blocks size={20} /><h3>Build a module</h3><p>Return code, tests and a short README. No Coolify or server credentials are needed.</p></article>
            <article className="workflow-step"><span>03</span><ShieldCheck size={20} /><h3>Open a pull request</h3><p>GitHub Actions runs lint, tests, coverage, build and dependency checks.</p></article>
            <article className="workflow-step"><span>04</span><CheckCircle2 size={20} /><h3>Maintainer merges</h3><p>Only main is deployed. The maintainer owns release and production access.</p></article>
          </div>
          <div className="docs-links">
            <a href="https://github.com/Estcool9/nuit-de-l-info-2026/blob/main/AGENTS.md"><BookOpen size={16} /> Agent rules <ArrowUpRight size={14} /></a>
            <a href="https://github.com/Estcool9/nuit-de-l-info-2026/blob/main/docs/AI-WORKFLOW.md"><Workflow size={16} /> Parallel workflow <ArrowUpRight size={14} /></a>
            <a href="https://github.com/Estcool9/nuit-de-l-info-2026/blob/main/docs/TPS-CHALLENGE.md"><ShieldCheck size={16} /> Toyota TPS rules <ArrowUpRight size={14} /></a>
          </div>
        </section>

        <section className="source-strip">
          <div><span className="section-kicker">SOURCE MATERIAL</span><h2>Original briefs.<br /><em>One linked archive.</em></h2></div>
          <p>Les PDF officiels et les documents de travail restent dans Nextcloud. GitHub contient la documentation anglaise et la version de travail modifiable par tous les agents.</p>
          <a className="button-link" href={NEXTCLOUD_URL} target="_blank" rel="noreferrer">Ouvrir Nextcloud <ArrowUpRight size={15} /></a>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function ChallengeCard({ challenge }: { challenge: (typeof challenges)[number] }) {
  return (
    <article className="challenge-card">
      <div className="challenge-card-top">
        <span className="mono-label">{challenge.partner}</span>
        <span className={`research-status research-${challenge.researchStatus}`}>{challenge.researchStatus === "reviewed" ? "BRIEF REVIEWED" : "LISTING ONLY"}</span>
      </div>
      <h3>{challenge.title}</h3>
      <p>{challenge.summary}</p>
      <div className="tag-row">{challenge.themes.slice(0, 4).map((tag) => <span key={tag}>{tag}</span>)}</div>
      <div className="integration-line"><span>MODULE TYPE</span><code>{challenge.moduleKind}</code></div>
      <a className="challenge-source" href={challenge.sourceUrl} target="_blank" rel="noreferrer">Brief officiel <ArrowUpRight size={14} /></a>
    </article>
  );
}

function NightInfoWorkspace() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<ChallengeFilter>("all");
  const filtered = useMemo(() => filterChallenges(challenges, query, filter), [query, filter]);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="workspace-app">
      <Header back />
      <main className="workspace-main project-main">
        <div className="breadcrumb"><a href="/">Workspace</a><ChevronRight size={13} /> Projects <ChevronRight size={13} /> Nuit de l'Info 2026</div>
        <section className="project-hero">
          <div className="eyebrow"><span className="pulse-dot" /> MAIN EVENT PROJECT <span className="eyebrow-divider" /> 2026</div>
          <h1>Nuit de l'Info<br /><em>Build it together.</em></h1>
          <p className="hero-copy">The main event project owns the national brief, partner challenge modules and shared integrations. Each contribution lives in its own folder so multiple agents can work in parallel.</p>
          <div className="hero-actions-row">
            <a className="button-link" href="https://www.nuitdelinfo.com/defis" target="_blank" rel="noreferrer">Défis officiels <ArrowUpRight size={15} /></a>
            <a className="button-link button-link-muted" href={NEXTCLOUD_URL} target="_blank" rel="noreferrer">PDF source Nextcloud <ArrowUpRight size={15} /></a>
          </div>
        </section>

        <section className="section-block">
          <div className="section-heading">
            <div><span className="section-kicker">01 / PARTNER CHALLENGES</span><h2>Challenge catalogue</h2></div>
            <span className="counter">{challenges.length.toString().padStart(2, "0")} LISTED</span>
          </div>
          <div className="research-summary">
            <div><strong>{researchCounts.reviewed}</strong><span>Detailed briefs reviewed</span></div>
            <div><strong>{researchCounts.listed}</strong><span>Listing only</span></div>
            <p>Un challenge marqué “listing only” n'a pas encore été étudié en détail. Ouvre son brief officiel avant de coder.</p>
          </div>
          <div className="challenge-toolbar">
            <label className="search-field">
              <Search size={16} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher un défi, un partenaire ou un thème…" aria-label="Rechercher les défis" />
              {query && <button className="clear-search" onClick={() => setQuery("")} aria-label="Effacer"><X size={14} /></button>}
            </label>
            <div className="filter-group" role="group" aria-label="Filtrer par recherche">
              <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>Tous ({challenges.length})</button>
              <button className={filter === "reviewed" ? "active" : ""} onClick={() => setFilter("reviewed")}>Étudiés ({researchCounts.reviewed})</button>
              <button className={filter === "listed" ? "active" : ""} onClick={() => setFilter("listed")}>À étudier ({researchCounts.listed})</button>
            </div>
          </div>
          <div className="challenge-grid">
            {filtered.map((challenge) => <ChallengeCard challenge={challenge} key={challenge.id} />)}
          </div>
          {filtered.length === 0 && <p className="empty-state">Aucun défi ne correspond à cette recherche.</p>}
          <p className="registry-note">Le catalogue officiel évolue. L'édition consultée le 3 décembre 2026 affichait 33 défis ; le lien officiel reste la référence.</p>
        </section>

        <section className="section-block">
          <div className="section-heading"><div><span className="section-kicker">02 / MODULE BOUNDARIES</span><h2>Where new work belongs</h2></div></div>
          <div className="boundary-list">
            <div><code>challenges/&lt;id&gt;/</code><span>Self-contained challenge UI, state, assets and tests.</span></div>
            <div><code>integrations/&lt;id&gt;/</code><span>Shared capabilities such as MCP, P2P, privacy, terminal output and offline support.</span></div>
            <div><code>packages/ui/</code><span>Reusable design-system components with documented props.</span></div>
            <div><code>brief/</code><span>Source notes and acceptance criteria from the official event material.</span></div>
          </div>
          <div className="docs-links">
            <a href="https://github.com/Estcool9/nuit-de-l-info-2026/tree/main/projects/nuit-de-l-info"><BookOpen size={16} /> N2I project folder <ArrowUpRight size={14} /></a>
            <a href="https://github.com/Estcool9/nuit-de-l-info-2026/blob/main/projects/nuit-de-l-info/AGENTS.md"><ShieldCheck size={16} /> N2I agent rules <ArrowUpRight size={14} /></a>
            <a href="https://github.com/Estcool9/nuit-de-l-info-2026/blob/main/docs/CHALLENGE-RESEARCH.md"><Blocks size={16} /> Challenge research <ArrowUpRight size={14} /></a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function ChallengeDetail({ id }: { id: string }) {
  const challenge = getChallengeById(challenges, id);
  if (!challenge) return <NightInfoWorkspace />;

  return (
    <div className="workspace-app">
      <Header back />
      <main className="workspace-main project-main">
        <div className="breadcrumb"><a href="/">Workspace</a><ChevronRight size={13} /><a href="/projects/nuit-de-l-info">Nuit de l'Info</a><ChevronRight size={13} /> {challenge.title}</div>
        <section className="project-hero">
          <div className="eyebrow"><span className="pulse-dot" /> {challenge.partner.toUpperCase()}</div>
          <h1>{challenge.title}</h1>
          <p className="hero-copy">{challenge.summary}</p>
          <div className="hero-actions-row">
            <a className="button-link" href={challenge.sourceUrl} target="_blank" rel="noreferrer">Lire le brief officiel <ArrowUpRight size={15} /></a>
            <a className="button-link button-link-muted" href="/projects/nuit-de-l-info">Retour au catalogue <ArrowRight size={15} /></a>
          </div>
        </section>
        <section className="section-block">
          <div className="section-heading"><div><span className="section-kicker">MODULE STATUS</span><h2>{challenge.researchStatus === "reviewed" ? "Brief reviewed" : "Research required"}</h2></div></div>
          <div className="detail-panel">
            <p>Integration type: <strong>{challenge.moduleKind}</strong></p>
            <p>Proposed folder: <code>projects/nuit-de-l-info/{challenge.moduleKind === "integration" ? "integrations" : "challenges"}/{challenge.id}/</code></p>
            <p>Do not start implementation until the detailed partner brief and its deliverables have been checked.</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Footer() {
  return <footer className="site-footer"><span>NUIT DE L'INFO 2026</span><span>GitHub is the source of truth · Nextcloud holds the original briefs</span></footer>;
}

export default function App() {
  const pathname = window.location.pathname.replace(/\/$/, "") || "/";
  if (pathname === "/projects/nuit-de-l-info") return <NightInfoWorkspace />;
  if (pathname.startsWith("/projects/nuit-de-l-info/challenges/")) {
    return <ChallengeDetail id={pathname.split("/").pop() ?? ""} />;
  }
  return <WorkspaceHome />;
}