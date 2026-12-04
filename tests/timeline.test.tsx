import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Timeline from "../src/Timeline";
import { exhibits } from "../src/lib/factory";

afterEach(cleanup);

describe("Timeline", () => {
  it("separates documented history from fiction in chronological order", () => {
    render(<Timeline />);
    expect(screen.getByRole("region", { name: "Chronologie 2006–2046" })).toBeTruthy();

    for (const kind of ["Histoire documentée", "Récits imaginés"]) {
      const expected = exhibits.filter(item => item.kind === (kind === "Récits imaginés" ? "Scénario fictif" : kind));
      const entries = within(screen.getByRole("list", { name: kind })).getAllByRole("listitem");
      expect(entries).toHaveLength(expected.length);
      expected.forEach((item, index) => {
        const entry = within(entries[index]!);
        expect(entry.getByText(String(item.year))).toBeTruthy();
        expect(entry.getByText(item.title)).toBeTruthy();
        expect(entry.queryByRole("link")?.getAttribute("href") ?? null).toBe(item.source);
      });
    }
  });

  it("filters between documented and imagined entries", () => {
    render(<Timeline />);
    fireEvent.click(screen.getByRole("button", { name: "Imaginés" }));
    expect(screen.queryByRole("list", { name: "Histoire documentée" })).toBeNull();
    expect(screen.getByRole("list", { name: "Récits imaginés" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Documentés" }));
    expect(screen.queryByRole("list", { name: "Récits imaginés" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Tout" }));
    expect(screen.getAllByRole("list")).toHaveLength(2);
  });
});
