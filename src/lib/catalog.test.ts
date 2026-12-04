import { describe, expect, it } from "vitest";
import {
  countByResearchStatus,
  filterChallenges,
  getChallengeById,
  type Challenge,
} from "./catalog";

const sample: Challenge[] = [
  {
    id: "mcp",
    title: "IA qu'à demander",
    partner: "Cyberg",
    themes: ["AI", "MCP", "API"],
    researchStatus: "reviewed",
    sourceUrl: "https://example.test/mcp",
    moduleKind: "integration",
    summary: "Expose safe tools through an MCP server.",
  },
  {
    id: "p2p",
    title: "Débranchez le serveur",
    partner: "AXOPEN",
    themes: ["Peer-to-peer", "local-first"],
    researchStatus: "listed",
    sourceUrl: "https://example.test/p2p",
    moduleKind: "integration",
    summary: "Share data directly between browsers.",
  },
];

describe("challenge catalogue helpers", () => {
  it("returns all challenges when there is no query or status filter", () => {
    expect(filterChallenges(sample, "")).toHaveLength(2);
  });

  it("trims a search query and matches without case sensitivity", () => {
    expect(filterChallenges(sample, "  CYBERG  ").map((item) => item.id)).toEqual(["mcp"]);
  });

  it("searches titles, summaries and themes", () => {
    expect(filterChallenges(sample, "local-first").map((item) => item.id)).toEqual(["p2p"]);
    expect(filterChallenges(sample, "MCP").map((item) => item.id)).toEqual(["mcp"]);
  });

  it("filters by research status", () => {
    expect(filterChallenges(sample, "", "reviewed").map((item) => item.id)).toEqual(["mcp"]);
    expect(filterChallenges(sample, "", "listed").map((item) => item.id)).toEqual(["p2p"]);
  });

  it("returns no matches for an unknown query", () => {
    expect(filterChallenges(sample, "not-a-challenge")).toEqual([]);
  });

  it("keeps the normalised search text in sync with an edited entry", () => {
    const editable: Challenge[] = [
      { ...sample[0], title: "Ancien titre", summary: "Résumé initial", themes: [] },
    ];

    expect(filterChallenges(editable, "ancien")).toHaveLength(1);
    editable[0].title = "Titre entièrement renouvelé";
    expect(filterChallenges(editable, "renouvelé")).toHaveLength(1);
  });

  it("finds a challenge by stable id", () => {
    expect(getChallengeById(sample, "p2p")?.partner).toBe("AXOPEN");
    expect(getChallengeById(sample, "missing")).toBeUndefined();
  });

  it("counts reviewed and listing-only briefs", () => {
    expect(countByResearchStatus(sample)).toEqual({ reviewed: 1, listed: 1 });
  });
});