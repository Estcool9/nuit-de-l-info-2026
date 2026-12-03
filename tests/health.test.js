import { describe, expect, it } from "vitest";
import { healthPayload } from "../server/health.js";

describe("production health payload", () => {
  it("returns the application identity and runtime status", () => {
    expect(healthPayload()).toEqual({
      status: "ok",
      app: "Nuit de l'Info 2026",
      version: "0.1.0",
    });
  });

  it("reports an unavailable application without exposing diagnostics", () => {
    expect(healthPayload(undefined, false)).toEqual({
      status: "unavailable",
      app: "Nuit de l'Info 2026",
      version: "0.1.0",
    });
  });

  it("accepts a version supplied by the release pipeline", () => {
    expect(healthPayload("1.2.3").version).toBe("1.2.3");
  });
});
