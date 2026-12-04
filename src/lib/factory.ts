// Runtime immutability matters too: the required checks must not be changed
// by code using the exported station definitions.
export const stations = Object.freeze([
  Object.freeze({ id: "source", label: "Source ou statut fictif vérifié", principle: "Poka-yoke" } as const),
  Object.freeze({ id: "accuracy", label: "Date et nature de l'événement vérifiées", principle: "Jidoka" } as const),
  Object.freeze({ id: "clarity", label: "Explication accessible au public", principle: "Kaizen" } as const),
] as const);

export type StationId = typeof stations[number]["id"];

export const exhibits = [
  {
    id: "higgs", year: 2012, title: "Une nouvelle particule au CERN", kind: "Histoire documentée",
    summary: "Le 4 juillet 2012, les collaborations ATLAS et CMS annoncent au CERN une nouvelle particule compatible avec le boson de Higgs. Sa nature reste alors à confirmer par d'autres mesures.",
    story: "Des équipes confrontent leurs mesures à une idée proposée en 1964. La découverte éclaire le mécanisme par lequel des particules élémentaires acquièrent leur masse, et montre comment une hypothèse devient un savoir vérifié.",
    question: "Comment raconter une découverte sans effacer les doutes qui l'ont précédée ?",
    source: "https://home.cern/science/physics/higgs-boson",
  },
  {
    id: "ligo", year: 2015, title: "Les premières ondes gravitationnelles détectées", kind: "Histoire documentée",
    summary: "Le 14 septembre 2015, les deux détecteurs LIGO enregistrent des ondes gravitationnelles issues de la fusion de deux trous noirs.",
    story: "Les collaborations LIGO et Virgo analysent les données de ces deux instruments. Le résultat ouvre une nouvelle manière d'explorer l'Univers : observer les infimes déformations de l'espace-temps, au-delà de la lumière reçue par les télescopes.",
    question: "Qu'apprend-on en regardant le même Univers avec des instruments différents ?",
    source: "https://www.ligo.caltech.edu/page/press-release-gw150914",
  },
  {
    id: "malaria", year: 2021, title: "Un vaccin contre le paludisme recommandé", kind: "Histoire documentée",
    summary: "Le 6 octobre 2021, l'OMS recommande le vaccin RTS,S pour les enfants dans les régions où la transmission du paludisme à P. falciparum est modérée ou élevée.",
    story: "Cette décision s'appuie sur un programme pilote au Ghana, au Kenya et au Malawi, mené dans les services de santé pour enfants. Elle ajoute un outil aux moyens de prévention existants et souligne le rôle des équipes de terrain dans l'accès à la prévention.",
    question: "Comment une découverte peut-elle devenir accessible aux enfants qui en ont besoin ?",
    source: "https://www.who.int/news/item/06-10-2021-who-recommends-groundbreaking-malaria-vaccine-for-children-at-risk",
  },
  {
    id: "webb", year: 2021, title: "Le télescope James Webb", kind: "Histoire documentée",
    summary: "Lancé le 25 décembre 2021, le télescope James Webb explore l'Univers en infrarouge. Il est porté par la NASA, l'Agence spatiale européenne et l'Agence spatiale canadienne.",
    story: "Ce projet rassemble des équipes au-delà des frontières pour étudier les étoiles, les galaxies et les systèmes planétaires. Ses observations offrent aux astronomes du monde entier un outil pour interroger nos origines et faire grandir les connaissances.",
    question: "Quelle question sur nos origines voudriez-vous transmettre aux astronomes de demain ?",
    source: "https://science.nasa.gov/mission/webb/",
  },
  {
    id: "future", year: 2046, title: "Une bibliothèque scientifique ouverte", kind: "Scénario fictif",
    summary: "Dans cette fiction située en 2046, des habitants, des scientifiques et des bibliothécaires entretiennent un réseau de maisons du savoir. Chaque découverte y garde ses sources, ses incertitudes et un récit compréhensible par tous.",
    story: "Les connaissances pourraient voyager sous forme de collections traduites, consultables même sans connexion. Les visiteurs deviendraient à leur tour passeurs de savoir : ils pourraient vérifier une source, signaler un doute et raconter ce qu'ils ont appris.",
    question: "Que faudrait-il inventer ensemble pour que personne ne reste à la porte du savoir ?",
    source: null,
  },
] as const;

export type Exhibit = typeof exhibits[number];
export type ExhibitId = Exhibit["id"];
export type Passport = Readonly<{ checked: readonly StationId[]; published: boolean }>;
export type Passports = Partial<Record<ExhibitId, Passport>>;
export type FactoryAction =
  | { type: "toggle"; station: StationId }
  | { type: "publish" }
  | { type: "reset" };

const emptyPassport: Passport = Object.freeze({ checked: Object.freeze([] as StationId[]), published: false });

export function evaluateGate(checked: readonly StationId[]) {
  const checkedIds = new Set(checked);
  const missing = stations.filter(station => !checkedIds.has(station.id));
  return { ready: missing.length === 0, missing: missing.map(station => station.label) };
}

export function getPassport(passports: Passports, id: ExhibitId): Passport {
  return passports[id] ?? emptyPassport;
}

export function updatePassport(passports: Passports, id: ExhibitId, action: FactoryAction): Passports {
  const previous = getPassport(passports, id);
  switch (action.type) {
    case "toggle": {
      const checked = previous.checked.includes(action.station)
        ? previous.checked.filter(station => station !== action.station)
        : [...previous.checked, action.station];
      return { ...passports, [id]: { checked, published: false } };
    }
    case "publish":
      if (previous.published || !evaluateGate(previous.checked).ready) return passports;
      return { ...passports, [id]: { ...previous, published: true } };
    case "reset":
      return { ...passports, [id]: emptyPassport };
  }
}

export function countPublished(passports: Passports): number {
  return exhibits.reduce((count, exhibit) => count + Number(getPassport(passports, exhibit.id).published), 0);
}
