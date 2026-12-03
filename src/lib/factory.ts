export const stations = [
  { id: "source", label: "Source ou statut fictif vérifié", principle: "Poka-yoke" },
  { id: "accuracy", label: "Date et nature de l'événement vérifiées", principle: "Jidoka" },
  { id: "clarity", label: "Explication accessible au public", principle: "Kaizen" },
] as const;

export type StationId = typeof stations[number]["id"];

export const exhibits = [
  { id: "higgs", year: 2012, title: "Une nouvelle particule au CERN", kind: "Histoire documentée", summary: "Le 4 juillet 2012, les équipes ATLAS et CMS annoncent une particule compatible avec le boson de Higgs. La confirmation de sa nature demande encore des analyses.", source: "https://home.cern/science/physics/higgs-boson" },
  { id: "ligo", year: 2015, title: "Les premières ondes gravitationnelles détectées", kind: "Histoire documentée", summary: "Le 14 septembre 2015, les deux détecteurs LIGO observent le signal de la fusion de deux trous noirs. La découverte ouvre une nouvelle façon d'étudier l'Univers.", source: "https://www.ligo.caltech.edu/page/press-release-gw150914" },
  { id: "malaria", year: 2021, title: "Un vaccin contre le paludisme recommandé", kind: "Histoire documentée", summary: "Le 6 octobre 2021, l'OMS recommande le vaccin RTS,S pour les enfants dans les régions où la transmission du paludisme à P. falciparum est modérée ou élevée.", source: "https://www.who.int/news/item/06-10-2021-who-recommends-groundbreaking-malaria-vaccine-for-children-at-risk" },
  { id: "webb", year: 2021, title: "Le télescope James Webb", kind: "Histoire documentée", summary: "Lancé le 25 décembre 2021, Webb observe l'Univers en infrarouge grâce à une coopération internationale.", source: "https://science.nasa.gov/mission/webb/" },
  { id: "future", year: 2046, title: "Une bibliothèque scientifique ouverte", kind: "Scénario fictif", summary: "Imaginons un musée mondial où les connaissances scientifiques sont accessibles et vérifiables par tous. Ce scénario n'est pas une prédiction.", source: null },
] as const;

export type Exhibit = typeof exhibits[number];
export type ExhibitId = Exhibit["id"];
export type Passport = Readonly<{ checked: readonly StationId[]; published: boolean }>;
export type Passports = Partial<Record<ExhibitId, Passport>>;
export type FactoryAction =
  | { type: "toggle"; station: StationId }
  | { type: "publish" }
  | { type: "reset" };

const emptyPassport: Passport = { checked: [], published: false };

export function evaluateGate(checked: readonly StationId[]) {
  const missing = stations.filter(station => !checked.includes(station.id));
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
  return exhibits.filter(exhibit => getPassport(passports, exhibit.id).published).length;
}
