import { evaluateGate, exhibits, getPassport, type Passports } from "./lib/factory";

export function collectionText(passports: Passports): string {
  const validated = exhibits.filter(exhibit => {
    const passport = getPassport(passports, exhibit.id);
    return passport.published && evaluateGate(passport.checked).ready;
  });

  return [
    "ANDON / 2046 — Carnet de transmission",
    "Musée des réussites humaines · ESIONE · Nuit de l'Info 2026",
    "Collection personnelle : publication simulée, sans valeur de certification.",
    ...validated.map(exhibit => [
      `${exhibit.year} — ${exhibit.title} (${exhibit.kind})`,
      exhibit.summary,
      exhibit.story,
      exhibit.source ? `Source : ${exhibit.source}` : "Fiction imaginée en 2046, sans source historique ; ce n'est pas une prédiction.",
      `Question à transmettre : ${exhibit.question}`,
    ].join("\n")),
  ].join("\n\n");
}

export default function CollectionExport({ passports }: Readonly<{ passports: Passports }>) {
  const available = exhibits.some(exhibit => {
    const passport = getPassport(passports, exhibit.id);
    return passport.published && evaluateGate(passport.checked).ready;
  });

  return (
    <section aria-labelledby="collection-export-title">
      <h2 id="collection-export-title">Carnet de transmission</h2>
      <p>Emportez les histoires dont vous avez validé les contrôles, avec leurs sources et leurs questions. Le fichier texte reste lisible hors connexion, sans compte ni envoi de données.</p>
      {available
        ? <a className="primary" download="andon-2046-carnet.txt"
            href={`data:text/plain;charset=utf-8,${encodeURIComponent(collectionText(passports))}`}>Télécharger mon carnet (.txt)</a>
        : <p>Validez et publiez une première fiche pour préparer votre carnet.</p>}
    </section>
  );
}
