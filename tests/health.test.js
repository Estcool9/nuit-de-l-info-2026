import { describe, expect, it } from "vitest";
import fs from "node:fs/promises";

describe("production server contract", () => {
  it("exposes a health endpoint and binds to the configured port", async () => {
    const source = await fs.readFile(new URL("../server.js", import.meta.url), "utf8");
    expect(source).toContain('url.pathname === "/health"');
    expect(source).toContain('app: "Nuit de l\'Info 2026"');
    expect(source).toContain('server.listen(port, "0.0.0.0"');
  });
});