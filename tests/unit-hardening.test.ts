import { describe, expect, it } from "vitest";
import catalogue from "../projects/nuit-de-l-info/challenges/catalog.json";
import { countByResearchStatus, filterChallenges, type Challenge } from "../src/lib/catalog";
import { countPublished, exhibits, stations, updatePassport, type Passports } from "../src/lib/factory";

const challenges = catalogue.challenges as Challenge[];

describe("passport invariants", () => {
  const complete = (id: (typeof exhibits)[number]["id"], from: Passports) =>
    stations.reduce<Passports>((state, station) =>
      updatePassport(state, id, { type: "toggle", station: station.id }), from);

  it("never mutates the previous state", () => {
    const before = complete("higgs", {});
    const snapshot = structuredClone(before);
    updatePassport(before, "higgs", { type: "publish" });
    updatePassport(before, "higgs", { type: "toggle", station: "source" });
    updatePassport(before, "higgs", { type: "reset" });
    expect(before).toEqual(snapshot);
  });

  it("publishes every exhibit once, and reset withdraws only one", () => {
    const all = exhibits.reduce<Passports>((state, { id }) =>
      updatePassport(complete(id, state), id, { type: "publish" }), {});
    expect(countPublished(all)).toBe(exhibits.length);
    expect(countPublished(updatePassport(all, "webb", { type: "reset" }))).toBe(exhibits.length - 1);
  });
});

describe("shipped challenge catalogue", () => {
  it("has unique ids, complete entries and HTTPS sources", () => {
    expect(new Set(challenges.map(item => item.id)).size).toBe(challenges.length);
    for (const item of challenges) {
      for (const field of [item.id, item.title, item.partner, item.summary]) expect(field.trim()).not.toBe("");
      expect(new URL(item.sourceUrl).protocol).toBe("https:");
      expect(["reviewed", "listed"]).toContain(item.researchStatus);
    }
  });

  it("combines query and status, and matches accented capitals", () => {
    expect(filterChallenges(challenges, "DÉVELOPPEZ", "reviewed")).toHaveLength(1);
    expect(filterChallenges(challenges, "DÉVELOPPEZ", "listed")).toEqual([]);
    expect(filterChallenges(challenges, "   ")).toEqual(challenges);
    expect(countByResearchStatus([])).toEqual({ reviewed: 0, listed: 0 });
  });
});
