import { exhibits } from "./lib/factory";

const groups = [
  { id: "timeline-history", kind: "Histoire documentée" },
  { id: "timeline-fiction", kind: "Scénario fictif" },
] as const;

export default function Timeline() {
  return (
    <section className="timeline" aria-labelledby="timeline-title">
      <h2 id="timeline-title">Chronologie 2006–2046</h2>
      {groups.map(group => (
        <div key={group.id} className={group.id}>
          <h3 id={group.id}>{group.id === "timeline-fiction" ? "Récits imaginés" : group.kind}</h3>
          <ol aria-labelledby={group.id}>
            {exhibits.filter(item => item.kind === group.kind)
              .sort((a, b) => a.year - b.year)
              .map(item => (
                <li key={item.id}>
                  <time dateTime={String(item.year)}>{item.year}</time>
                  <strong>{item.title}</strong>
                  {item.source && <a href={item.source}>Source officielle : {item.title}</a>}
                </li>
              ))}
          </ol>
        </div>
      ))}
    </section>
  );
}
