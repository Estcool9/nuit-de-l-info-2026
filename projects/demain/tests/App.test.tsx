import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../src/App";

beforeEach(() => {
  Object.defineProperty(Element.prototype, "scrollIntoView", {
    configurable: true,
    value: vi.fn(),
  });
});

afterEach(() => cleanup());

describe("DEMAIN experience", () => {
  it("shows the experience introduction and all three modules", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: /Le futur se choisit/i })).toBeTruthy();
    expect(screen.getByRole("heading", { name: /Construis ton futur/i })).toBeTruthy();
    expect(screen.getByRole("heading", { name: /Invente 2046/i })).toBeTruthy();
    expect(screen.getByRole("heading", { name: /Les 40 années qui ont tout changé/i })).toBeTruthy();
  });

  it("completes the three decision stages and displays the result", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /Lancer la simulation/i }));

    fireEvent.click(screen.getByRole("button", { name: /Réinventer les réseaux/i }));
    expect(screen.getByText("CONSÉQUENCE")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Continuer/i }));

    fireEvent.click(screen.getByRole("button", { name: /Relier les énergies/i }));
    fireEvent.click(screen.getByRole("button", { name: /Continuer/i }));

    fireEvent.click(screen.getByRole("button", { name: /Un socle universel/i }));
    fireEvent.click(screen.getByRole("button", { name: /Voir ma trajectoire/i }));

    expect(screen.getByRole("heading", { name: /Le futur que tu as choisi/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Recommencer", exact: true })).toBeTruthy();
  });

  it("filters historical archives and possible futures", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "ARCHIVES" }));
    expect(screen.getByText("Le monde tient dans une poche")).toBeTruthy();
    expect(screen.queryByText("Le futur reste à écrire")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "HORIZONS" }));
    expect(screen.getByText("Le futur reste à écrire")).toBeTruthy();
  });

  it("creates an invention from the selected technologies", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /Générer une piste/i }));
    expect(screen.getByRole("heading", { name: "AQUA / COMMUN" })).toBeTruthy();
    expect(screen.getByText(/piste est une invitation à expérimenter/i)).toBeTruthy();
  });

  it("allows the visitor to turn sound on and off", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /Activer le son/i }));
    expect(screen.getByRole("button", { name: /Désactiver le son/i })).toBeTruthy();
  });
});
