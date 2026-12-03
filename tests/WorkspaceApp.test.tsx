import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "../src/App";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("workspace routes", () => {
  it("renders the project index", () => {
    vi.stubGlobal("window", { location: { pathname: "/" } });
    render(<App />);
    expect(screen.getByRole("heading", { name: /One workspace/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Nuit de l'Info 2026/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /DEMAIN/i })).toBeTruthy();
  });

  it("renders the event challenge catalogue and filters it", () => {
    vi.stubGlobal("window", { location: { pathname: "/projects/nuit-de-l-info" } });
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
    vi.stubGlobal("window", {
      location: { pathname: "/projects/nuit-de-l-info/challenges/cyberg-mcp" },
    });
    render(<App />);
    expect(screen.getByRole("heading", { name: "IA qu'à demander 🙋" })).toBeTruthy();
    expect(screen.getByText(/Add an MCP server/i)).toBeTruthy();
  });

  it("falls back to the catalogue for an unknown challenge", () => {
    vi.stubGlobal("window", {
      location: { pathname: "/projects/nuit-de-l-info/challenges/unknown" },
    });
    render(<App />);
    expect(screen.getByRole("heading", { name: /Challenge catalogue/i })).toBeTruthy();
  });
});