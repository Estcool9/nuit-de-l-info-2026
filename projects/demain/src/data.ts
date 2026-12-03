export type MetricKey = "water" | "energy" | "health" | "solidarity";
export type Metrics = Record<MetricKey, number>;

export type Choice = {
  title: string;
  subtitle: string;
  consequence: string;
  delta: Partial<Metrics>;
  tag: string;
};

export type Scenario = {
  year: string;
  chapter: string;
  title: string;
  intro: string;
  context: string;
  choices: Choice[];
};

export const initialMetrics: Metrics = {
  water: 52,
  energy: 48,
  health: 56,
  solidarity: 50,
};

export const scenarios: Scenario[] = [
  {
    year: "2030",
    chapter: "01 / RESSOURCES",
    title: "L'eau n'attend pas",
    intro: "Une sécheresse historique frappe plusieurs régions. Les réserves baissent, les récoltes sont menacées et des villes doivent apprendre à partager.",
    context: "Tu disposes d'un budget limité et d'une fenêtre de décision de six mois. Quelle voie privilégies-tu ?",
    choices: [
      {
        title: "Réinventer les réseaux",
        subtitle: "Détecter les fuites et réutiliser chaque goutte.",
        consequence: "Les réseaux deviennent plus sobres. Les résultats sont progressifs, mais ils profitent à toute la région.",
        delta: { water: 16, energy: 2, solidarity: 7 },
        tag: "RÉSILIENCE",
      },
      {
        title: "Dessaler à grande échelle",
        subtitle: "Produire de l'eau potable à partir de la mer.",
        consequence: "La production augmente vite. Le défi se déplace vers l'énergie, les coûts et la protection des littoraux.",
        delta: { water: 19, energy: -9, solidarity: 1 },
        tag: "CAPACITÉ",
      },
      {
        title: "Partager autrement",
        subtitle: "Organiser la coopération entre territoires.",
        consequence: "La distribution devient plus juste. La confiance et la coordination deviennent des ressources essentielles.",
        delta: { water: 8, solidarity: 16, health: 3 },
        tag: "COOPÉRATION",
      },
    ],
  },
  {
    year: "2036",
    chapter: "02 / ÉNERGIE",
    title: "Une planète sous tension",
    intro: "Les besoins en électricité explosent. Les villes veulent se décarboner sans laisser les territoires isolés de côté.",
    context: "Tu dois choisir le prochain grand investissement collectif.",
    choices: [
      {
        title: "Relier les énergies",
        subtitle: "Des réseaux intelligents qui équilibrent production et stockage.",
        consequence: "Les territoires partagent leurs surplus. Le réseau gagne en souplesse, mais doit être pensé pour résister aux crises.",
        delta: { energy: 17, solidarity: 8, water: 1 },
        tag: "RÉSEAU",
      },
      {
        title: "Produire au plus près",
        subtitle: "Des communautés énergétiques locales.",
        consequence: "Les habitants deviennent acteurs de la production. L'autonomie progresse avec un effort collectif durable.",
        delta: { energy: 11, solidarity: 12, health: 2 },
        tag: "AUTONOMIE",
      },
      {
        title: "Accélérer la recherche",
        subtitle: "Financer des technologies de stockage de nouvelle génération.",
        consequence: "Le pari scientifique ouvre des possibilités. Les bénéfices dépendent du partage des résultats et de l'accès aux technologies.",
        delta: { energy: 20, health: 2, solidarity: -2 },
        tag: "RECHERCHE",
      },
    ],
  },
  {
    year: "2042",
    chapter: "03 / SOCIÉTÉ",
    title: "Le progrès, pour qui ?",
    intro: "La médecine prédictive, les assistants intelligents et l'apprentissage personnalisé ont transformé le quotidien. Mais tout le monde n'en profite pas de la même façon.",
    context: "La réussite ne se mesure plus seulement à ce que l'on sait faire, mais à qui peut en bénéficier.",
    choices: [
      {
        title: "Un socle universel",
        subtitle: "Garantir à tous l'accès aux outils essentiels.",
        consequence: "La technologie devient un bien partagé. L'impact est moins spectaculaire au départ, mais la société gagne en confiance.",
        delta: { health: 14, solidarity: 16, energy: -1 },
        tag: "INCLUSION",
      },
      {
        title: "Des laboratoires ouverts",
        subtitle: "Faire collaborer chercheurs, citoyens et territoires.",
        consequence: "Les innovations circulent plus vite. Les usages sont débattus et améliorés avec les personnes concernées.",
        delta: { health: 12, solidarity: 10, water: 1 },
        tag: "OUVERTURE",
      },
      {
        title: "L'audace scientifique",
        subtitle: "Concentrer les moyens sur les découvertes de rupture.",
        consequence: "Les découvertes peuvent changer la donne. Il faut veiller à ne pas creuser les écarts pendant la transition.",
        delta: { health: 20, solidarity: -7, energy: 1 },
        tag: "RUPTURE",
      },
    ],
  },
];

