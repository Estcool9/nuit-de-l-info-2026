import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import App from "../src/App";

afterEach(cleanup);

describe("page shortcuts", () => {
  it("links to targets that exist on the page", () => {
    const { container } = render(<App />);
    const links = within(screen.getByRole("navigation", { name: "Accès rapide" })).getAllByRole("link");
    expect(links).toHaveLength(2);
    for (const link of links) expect(container.querySelector(link.getAttribute("href")!)).toBeTruthy();
  });
});
