import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import App from "../src/App";

beforeEach(() => {
  window.history.replaceState({}, "", "/");
});

afterEach(() => {
  cleanup();
  window.history.replaceState({}, "", "/");
});

describe("workspace routes", () => {
  it("renders the project index", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: /One workspace/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Nuit de l'Info 2026/i })).toBeTruthy();
    expect(screen.getAllByRole("link", { name: /DEMAIN/i }).length).toBeGreaterThan(0);
  });

  it("renders the event challenge catalogue and filters it", () => {
    window.history.replaceState({}, "", "/projects/nuit-de-l-info");
    render(<App />);
    expect(screen.getByRole("heading", { name: /Challenge catalogue/i })).toBeTruthy();
    expect(screen.getByText("IA qu'à demander 🙋")).toBeTruthy();

    fireEvent.change(screen.getByRole("textbox", { name: /Rechercher les défis/i }), {
      target: { value: "Toyota" },
    });

    expect(screen.getByText("Développez façon TPS")).toBeTruthy();
    expect(screen.queryByText("Cyber Escape Challenge")).toBeNull();
  });

  it("shows a detail page for a known challenge", () => {
    window.history.replaceState({}, "", "/projects/nuit-de-l-info/challenges/cyberg-mcp");
    render(<App />);
    expect(screen.getByRole("heading", { name: "IA qu'à demander 🙋" })).toBeTruthy();
    expect(screen.getByText(/Add an MCP server/i)).toBeTruthy();
  });

  it("falls back to the catalogue for an unknown challenge", () => {
    window.history.replaceState({}, "", "/projects/nuit-de-l-info/challenges/unknown");
    render(<App />);
    expect(screen.getByRole("heading", { name: /Challenge catalogue/i })).toBeTruthy();
  });
});
