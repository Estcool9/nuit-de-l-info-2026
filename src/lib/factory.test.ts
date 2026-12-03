import { describe, expect, it } from "vitest";
import { evaluateGate, exhibits } from "./factory";

describe("factory gate", () => {
  it("fails closed with missing or repeated checks", () => {
    expect(evaluateGate([]).missing).toHaveLength(3);
    expect(evaluateGate(["source", "source"]).ready).toBe(false);
  });
  it("accepts every required check exactly once or more", () => {
    expect(evaluateGate(["clarity", "source", "accuracy"])).toEqual({ ready: true, missing: [] });
  });
  it("separates sourced facts from fictional entries", () => {
    expect(exhibits.filter(item => item.source === null).every(item => item.kind === "Scénario fictif")).toBe(true);
    expect(new Set(exhibits.map(item => item.id)).size).toBe(exhibits.length);
  });
});
