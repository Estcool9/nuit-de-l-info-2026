import { describe, expect, it } from "vitest";
import projects from "../projects/registry.json";
import catalogue from "../projects/nuit-de-l-info/challenges/catalog.json";
describe("Toyota project identity", () => {
  it("registers only the Toyota challenge", () => {
    expect(projects.map(project => project.id)).toEqual(["toyota-tps"]);
    expect(catalogue.challenges.map(challenge => challenge.id)).toEqual(["toyota-tps"]);
    expect(catalogue.challenges[0]?.sourceUrl).toMatch(/^https:\/\//);
  });
});
