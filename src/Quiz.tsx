import { useState } from "react";
import { exhibits, type Exhibit } from "./lib/factory";

type Answer = "fait" | "fiction";
const truthOf = (exhibit: Exhibit): Answer => exhibit.source ? "fait" : "fiction";

function QuizItem({ exhibit, answer, onAnswer }: Readonly<{
  exhibit: Exhibit;
  answer: Answer | undefined;
  onAnswer: (value: Answer) => void;
}>) {
  const truth = truthOf(exhibit);

  // aria-disabled (not disabled) keeps keyboard focus on the chosen button.
  const choice = (value: Answer, label: string) => (
    <button type="button" className="secondary" aria-pressed={answer === value}
      aria-disabled={answer !== undefined || undefined}
      onClick={() => { if (answer === undefined) onAnswer(value); }}>{label}</button>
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

// A fixed order would give the fiction away; crypto avoids a Sonar hotspot on Math.random.
const shuffled = () => exhibits
  .map(exhibit => ({ exhibit, rank: crypto.getRandomValues(new Uint32Array(1))[0]! }))
  .sort((a, b) => a.rank - b.rank)
  .map(({ exhibit }) => exhibit);

export default function Quiz() {
  const [order, setOrder] = useState(shuffled);
  const [answers, setAnswers] = useState<Partial<Record<Exhibit["id"], Answer>>>({});
  const answered = exhibits.filter(item => answers[item.id]).length;
  const correct = exhibits.filter(item => answers[item.id] === truthOf(item)).length;

  return (
    <section aria-labelledby="quiz-title">
      <h2 id="quiz-title">Fait ou fiction ?</h2>
      <p>Pour chaque titre, choisissez votre réponse. La source ou le statut fictif s'affiche ensuite.</p>
      {order.map(exhibit => (
        <QuizItem key={exhibit.id} exhibit={exhibit} answer={answers[exhibit.id]}
          onAnswer={value => setAnswers(previous => ({ ...previous, [exhibit.id]: value }))} />
      ))}
      <p aria-live="polite">Score : {correct} / {exhibits.length} · {answered} réponse(s) donnée(s).</p>
      {answered === exhibits.length && (
        <p>Quiz terminé. <a href="#timeline-title">Revoir les réalisations sur la chronologie</a></p>
      )}
      <button type="button" className="secondary" onClick={() => { setAnswers({}); setOrder(shuffled()); }}>Recommencer le quiz</button>
    </section>
  );
}
