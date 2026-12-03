import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "../src/App";

beforeEach(() => {
  Object.defineProperty(Element.prototype, "scrollIntoView", {
    configurable: true,
    value: vi.fn(),
  });
});

afterEach(() => cleanup());

describe("DEMAIN experience", () => {
  it("shows the cinematic introduction and key sections", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "DEMAIN." })).toBeTruthy();
    expect(screen.getByText(/Et si le plus grand/i)).toBeTruthy();
    expect(screen.getByRole("heading", { name: /Le monde de demain/i })).toBeTruthy();
  });

  it("completes the three decision stages and displays the result", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /Réinventer les réseaux/i }));
    expect(screen.getByText(/CONSÉQUENCE DE TON CHOIX/i)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Continuer/i }));
    fireEvent.click(screen.getByRole("button", { name: /Relier les énergies/i }));
    fireEvent.click(screen.getByRole("button", { name: /Continuer/i }));
    fireEvent.click(screen.getByRole("button", { name: /Un socle universel/i }));
    fireEvent.click(screen.getByRole("button", { name: /Voir mon futur/i }));
    expect(screen.getByText(/Ton futur/i)).toBeTruthy();
    expect(screen.getByRole("button", { name: /Rejouer la simulation/i })).toBeTruthy();
  });

  it("filters historical archives and future projections", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /Archives documentées/i }));
    expect(screen.getByText("Le monde tient dans une poche")).toBeTruthy();
    expect(screen.queryByText("Le futur reste à écrire")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Futurs possibles/i }));
    expect(screen.getByText("Le futur reste à écrire")).toBeTruthy();
  });

  it("creates an invention from the selected technologies", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /Faire émerger une invention/i }));
    expect(screen.getByText("AQUA / COMMUN")).toBeTruthy();
    expect(screen.getByText(/Sélectionne un défi/i)).toBeNull();
  });

  it("allows the visitor to turn sound on and off", () => {
    render(<App />);
    const sound = screen.getByRole("button", { name: /Activer les sons/i });
    fireEvent.click(sound);
    expect(screen.getByRole("button", { name: /Désactiver les sons/i })).toBeTruthy();
  });
});