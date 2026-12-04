import { Buffer } from "node:buffer";
import { describe, expect, it } from "vitest";
import projects from "../projects/registry.json";
import catalogue from "../projects/nuit-de-l-info/challenges/catalog.json";
import { formatTerminalPage } from "../server/terminal.js";
function expectWidth(output, width = 80) {
  for (const line of output.split("\n")) expect(Buffer.byteLength(line, "utf8")).toBeLessThanOrEqual(width);
}
describe("terminal representation", () => {
  it("shows Toyota and wraps UTF-8 output", () => {
    const output = formatTerminalPage(projects, catalogue.challenges);
    expect(output).toContain("Toyota TPS");
    expect(output).toContain("Développez façon TPS");
    expectWidth(output);
  });
  it("wraps long words without splitting UTF-8 characters", () => {
    const output = formatTerminalPage([], [{title:"é".repeat(90),partner:"Équipe",summary:"Résumé"}], 40);
    expectWidth(output, 40);
    expect(output).toContain("é");
  });
  it("handles empty registries", () => {
    const output = formatTerminalPage([], []);
    expect(output).toContain("Aucun projet n'est encore enregistré.");
    expect(output).toContain("Aucun défi n'est encore enregistré.");
    expectWidth(output);
  });
});
