import { useState } from "react";
import { exhibits } from "./lib/factory";

const groups = [
  { id: "timeline-history", kind: "Histoire documentée" },
  { id: "timeline-fiction", kind: "Scénario fictif" },
] as const;

const filters = [
  { value: "all", label: "Tout" },
  { value: "timeline-history", label: "Documentés" },
  { value: "timeline-fiction", label: "Imaginés" },
] as const;

export default function Timeline() {
  const [filter, setFilter] = useState<(typeof filters)[number]["value"]>("all");
  const kind = groups.find(group => group.id === filter)?.kind;
  const shown = exhibits.filter(item => !kind || item.kind === kind).length;
  return (
    <section className="timeline" aria-labelledby="timeline-title">
      <h2 id="timeline-title">Chronologie 2006–2046</h2>
      <div className="actions" role="group" aria-label="Filtrer la chronologie">
        {filters.map(({ value, label }) => (
          <button key={value} type="button" className="secondary" aria-pressed={filter === value}
            onClick={() => setFilter(value)}>{label}</button>
        ))}
      </div>
      <p aria-live="polite">{shown} entrée(s) affichée(s) sur {exhibits.length}.</p>
      {groups.filter(group => filter === "all" || filter === group.id).map(group => (
        <div key={group.id} className={group.id}>
          <h3 id={group.id}>{group.id === "timeline-fiction" ? "Récits imaginés" : group.kind}</h3>
          <ol aria-labelledby={group.id}>
            {exhibits.filter(item => item.kind === group.kind)
              .sort((a, b) => a.year - b.year)
              .map(item => (
                <li key={item.id}>
                  <time dateTime={String(item.year)}>{item.year}</time>
                  <strong>{item.title}</strong>
                  {item.source && <a href={item.source} aria-label={`Source officielle : ${item.title}`}>Source officielle</a>}
                </li>
              ))}
          </ol>
        </div>
      ))}
    </section>
  );
}
