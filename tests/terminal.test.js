import { describe, expect, it } from "vitest";
import { formatTerminalPage } from "../server/terminal.js";

const projects = [
  {
    id: "n2i",
    name: "Nuit de l'Info 2026",
    summary: "The main event workspace.",
    route: "/projects/nuit-de-l-info",
  },
];

const challenges = [
  {
    id: "mcp",
    title: "IA qu'à demander",
    partner: "Cyberg",
    themes: ["AI", "MCP"],
    summary: "Expose safe application tools to an AI client.",
    sourceUrl: "https://example.test/mcp",
  },
];

describe("terminal representation", () => {
  it("returns a readable 80-column text page", () => {
    const output = formatTerminalPage(projects, challenges);
    expect(output).toContain("NUIT DE L'INFO 2026");
    expect(output).toContain("IA qu'à demander");
    expect(output.split("\n").every((line) => line.length <= 80)).toBe(true);
  });

  it("handles an empty catalogue", () => {
    const output = formatTerminalPage([], []);
    expect(output).toContain("No projects are registered yet.");
    expect(output).toContain("No challenges are registered yet.");
  });
});
