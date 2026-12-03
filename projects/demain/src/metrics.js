/**
 * Clamp a simulation metric to its supported 0–100 range.
 * This module stays framework-free so its rules can be tested directly.
 *
 * @param {number} value
 * @returns {number}
 */
export function clampMetric(value) {
  if (!Number.isFinite(value)) {
    throw new TypeError("Metric values must be finite numbers.");
  }

  return Math.max(0, Math.min(100, value));
}

/**
 * Apply a partial choice delta without mutating the current metrics.
 *
 * @template {Record<string, number>} T
 * @param {T} current
 * @param {Partial<T>} delta
 * @returns {T}
 */
export function applyMetricDelta(current, delta) {
  return Object.fromEntries(
    Object.entries(current).map(([key, value]) => [
      key,
      clampMetric(value + (delta[key] ?? 0)),
    ]),
  );
}