export const timeline = [
  {
    year: "2007",
    label: "Le monde tient dans une poche",
    description: "L'iPhone est présenté. L'interface tactile et l'internet mobile vont profondément transformer les usages numériques.",
    kind: "archive" as const,
    category: "NUMÉRIQUE",
    source: "Apple Newsroom",
    url: "https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/",
  },
  {
    year: "2012",
    label: "Une nouvelle grammaire du vivant",
    description: "Des chercheurs décrivent l'utilisation de CRISPR-Cas9 pour l'édition ciblée de l'ADN, ouvrant une nouvelle voie en biologie.",
    kind: "archive" as const,
    category: "SCIENCES",
    source: "Science — Jinek et al.",
    url: "https://doi.org/10.1126/science.1225829",
  },
  {
    year: "2015",
    label: "Un horizon commun",
    description: "L'Accord de Paris est adopté : les pays s'engagent dans un effort mondial pour limiter le réchauffement climatique.",
    kind: "archive" as const,
    category: "PLANÈTE",
    source: "ONU — UNFCCC",
    url: "https://unfccc.int/process-and-meetings/the-paris-agreement",
  },
  {
    year: "2020",
    label: "La science à grande vitesse",
    description: "Les premiers vaccins contre la COVID-19 fondés sur l'ARN messager sont autorisés, après des décennies de recherche.",
    kind: "archive" as const,
    category: "SANTÉ",
    source: "Agence européenne des médicaments",
    url: "https://www.ema.europa.eu/en/news/ema-recommends-first-covid-19-vaccine-authorisation-eu",
  },
  {
    year: "2021",
    label: "Un premier envol sur Mars",
    description: "Ingenuity réalise le premier vol motorisé et contrôlé sur une autre planète.",
    kind: "archive" as const,
    category: "EXPLORATION",
    source: "NASA",
    url: "https://www.nasa.gov/news-release/nasas-ingenuity-mars-helicopter-succeeds-in-historic-first-flight/",
  },
  {
    year: "2022",
    label: "L'univers en haute définition",
    description: "Le télescope James-Webb dévoile ses premières images scientifiques, ouvrant une nouvelle fenêtre sur l'univers.",
    kind: "archive" as const,
    category: "EXPLORATION",
    source: "NASA",
    url: "https://science.nasa.gov/mission/webb/",
  },
  {
    year: "2023",
    label: "Un morceau d'astéroïde à la maison",
    description: "La mission OSIRIS-REx rapporte sur Terre un échantillon de l'astéroïde Bennu.",
    kind: "archive" as const,
    category: "SCIENCES",
    source: "NASA",
    url: "https://science.nasa.gov/mission/osiris-rex/",
  },
  {
    year: "2030",
    label: "L'eau devient une intelligence collective",
    description: "Et si les réseaux, les capteurs et la coopération locale permettaient d'éviter le gaspillage à grande échelle ?",
    kind: "horizon" as const,
    category: "HORIZON POSSIBLE",
    source: "Projection narrative DEMAIN",
    url: "",
  },
  {
    year: "2036",
    label: "L'énergie circule autrement",
    description: "Des territoires interconnectés pourraient partager production, stockage et sobriété au lieu de fonctionner en silos.",
    kind: "horizon" as const,
    category: "HORIZON POSSIBLE",
    source: "Projection narrative DEMAIN",
    url: "",
  },
  {
    year: "2046",
    label: "Le futur reste à écrire",
    description: "Aucune technologie ne sauve le monde seule. Les grandes réussites de demain dépendront aussi de nos choix collectifs.",
    kind: "horizon" as const,
    category: "HORIZON POSSIBLE",
    source: "Le futur est une invitation",
    url: "",
  },
];

export const challenges = [
  {
    id: "water",
    title: "Rendre l'eau accessible",
    text: "Comment garantir une eau saine sans épuiser les ressources ?",
    icon: "DROP",
  },
  {
    id: "health",
    title: "Soigner plus tôt",
    text: "Comment rendre la prévention et les soins accessibles à chacun ?",
    icon: "CARE",
  },
  {
    id: "energy",
    title: "Libérer une énergie juste",
    text: "Comment produire, stocker et partager une énergie bas carbone ?",
    icon: "POWER",
  },
];

export const technologies = [
  { id: "bio", name: "Bio-matériaux", detail: "Réparer, filtrer, cultiver.", symbol: "BIO" },
  { id: "ai", name: "IA coopérative", detail: "Aider à décider ensemble.", symbol: "IA" },
  { id: "sensor", name: "Capteurs frugaux", detail: "Mesurer sans gaspiller.", symbol: "IoT" },
  { id: "solar", name: "Solaire nouvelle génération", detail: "Produire au plus près.", symbol: "SUN" },
  { id: "open", name: "Science ouverte", detail: "Partager les découvertes.", symbol: "OPEN" },
  { id: "circular", name: "Économie circulaire", detail: "Réutiliser avant d'extraire.", symbol: "↻" },
];