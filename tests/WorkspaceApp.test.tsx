import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import App from "../src/App";

afterEach(cleanup);

describe("Toyota factory", () => {
  it("stops publication until all checks pass and resets on changes", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "La qualité se construit." })).toBeTruthy();
    const publish = screen.getByRole("button", { name: "Publier la fiche (simulation)" }) as HTMLButtonElement;
    expect(publish.disabled).toBe(true);
    const checks = screen.getAllByRole("checkbox");
    checks.forEach(check => fireEvent.click(check));
    expect(publish.disabled).toBe(false);
    fireEvent.click(publish);
    expect(screen.getByRole("status").textContent).toContain("Fiche publiée");
    fireEvent.click(checks[0]);
    expect(publish.disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Réinitialiser" }));
    expect(screen.getByRole("status").textContent).toContain("3 contrôle");
  });
  it("resets the gate when selecting a different exhibit and identifies fiction", () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole("checkbox")[0]);
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "future" } });
    expect(screen.getByText(/Scénario fictif/)).toBeTruthy();
    expect(screen.getByRole("status").textContent).toContain("3 contrôle");
    expect(screen.queryByRole("link", { name: "Consulter la source officielle" })).toBeNull();
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "webb" } });
    expect(screen.getByRole("link", { name: "Consulter la source officielle" }).getAttribute("href")).toContain("nasa.gov");
  });
});
