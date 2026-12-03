import { Buffer } from "node:buffer";
import { describe, expect, it } from "vitest";
import projects from "../projects/registry.json";
import catalogue from "../projects/nuit-de-l-info/challenges/catalog.json";
import { formatTerminalPage } from "../server/terminal.js";

const sampleProjects = [
  {
    id: "n2i",
    name: "Nuit de l'Info 2026",
    summary: "The main event workspace.",
    route: "/projects/nuit-de-l-info",
  },
];

const sampleChallenges = [
  {
    id: "mcp",
    title: "IA qu'à demander",
    partner: "Cyberg",
    themes: ["AI", "MCP"],
    summary: "Expose safe application tools to an AI client.",
    sourceUrl: "https://example.test/mcp",
  },
];

function expectUtf8Width(output, width = 80) {
  for (const line of output.split("\n")) {
    expect(Buffer.byteLength(line, "utf8")).toBeLessThanOrEqual(width);
  }
}

describe("terminal representation", () => {
  it("returns a readable 80-byte text page", () => {
    const output = formatTerminalPage(sampleProjects, sampleChallenges);
    expect(output).toContain("NUIT DE L'INFO 2026");
    expect(output).toContain("IA qu'à demander");
    expectUtf8Width(output);
  });

  it("keeps every real project and challenge line within 80 UTF-8 bytes", () => {
    const output = formatTerminalPage(projects, catalogue.challenges);
    expect(output).toContain("Développez façon TPS");
    expect(output).toContain("Ctrl+Alt+Lab");
    expectUtf8Width(output);
  });

  it("does not split a multi-byte character when wrapping a long word", () => {
    const output = formatTerminalPage(
      [],
      [{
        title: "é".repeat(90),
        partner: "Équipe",
        summary: "Résumé avec des caractères accentués.",
      }],
    );

    expectUtf8Width(output);
    expect(output).toContain("é");
  });

  it("handles an empty catalogue", () => {
    const output = formatTerminalPage([], []);
    expect(output).toContain("No projects are registered yet.");
    expect(output).toContain("No challenges are registered yet.");
    expectUtf8Width(output);
  });
});
