import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import Quiz from "../src/Quiz";
import { exhibits } from "../src/lib/factory";

afterEach(cleanup);

const item = (title: string) => within(screen.getByRole("article", { name: title }));

describe("Quiz fait ou fiction", () => {
  it("hides every answer before the visitor answers", () => {
    const { container } = render(<Quiz />);
    expect(screen.queryByRole("link")).toBeNull();
    for (const exhibit of exhibits) {
      for (const secret of [exhibit.kind, exhibit.summary, String(exhibit.year)]) {
        expect(container.textContent).not.toContain(secret);
      }
    }
  });

  it("shows the source after a keyboard answer, keeps focus and locks the answer", async () => {
    const user = userEvent.setup();
    render(<Quiz />);
    const exhibit = exhibits[0];
    const fact = item(exhibit.title).getByRole("button", { name: "Fait" });
    await user.tab();
    expect(document.activeElement).toBe(fact);
    await user.keyboard("{Enter}");
    expect(document.activeElement).toBe(fact);
    await user.click(item(exhibit.title).getByRole("button", { name: "Fiction" }));
    expect(fact.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("article", { name: exhibit.title }).textContent).toContain("Bonne réponse.");
    expect(item(exhibit.title).getByRole("link").getAttribute("href")).toBe(exhibit.source);
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });

  it("labels fiction and reports a wrong answer", async () => {
    const user = userEvent.setup();
    render(<Quiz />);
    const fiction = exhibits.find(exhibit => exhibit.source === null)!;
    await user.click(item(fiction.title).getByRole("button", { name: "Fait" }));
    const text = screen.getByRole("article", { name: fiction.title }).textContent;
    expect(text).toContain("Réponse incorrecte.");
    expect(text).toContain("Scénario fictif");
    expect(text).toContain("n'est pas une prédiction");
    expect(item(fiction.title).queryByRole("link")).toBeNull();
  });

  it("counts only correct answers and starts over", async () => {
    const user = userEvent.setup();
    render(<Quiz />);
    const fiction = exhibits.find(exhibit => exhibit.source === null)!;
    await user.click(item(exhibits[0].title).getByRole("button", { name: "Fait" }));
    await user.click(item(fiction.title).getByRole("button", { name: "Fait" }));
    expect(screen.getByText(`Score : 1 / ${exhibits.length} · 2 réponse(s) donnée(s).`)).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Recommencer le quiz" }));
    expect(screen.getByText(`Score : 0 / ${exhibits.length} · 0 réponse(s) donnée(s).`)).toBeTruthy();
    expect(screen.queryByRole("link")).toBeNull();
  });
});
