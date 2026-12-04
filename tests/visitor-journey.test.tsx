import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import App from "../src/App";
import { exhibits } from "../src/lib/factory";

afterEach(cleanup);

describe("visitor journey", () => {
  it("publishes the whole collection, one passport at a time", async () => {
    const user = userEvent.setup();
    render(<App />);
    for (const exhibit of exhibits) {
      await user.selectOptions(screen.getByRole("combobox"), exhibit.id);
      for (const check of screen.getAllByRole("checkbox")) await user.click(check);
      await user.click(screen.getByRole("button", { name: /Publier/ }));
    }
    expect(screen.getByText(new RegExp(`${exhibits.length} / ${exhibits.length} fiches publiées`))).toBeTruthy();
  });

  it("gives every form control and landmark an accessible name", () => {
    render(<App />);
    expect(screen.getByRole("main")).toBeTruthy();
    expect(screen.getByRole("navigation", { name: "Navigation principale" })).toBeTruthy();
    expect(screen.getByRole("combobox", { name: "Réalisation à contrôler" })).toBeTruthy();
    expect(screen.getByRole("progressbar", { name: /Contrôles validés/ })).toBeTruthy();
    expect(screen.getByRole("group", { name: "Critères à examiner" })).toBeTruthy();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });
});
