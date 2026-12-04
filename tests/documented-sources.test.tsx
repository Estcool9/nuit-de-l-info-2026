import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Quiz from "../src/Quiz";
import Timeline from "../src/Timeline";
import { exhibits } from "../src/lib/factory";

afterEach(cleanup);

// Guard rail: a "documented" entry must never reach visitors without its HTTPS source.
const documented = exhibits.filter(item => item.kind === "Histoire documentée");

describe("documented entries keep their source", () => {
  it("in the timeline", () => {
    render(<Timeline />);
    const links = within(screen.getByRole("list", { name: "Histoire documentée" })).getAllByRole("link");
    expect(links).toHaveLength(documented.length);
    for (const link of links) expect(link.getAttribute("href")).toMatch(/^https:\/\//);
  });

  it("in the quiz, once answered", () => {
    render(<Quiz />);
    for (const { title } of documented) {
      const card = within(screen.getByRole("article", { name: title }));
      fireEvent.click(card.getByRole("button", { name: "Fait" }));
      expect(card.getByRole("link").getAttribute("href")).toMatch(/^https:\/\//);
    }
  });
});
