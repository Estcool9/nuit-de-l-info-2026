import { describe, expect, it } from "vitest";
import { countPublished, evaluateGate, exhibits, getPassport, stations, updatePassport, type Passports } from "./factory";

describe("factory gate", () => {
  it("fails closed with missing or repeated checks", () => {
    expect(evaluateGate([]).missing).toHaveLength(3);
    expect(evaluateGate(["source", "source"]).ready).toBe(false);
  });
  it("keeps the station contract and every required definition immutable", () => {
    expect(Object.isFrozen(stations)).toBe(true);
    for (const station of stations) expect(Object.isFrozen(station)).toBe(true);
    expect(Reflect.set(stations[0], "id", "invalid")).toBe(false);
    expect(Reflect.deleteProperty(stations, "0")).toBe(false);
    expect(evaluateGate([]).missing).toHaveLength(3);
  });
  it("keeps the shared empty passport safe across exhibits and resets", () => {
    const empty = getPassport({}, "higgs");
    expect(Object.isFrozen(empty)).toBe(true);
    expect(Object.isFrozen(empty.checked)).toBe(true);
    expect(Reflect.set(empty, "published", true)).toBe(false);
    expect(Reflect.set(empty.checked, "0", "source")).toBe(false);
    const changed = updatePassport({}, "higgs", { type: "toggle", station: "source" });
    expect(getPassport(changed, "higgs").checked).toEqual(["source"]);
    expect(getPassport(changed, "future")).toEqual({ checked: [], published: false });
    expect(getPassport(updatePassport(changed, "higgs", { type: "reset" }), "higgs")).toBe(empty);
  });
  it("accepts every required check", () => {
    expect(evaluateGate(["clarity", "source", "accuracy"])).toEqual({ ready: true, missing: [] });
  });
  it("separates sourced facts from fictional entries", () => {
    expect(exhibits.filter(item => item.source === null).every(item => item.kind === "Scénario fictif")).toBe(true);
    expect(exhibits.filter(item => item.kind === "Histoire documentée").every(item => item.source?.startsWith("https://"))).toBe(true);
    expect(new Set(exhibits.map(item => item.id)).size).toBe(exhibits.length);
    expect(exhibits.every(item => item.year >= 2006 && item.year <= 2046)).toBe(true);
  });
});

describe("quality passports", () => {
  it("cannot publish an incomplete passport even if called directly", () => {
    const initial: Passports = {};
    expect(updatePassport(initial, "higgs", { type: "publish" })).toBe(initial);
    expect(getPassport(initial, "higgs")).toEqual({ checked: [], published: false });
    expect(countPublished(initial)).toBe(0);
  });

  it("releases a complete passport once and revokes release on a changed check", () => {
    const checked = stations.reduce<Passports>((state, station) =>
      updatePassport(state, "higgs", { type: "toggle", station: station.id }), {});
    const published = updatePassport(checked, "higgs", { type: "publish" });
    expect(countPublished(published)).toBe(1);
    expect(getPassport(checked, "higgs").published).toBe(false);
    expect(updatePassport(published, "higgs", { type: "publish" })).toBe(published);
    const revoked = updatePassport(published, "higgs", { type: "toggle", station: "source" });
    expect(countPublished(revoked)).toBe(0);
    expect(getPassport(revoked, "higgs").checked).toHaveLength(2);
  });

  it("keeps each exhibit independent and resets only the requested passport", () => {
    const first = updatePassport({}, "higgs", { type: "toggle", station: "source" });
    const second = updatePassport(first, "future", { type: "toggle", station: "accuracy" });
    const reset = updatePassport(second, "future", { type: "reset" });
    expect(getPassport(reset, "higgs").checked).toEqual(["source"]);
    expect(getPassport(reset, "future").checked).toEqual([]);
    expect(getPassport(second, "future").checked).toEqual(["accuracy"]);
  });
});
