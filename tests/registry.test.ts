import { describe, expect, it } from "vitest";
import projects from "../projects/registry.json";
import catalogue from "../projects/nuit-de-l-info/challenges/catalog.json";

describe("project and challenge registries", () => {
  it("keeps the event workspace as the primary project", () => {
    expect(projects[0]?.id).toBe("nuit-de-l-info-2026");
    expect(projects.some((project) => project.id === "demain")).toBe(true);
  });

  it("contains the current official challenge listing snapshot", () => {
    expect(catalogue.currentOfficialCount).toBe(33);
    expect(catalogue.challenges).toHaveLength(33);
  });

  it("gives every challenge a unique stable id and official source", () => {
    const ids = catalogue.challenges.map((challenge) => challenge.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const challenge of catalogue.challenges) {
      expect(challenge.id).toMatch(/^[a-z0-9-]+$/);
      expect(challenge.sourceUrl).toMatch(/^https:\/\//);
      expect(challenge.title.length).toBeGreaterThan(2);
    }
  });
});