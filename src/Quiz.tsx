import { useState } from "react";
import { exhibits, type Exhibit } from "./lib/factory";

function QuizItem({ exhibit }: Readonly<{ exhibit: Exhibit }>) {
  const [answer, setAnswer] = useState<"fait" | "fiction">();
  const truth = exhibit.source ? "fait" : "fiction";

  // aria-disabled (not disabled) keeps keyboard focus on the chosen button.
  const choice = (value: "fait" | "fiction", label: string) => (
    <button type="button" className="secondary" aria-pressed={answer === value}
      aria-disabled={answer !== undefined || undefined}
      onClick={() => setAnswer(previous => previous ?? value)}>{label}</button>
  );

  // Only the title is shown before answering: year, kind and summary give the answer away.
  return (
    <article className="exhibit" aria-labelledby={`quiz-${exhibit.id}`}>
      <p id={`quiz-${exhibit.id}`}><strong>{exhibit.title}</strong></p>
      <div className="actions" role="group" aria-label={`Votre réponse : ${exhibit.title}`}>
        {choice("fait", "Fait")}
        {choice("fiction", "Fiction")}
      </div>
      <div aria-live="polite">
        {answer && (
          <>
            <p><strong>{answer === truth ? "Bonne réponse." : "Réponse incorrecte."}</strong> {exhibit.year} · {exhibit.kind}</p>
            <p>{exhibit.summary}</p>
          </>
        )}
      </div>
      {answer && (exhibit.source
        ? <a href={exhibit.source} aria-label={`Consulter la source officielle : ${exhibit.title}`}>Consulter la source officielle</a>
        : <p>Aucune source historique : scénario explicitement fictif. Ce scénario n'est pas une prédiction.</p>)}
    </article>
  );
}

export default function Quiz() {
  return (
    <section aria-labelledby="quiz-title">
      <h2 id="quiz-title">Fait ou fiction ?</h2>
      <p>Pour chaque titre, choisissez votre réponse. La source ou le statut fictif s'affiche ensuite.</p>
      {exhibits.map(exhibit => <QuizItem key={exhibit.id} exhibit={exhibit} />)}
    </section>
  );
}
