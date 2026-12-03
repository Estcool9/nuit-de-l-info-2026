import type { Metrics } from "./data";

export declare function clampMetric(value: number): number;
export declare function applyMetricDelta(current: Metrics, delta: Partial<Metrics>): Metrics;
