import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import Quiz from "../src/Quiz";

afterEach(cleanup);

it("points to the timeline only once every card is answered", () => {
  render(<Quiz />);
  const name = "Revoir les réalisations sur la chronologie";
  const cards = screen.getAllByRole("article");
  cards.forEach(card => {
    expect(screen.queryByRole("link", { name })).toBeNull();
    fireEvent.click(within(card).getByRole("button", { name: "Fait" }));
  });
  expect(screen.getByRole("link", { name }).getAttribute("href")).toBe("#timeline-title");
});
