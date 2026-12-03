import { describe, expect, it } from "vitest";
import { applyMetricDelta, clampMetric } from "../src/metrics.js";
import { initialMetrics } from "../src/data";

describe("DEMAIN simulation metrics", () => {
  it("clamps values to the supported range", () => {
    expect(clampMetric(-4)).toBe(0);
    expect(clampMetric(38)).toBe(38);
    expect(clampMetric(140)).toBe(100);
  });

  it("rejects non-finite metric values", () => {
    expect(() => clampMetric(Number.NaN)).toThrow(TypeError);
    expect(() => clampMetric(Number.POSITIVE_INFINITY)).toThrow(TypeError);
  });

  it("applies partial deltas and preserves untouched metrics", () => {
    const next = applyMetricDelta(initialMetrics, { water: 10, energy: -7 });
    expect(next).toEqual({ water: 62, energy: 41, health: 56, solidarity: 50 });
  });

  it("does not mutate the source metrics", () => {
    const original = { ...initialMetrics };
    applyMetricDelta(original, { water: 10 });
    expect(original).toEqual(initialMetrics);
  });

  it("keeps all results inside 0–100", () => {
    const next = applyMetricDelta(initialMetrics, {
      water: 500,
      energy: -500,
      health: 0,
      solidarity: 0,
    });
    expect(next).toEqual({ water: 100, energy: 0, health: 56, solidarity: 50 });
  });
});
