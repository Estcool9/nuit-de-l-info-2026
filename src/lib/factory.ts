export const stations = [
  { id: "source", label: "Source vérifiée", principle: "Poka-yoke" },
  { id: "accuracy", label: "Date et nature de l'événement vérifiées", principle: "Jidoka" },
  { id: "clarity", label: "Explication accessible au public", principle: "Kaizen" },
] as const;

export type StationId = typeof stations[number]["id"];

export const exhibits = [
  { id: "higgs", year: 2012, title: "Une nouvelle particule au CERN", kind: "Histoire documentée", summary: "Le 4 juillet 2012, les équipes ATLAS et CMS annoncent une particule compatible avec le boson de Higgs. La confirmation de sa nature demande encore des analyses.", source: "https://home.cern/science/physics/higgs-boson" },
  { id: "webb", year: 2021, title: "Le télescope James Webb", kind: "Histoire documentée", summary: "Lancé le 25 décembre 2021, Webb observe l'Univers en infrarouge grâce à une coopération internationale.", source: "https://science.nasa.gov/mission/webb/" },
  { id: "future", year: 2046, title: "Une bibliothèque scientifique ouverte", kind: "Scénario fictif", summary: "Imaginons un musée mondial où les connaissances scientifiques sont accessibles et vérifiables par tous. Ce scénario n'est pas une prédiction.", source: null },
] as const;

export function evaluateGate(checked: readonly StationId[]) {
  const missing = stations.filter(station => !checked.includes(station.id));
  return { ready: missing.length === 0, missing: missing.map(station => station.label) };
}
